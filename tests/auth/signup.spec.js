const { test, expect } = require("@playwright/test");

const SignUpPage = require("../../pages/auth/SignUpPage");
const TestDataFactory = require("../../utils/testDataFactory");

const signup = TestDataFactory.getSignUpData();

test.describe("Sign Up Tests", () => {
  let signUpPage;

  test.beforeEach(async ({ page }) => {
    signUpPage = new SignUpPage(page);
  });

  test("Should navigate to Sign Up page", async ({ page }) => {
    await signUpPage.openSignupPage();
    await expect(page.locator(".page_title")).toContainText("Sign Up");
  });

  test("Should request OTP successfully", async ({ page }) => {
    await signUpPage.openSignupPage();

    await signUpPage.enterMobileNumber(signup.mobileNumber);

    await signUpPage.requestOTP();

    // Verify OTP input is visible
    await expect(signUpPage.locators.otpInput).toBeVisible({
      timeout: 15000,
    });

    // Verify GET OTP button is disabled
    await expect(signUpPage.locators.getOtpButton).toBeDisabled();

    // Verify countdown has started
    await expect(signUpPage.locators.getOtpButton).toContainText(/\d{2}:\d{2}/);

    console.log("OTP request successful");
    console.log(
      "Countdown:",
      await signUpPage.locators.getOtpButton.innerText(),
    );
  });

  // Test 3: Complete Signup and Debug Response
  test("Should complete signup successfully 1", async ({ page }) => {
    await signUpPage.openSignupPage();

    // Enter Mobile Number
    await signUpPage.enterMobileNumber(signup.mobileNumber);

    // Request OTP
    await signUpPage.requestOTP();

    // Wait for OTP input
    await expect(signUpPage.locators.otpInput).toBeVisible({
      timeout: 15000,
    });

    // Enter OTP
    await signUpPage.enterOTP(signup.otp);

    // Enter Password
    await signUpPage.enterPassword(signup.password);

    // Enter Confirm Password
    await signUpPage.enterConfirmPassword(signup.confirmPassword);

    // Click Sign Up
    await signUpPage.clickSignup();

    // Wait for server response
    await page.waitForTimeout(3000);

    // Debug Signup Response
    console.log("\n========== SIGNUP DEBUG ==========");

    console.log("PAGE URL:", page.url());

    console.log("PAGE BODY TEXT:", await page.locator("body").innerText());

    console.log(
      "SUCCESS TOAST:",
      await signUpPage.locators.successToast.allInnerTexts(),
    );

    console.log(
      "ERROR TOAST:",
      await signUpPage.locators.errorToast.allInnerTexts(),
    );

    console.log(
      "VISIBLE MODALS:",
      await page.locator(".modal.show").allInnerTexts(),
    );

    console.log("========== DEBUG END ==========\n");
  });

  // Test 3: Complete Signup and Debug Response
  test("Should complete signup successfully 2", async ({ page }) => {
    await signUpPage.openSignupPage();

    // Enter Mobile Number
    await signUpPage.enterMobileNumber(signup.mobileNumber);

    // Request OTP
    await signUpPage.requestOTP();

    // Verify OTP input is visible
    await expect(signUpPage.locators.otpInput).toBeVisible({
      timeout: 15000,
    });

    // Enter OTP
    await signUpPage.enterOTP(signup.otp);

    // Enter Password
    await signUpPage.enterPassword(signup.password);

    // Enter Confirm Password
    await signUpPage.enterConfirmPassword(signup.confirmPassword);

    // Click Sign Up
    await signUpPage.clickSignup();

    // Verify successful signup redirect
    await expect(page).toHaveURL("https://elevenexchui.mango7722.online/", {
      timeout: 15000,
    });

    // Verify signup form is no longer visible
    await expect(signUpPage.locators.mobileNumber).toBeHidden();

    console.log("Signup completed and redirected to Home Page");

    /// Wait for application response
    await page.waitForTimeout(2000);

    // Capture all visible validation messages
    console.log("\n========== SIGNUP RESPONSE ==========");

    console.log("BODY TEXT:", await page.locator("body").innerText());

    console.log(
      "SUCCESS TOAST:",
      await signUpPage.locators.successToast.allInnerTexts(),
    );

    console.log(
      "ERROR TOAST:",
      await signUpPage.locators.errorToast.allInnerTexts(),
    );

    console.log(
      "VALIDATION ERRORS:",
      await page
        .locator(
          ".signup-page-wrap .wrong-color, .signup-page-wrap .set-err-text",
        )
        .allInnerTexts(),
    );

    console.log("CURRENT URL:", page.url());

    console.log("=====================================");
  });
});
