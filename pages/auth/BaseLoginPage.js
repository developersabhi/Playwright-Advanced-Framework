
const BasePage = require("../base/BasePage");

class BaseLoginPage extends BasePage {
  constructor(page) {
    super(page);

    this.loginPath = "/login";

    this.locators = {
      // APK / Domain popup close button
      domainPopupClose: page.locator(
        'a.domain-btn-close[data-bs-dismiss="modal"]'
      ),

      // Promotional banner popup close button
      promoPopupClose: page.locator(
        'img.gp-closeButton[data-bs-dismiss="modal"]'
      ),
    };
  }

  // Open login page
  async openLoginPage() {
    await this.navigate(this.loginPath);
  }

  // Close an optional popup if it appears
  async closeOptionalPopup(locator, timeout = 2000) {
    const popup = locator.first();

    const isVisible = await popup
      .waitFor({
        state: "visible",
        timeout,
      })
      .then(() => true)
      .catch(() => false);

    if (!isVisible) {
      return false;
    }

    await popup.click({ timeout });

    return true;
  }

  // Handle all known optional popups
  async closeOptionalPopups() {
    const domainPopupClosed = await this.closeOptionalPopup(
      this.locators.domainPopupClose
    );

    const promoPopupClosed = await this.closeOptionalPopup(
      this.locators.promoPopupClose
    );

    return {
      domainPopupClosed,
      promoPopupClosed,
    };
  }

  // Enter User ID
  async enterUserID(userId) {
    if (!this.locators.userId) {
      throw new Error("User ID locator is not configured.");
    }

    await this.locators.userId.fill(userId);
  }

  // Enter Mobile Number
  async enterMobileNumber(mobileNumber) {
    if (!this.locators.mobileNumber) {
      throw new Error("Mobile Number locator is not configured.");
    }

    await this.locators.mobileNumber.fill(mobileNumber);
  }

  // Enter Password
  async enterPassword(password) {
    if (!this.locators.password) {
      throw new Error("Password locator is not configured.");
    }

    await this.locators.password.fill(password);
  }

  // Click Login
  async clickLogin() {
    if (!this.locators.loginButton) {
      throw new Error("Login button locator is not configured.");
    }

    await this.locators.loginButton.click();
  }

  // Complete login using User ID
  async loginWithUserId(userId, password) {
    await this.enterUserID(userId);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  // Complete login using Mobile Number
  async loginWithMobileNumber(mobileNumber, password) {
    await this.enterMobileNumber(mobileNumber);
    await this.enterPassword(password);
    await this.clickLogin();
  }
}

module.exports = BaseLoginPage;
