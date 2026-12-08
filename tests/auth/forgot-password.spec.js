const { test, expect } = require("@playwright/test");

const ForgotPasswordPage = require("../../pages/auth/ForgotPasswordPage");
const UserLoginPage = require("../../pages/auth/UserLoginPage");
const TestDataFactory = require("../../utils/testDataFactory");

const user = TestDataFactory.getPasswordResetData("user");

test.describe("Forgot Password Tests", () => {
  let forgotPasswordPage;

  test.beforeEach(async ({ page }) => {
    forgotPasswordPage = new ForgotPasswordPage(page);
  });

  test("Should navigate to Forgot Password page", async ({ page }) => {
    await forgotPasswordPage.openForgotPasswordPage();

    await expect(forgotPasswordPage.locators.page).toBeVisible();

    await expect(page.locator(".page_title")).toContainText("Forgot Password");
  });

  test("Should reset password back to original password", async ({
    browser,
  }) => {
    test.setTimeout(120000);

    const freshContext = await browser.newContext();
    const freshPage = await freshContext.newPage();

    try {
      const forgotPage = new ForgotPasswordPage(freshPage);
      const loginPage = new UserLoginPage(freshPage);

      // Current password should be Aa1234567
      await forgotPage.openForgotPasswordPage();

      // Second reset: Aa1234567 -> Aa123456
      await forgotPage.resetPassword({
        mobileNumber: user.mobileNumber,
        otp: user.otp,
        newPassword: user.currentPassword,
        confirmPassword: user.currentPassword,
      });

      // Verify original password
      await loginPage.openLoginPage();

      await loginPage.loginWithMobilePassword(
        user.mobileNumber,
        user.currentPassword,
      );

      await expect(freshPage.locator("body")).toContainText("Open Bets", {
        timeout: 20000,
      });
    } finally {
      await freshContext.close();
    }
  });
});
