const BaseLoginPage = require("./BaseLoginPage");

class ForgotPasswordPage {
  constructor(page) {
    this.page = page;

    // Forgot Password page locators
    this.locators = {
      page: page.locator(".forgot-page-wrap"),

      mobileNumber: page.locator("#login-mobile-number-f"),
      getOtpButton: page.locator("#otp-btn-f"),
      otpInput: page.locator(
        '.forgot-page-wrap input[placeholder="Enter OTP"]',
      ),

      newPassword: page.locator(
        '.forgot-page-wrap input[placeholder="Enter Password"]',
      ),
      confirmPassword: page.locator(
        '.forgot-page-wrap input[placeholder="Enter Confirm password"]',
      ),

      resetButton: page.locator(
        ".forgot-page-wrap .forgot-btn-box button.get-otp-btn",
      ),

      loginLink: page.locator('.forgot-page-wrap a:has-text("Log in")'),
    };
  }

  // Open Forgot Password through the Login page
  async openForgotPasswordPage() {
    const loginPage = new BaseLoginPage(this.page);

    await loginPage.openLoginPage();
    await loginPage.clickForgotPassword();

    await this.locators.page.waitFor({
      state: "visible",
      timeout: 10000,
    });
  }

  // Enter mobile number
  async fillMobileNumber(mobileNumber) {
    await this.locators.mobileNumber.waitFor({
      state: "visible",
    });

    await this.locators.mobileNumber.fill(String(mobileNumber));
  }

  // Request OTP
  async requestOtp() {
    await this.locators.getOtpButton.waitFor({
      state: "visible",
    });

    await this.locators.getOtpButton.click();

    await this.locators.otpInput.waitFor({
      state: "visible",
      timeout: 10000,
    });
  }

  // Enter OTP
  async enterOtp(otp) {
    await this.locators.otpInput.fill(String(otp));
  }

  // Enter new password
  async fillNewPassword(password) {
    await this.locators.newPassword.fill(password);
  }

  // Confirm new password
  async confirmNewPassword(password) {
    await this.locators.confirmPassword.fill(password);
  }

  // Click Reset
  async submitPasswordReset() {
    await this.locators.resetButton.waitFor({
      state: "visible",
    });

    await this.locators.resetButton.click();
  }

  // Navigate back to Login
  async clickLoginLink() {
    await this.locators.loginLink.click();
  }

  // Complete Forgot Password flow
  async resetPassword({ mobileNumber, otp, newPassword, confirmPassword }) {
    if (newPassword !== confirmPassword) {
      throw new Error("New Password and Confirm Password do not match.");
    }

    await this.fillMobileNumber(mobileNumber);
    await this.requestOtp();
    await this.enterOtp(otp);
    await this.fillNewPassword(newPassword);
    await this.confirmNewPassword(confirmPassword);
    await this.submitPasswordReset();
  }
}

module.exports = ForgotPasswordPage;
