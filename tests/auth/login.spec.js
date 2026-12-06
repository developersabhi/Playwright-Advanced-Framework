const { test, expect } = require("@playwright/test");
const UserLoginPage = require("../../pages/auth/UserLoginPage");

test.describe("User Login Page", () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new UserLoginPage(page);

    await loginPage.openLoginPage();
    await loginPage.closeOptionalPopups();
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
});
