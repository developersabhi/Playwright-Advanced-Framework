
const BasePage = require('../base/BasePage');

class BaseLoginPage extends BasePage {
  constructor(page) {
    super(page);

    this.loginPath = '/login';

    // All Login Page Locators
    this.locators = {
      // Optional Popups
      domainPopupClose: page.locator(
        'a.domain-btn-close[data-bs-dismiss="modal"]'
      ),

      promoPopupClose: page.locator(
        'img.gp-closeButton[data-bs-dismiss="modal"]'
      ),

      // Login Tabs
      mobileNumberTab: page.locator('label[for="phone"]'),
      userIdTab: page.locator('label[for="userid"]'),

      // Login Fields
      userId: page.locator(
        'input[formcontrolname="userId"]:visible'
      ),

      mobileNumber: page.locator(
        'input#login-mobile-number-l'
      ),

      password: page.locator(
        'input.pass_log_id[type="password"]:visible'
      ),

      // Password Visibility
      passwordToggle: page.locator(
        'span.toggle-password:visible'
      ),

      // Login Buttons
      loginButton: page.locator(
        'button.get-otp-btn:visible'
      ),

      demoLoginButton: page.locator(
        'button.back-btn'
      ),

      // Login Methods
      passwordOption: page.locator(
        'input#login-password'
      ),

      mfaOption: page.locator(
        'input#login-mfa'
      ),

      otpOption: page.locator(
        'input#login-otp'
      ),

      // Forgot Password
      forgotPassword: page.locator(
        'button.btn-forgot-password'
      ),
    };
  }

  // Validate locator before action
  async validateLocator(locator, locatorName) {
    const count = await locator.count();

    if (count === 0) {
      throw new Error(
        `${locatorName} locator was not found on the page.`
      );
    }

    if (count > 1) {
      throw new Error(
        `${locatorName} locator matched ${count} elements. Expected only one.`
      );
    }

    return locator;
  }

  // Open Login Page
  async openLoginPage() {
    await this.navigate(this.loginPath);
  }

  // Close Optional Popup
  async closeOptionalPopup(locator, timeout = 2000) {
    const popup = locator.first();

    const isVisible = await popup
      .waitFor({
        state: 'visible',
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

  // Close All Known Optional Popups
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

  // Select Mobile Number Tab
  async selectMobileNumberTab() {
    const locator = await this.validateLocator(
      this.locators.mobileNumberTab,
      'Mobile Number tab'
    );

    await locator.click();
  }

  // Select User ID Tab
  async selectUserIdTab() {
    const locator = await this.validateLocator(
      this.locators.userIdTab,
      'User ID tab'
    );

    await locator.click();
  }

  // Enter User ID
  async enterUserID(userId) {
    const locator = await this.validateLocator(
      this.locators.userId,
      'User ID'
    );

    await locator.fill(userId);
  }

  // Enter Mobile Number
  async enterMobileNumber(mobileNumber) {
    const locator = await this.validateLocator(
      this.locators.mobileNumber,
      'Mobile Number'
    );

    await locator.fill(mobileNumber);
  }

  // Enter Password
  async enterPassword(password) {
    const locator = await this.validateLocator(
      this.locators.password,
      'Password'
    );

    await locator.fill(password);
  }

  // Select Login Method: Password, MFA or OTP
  async selectLoginMethod(method) {
    const methodName = String(method).toLowerCase();

    const methodMap = {
      password: this.locators.passwordOption,
      mfa: this.locators.mfaOption,
      otp: this.locators.otpOption,
    };

    const locator = methodMap[methodName];

    if (!locator) {
      throw new Error(
        `Invalid login method: ${method}. Use password, mfa or otp.`
      );
    }

    await this.validateLocator(
      locator,
      `${methodName} login option`
    );

    await locator.check();
  }

  // Show / Hide Password
  async togglePasswordVisibility() {
    const locator = await this.validateLocator(
      this.locators.passwordToggle,
      'Password visibility toggle'
    );

    await locator.click();
  }

  // Click Login Button
  async clickLogin() {
    const locator = await this.validateLocator(
      this.locators.loginButton,
      'Login button'
    );

    await locator.click();
  }

  // Click Demo Login Button
  async clickDemoLogin() {
    const locator = await this.validateLocator(
      this.locators.demoLoginButton,
      'Demo Login button'
    );

    await locator.click();
  }

  // Click Forgot Password
  async clickForgotPassword() {
    const locator = await this.validateLocator(
      this.locators.forgotPassword,
      'Forgot Password'
    );

    await locator.click();
  }

  // Complete Login Using User ID
  async loginWithUserId(userId, password) {
    await this.selectUserIdTab();
    await this.enterUserID(userId);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  // Complete Login Using Mobile Number
  async loginWithMobileNumber(mobileNumber, password) {
    await this.selectMobileNumberTab();
    await this.enterMobileNumber(mobileNumber);
    await this.enterPassword(password);
    await this.clickLogin();
  }
}

module.exports = BaseLoginPage;
