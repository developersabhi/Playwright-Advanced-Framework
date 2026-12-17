const { expect } = require("@playwright/test");
const BasePage = require("../base/BasePage");

class SignUpPage extends BasePage {
  constructor(page) {
    super(page);

    this.signupPath = "/sign-up";

    this.locators = {
      // Optional Popups
      domainPopup: page.locator("#multi-domain-modal"),
      domainPopupClose: page.locator("#multi-domain-modal a.domain-btn-close"),

      promoPopup: page.locator(".sub-header-wrapper"),
      promoPopupClose: page.locator(
        "section.sub-header-wrapper img.gp-closeButton:visible",
      ),

      androidPoster: page.locator("#andriodposter"),
      androidPosterClose: page.locator(
        '#andriodposter img.gp-closeButton[data-bs-dismiss="modal"]',
      ),

      // Mobile Number
      mobileNumber: page.locator("#login-mobile-number-s"),

      // Get OTP
      getOtpButton: page.locator("#otp-btn-s"),

      // OTP
      otpInput: page.locator(
        '.signup-page-wrap input[placeholder="Enter OTP"]',
      ),

      // Password
      password: page.locator(
        '.signup-page-wrap input[placeholder="Enter Password"]',
      ),

      // Confirm Password
      confirmPassword: page.locator(
        '.signup-page-wrap input[placeholder="Enter Confirm password"]',
      ),

      // Sign Up Button
      signupButton: page.locator(".signup-page-wrap button.get-otp-btn"),

      // Success Toast
      successToast: page.locator(".toster-wrap.success-tost .toster-content"),

      // Error Toast
      errorToast: page.locator(".toster-wrap.error-tost .toster-content"),
    };
  }

  // Open Signup Page
  async openSignupPage() {
    await this.navigate(this.signupPath);
    await this.waitForPageLoad();
    await this.closeOptionalPopups();
  }

  // Handle Optional Popups

  async closeOptionalPopups() {
    const {
      domainPopup,
      domainPopupClose,
      androidPoster,
      androidPosterClose,
      promoPopupClose,
    } = this.locators;

    // Wait for delayed Domain Popup, if it appears
    await domainPopup
      .waitFor({
        state: "visible",
        timeout: 3000,
      })
      .catch(() => {});

    // Close Domain Popup
    if (await domainPopup.isVisible().catch(() => false)) {
      await domainPopupClose.click();

      await expect(domainPopup).toBeHidden({
        timeout: 10000,
      });
    }

    // Close Android Poster
    if (await androidPoster.isVisible().catch(() => false)) {
      await androidPosterClose.click();

      await androidPoster.waitFor({
        state: "hidden",
        timeout: 10000,
      });
    }

    // Close Promo Popup
    if (await promoPopupClose.isVisible().catch(() => false)) {
      await promoPopupClose.click();
    }

    // Final verification
    await expect(domainPopup).toBeHidden();
  }

  // Enter Mobile Number
  async enterMobileNumber(mobileNumber) {
    await this.locators.mobileNumber.fill(mobileNumber);
  }

  // Request OTP
  async requestOTP() {
  await this.closeOptionalPopups();

  await this.locators.getOtpButton.click();

  await expect(this.locators.otpInput).toBeVisible({
    timeout: 15000,
  });
}

  // Enter OTP
  async enterOTP(otp) {
    await this.locators.otpInput.fill(otp);
  }

  // Enter Password
  async enterPassword(password) {
    await this.locators.password.fill(password);
  }

  // Enter Confirm Password
  async enterConfirmPassword(password) {
    await this.locators.confirmPassword.fill(password);
  }

  // Click Signup
  async clickSignup() {
    await this.closeOptionalPopups();

    await this.locators.signupButton.click();
  }
}

module.exports = SignUpPage;
