
const { test, expect } = require("@playwright/test");

const SignUpPage = require("../../pages/auth/SignUpPage");
const TestDataFactory = require("../../utils/testDataFactory");

const signup = TestDataFactory.getSignUpData();

test.describe("Sign Up Tests", () => {
  let signUpPage;

  test.beforeEach(async ({ page }) => {
    signUpPage = new SignUpPage(page);
  });

  // Test 1: Navigate to Signup Page
  test("Should navigate to Sign Up page", async ({ page }) => {
    await signUpPage.openSignupPage();

    await expect(page.locator(".page_title")).toContainText("Sign Up");
    await expect(signUpPage.locators.mobileNumber).toBeVisible();
  });

  // Test 2: Request OTP Successfully
  test("Should request OTP successfully", async ({ page }) => {
    await signUpPage.openSignupPage();

    await signUpPage.enterMobileNumber(signup.mobileNumber);

    await signUpPage.requestOTP();

    // Verify OTP input is visible
    await expect(signUpPage.locators.otpInput).toBeVisible({
      timeout: 15000,
    });

    // Verify Get OTP button is disabled
    await expect(signUpPage.locators.getOtpButton).toBeDisabled();

    // Verify countdown has started
    await expect(signUpPage.locators.getOtpButton).toContainText(
      /\d{2}:\d{2}/
    );
  });

  // Test 3: Complete Signup Successfully
  test("Should complete signup successfully", async ({ page }) => {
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
    await expect(page).toHaveURL(
      "https://elevenexchui.mango7722.online/",
      { timeout: 15000 }
    );

    // Verify signup form is no longer visible
    await expect(signUpPage.locators.mobileNumber).toBeHidden();
  });
});
