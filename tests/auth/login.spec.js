const { test, expect } = require("@playwright/test");
const UserLoginPage = require("../../pages/auth/UserLoginPage");
const TestDataFactory = require("../../utils/testDataFactory");

const user = TestDataFactory.getUser("user");

test.describe("User Login Page", () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
  loginPage = new UserLoginPage(page);

  await loginPage.openLoginPage();
});

  test("should open the login page", async ({ page }) => {
    await expect(page).toHaveURL(/\/login/);

    await expect(loginPage.locators.mobileNumberTab).toBeVisible();

    await expect(loginPage.locators.userIdTab).toBeVisible();
  });

  test("should select Mobile Number tab", async () => {
    await loginPage.selectMobileNumberTab();

    await expect(loginPage.locators.mobileNumber).toBeVisible();
  });

  test("should select User ID tab", async () => {
    await loginPage.selectUserIdTab();

    await expect(loginPage.locators.userId).toBeVisible();
  });

  test("should display Password and Login button", async () => {
    await loginPage.selectMobileNumberTab();

    await expect(loginPage.locators.password).toBeVisible();

    await expect(loginPage.locators.loginButton).toBeVisible();
  });

  test("should display MFA field when MFA method is selected", async () => {
    await loginPage.selectMobileNumberTab();
    await loginPage.selectLoginMethod("mfa");

    await expect(loginPage.locators.mfaCode).toBeVisible();
    await expect(loginPage.locators.password).toBeHidden();
  });

  test("should display OTP field and GET OTP button when OTP method is selected", async () => {
    await loginPage.selectMobileNumberTab();
    await loginPage.selectLoginMethod("otp");

    await expect(loginPage.locators.otpInput).toBeVisible();
    await expect(loginPage.locators.getOtpButton).toBeVisible();
    await expect(loginPage.locators.otpInput).toBeDisabled();
  });

  test("should display Password field for User ID login", async () => {
    await loginPage.selectUserIdTab();
    await loginPage.selectLoginMethod("password");

    await expect(loginPage.locators.userId).toBeVisible();
    await expect(loginPage.locators.password).toBeVisible();
    await expect(loginPage.locators.loginButton).toBeVisible();
  });

  test("should display MFA field for User ID login", async () => {
    await loginPage.selectUserIdTab();
    await loginPage.selectLoginMethod("mfa");

    await expect(loginPage.locators.userId).toBeVisible();
    await expect(loginPage.locators.mfaCode).toBeVisible();
    await expect(loginPage.locators.password).toBeHidden();
  });

  test("should login with current user password", async ({ page }) => {
  await loginPage.loginWithMobilePassword(
    user.mobileNumber,
    user.currentPassword
  );

  await expect(page.locator("body")).toContainText("Open Bets", {
    timeout: 15000,
  });
});

  
});
