
const BasePage = require("../base/BasePage");

class BaseLoginPage extends BasePage {
  constructor(page) {
    super(page);

    this.loginPath = "/login";

    this.locators = {
      // Optional Popups
      domainPopupClose: page.locator(
        'a.domain-btn-close[data-bs-dismiss="modal"]',
      ),
      promoPopupClose: page.locator(
        'img.gp-closeButton[data-bs-dismiss="modal"]',
      ),

      // Login Tabs
      mobileNumberTab: page.locator('label[for="phone"]'),
      userIdTab: page.locator('label[for="userid"]'),

      // Login Fields
      userId: page.locator('input[formcontrolname="userId"]:visible'),
      mobileNumber: page.locator("input#login-mobile-number-l"),

      // Password, MFA and OTP Fields
      password: page.locator('input.pass_log_id[type="password"]:visible'),
      mfaCode: page.locator(
        'input.pass_log_id[placeholder="Enter 6 - Digit Code*"]:visible',
      ),
      otpInput: page.locator(
        'input.pass_log_id[placeholder="Enter OTP"]:visible',
      ),

      // Password Visibility
      passwordToggle: page.locator("span.toggle-password:visible"),

      // Login Buttons
      loginButton: page.locator("button.get-otp-btn:visible"),
      getOtpButton: page.locator("#otp-btn-l"),
      demoLoginButton: page.locator("button.back-btn"),

      // Login Methods
      passwordOption: page.locator("#login-password"),
      mfaOption: page.locator("#login-mfa"),
      otpOption: page.locator("#login-otp"),

      // Forgot Password
      forgotPassword: page.getByText("Forgot Password?", {
        exact: true,
      }),
    };
  }

  // Validate Locator
  async validateLocator(locator, locatorName) {
    const count = await locator.count();

    if (count === 0) {
      throw new Error(
        `${locatorName} locator was not found on the page.`,
      );
    }

    if (count > 1) {
      throw new Error(
        `${locatorName} locator matched ${count} elements. Expected only one.`,
      );
    }

    return locator;
  }

  // Open Login Page
  async openLoginPage() {
    await this.navigate(this.loginPath);

    await this.page.waitForLoadState("domcontentloaded");

    await this.closeOptionalPopups();
  }

  // Close Optional Popup
  async closeOptionalPopup(locator, timeout = 2000) {
    const popup = locator.first();

    const isVisible = await popup
      .waitFor({ state: "visible", timeout })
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
    const domainModal = this.page.locator("#multi-domain-modal");

    // First handle the domain modal
    const domainModalVisible = await domainModal
      .waitFor({ state: "visible", timeout: 5000 })
      .then(() => true)
      .catch(() => false);

    let domainPopupClosed = false;

    if (domainModalVisible) {
      domainPopupClosed = await this.closeOptionalPopup(
        this.locators.domainPopupClose,
        5000,
      );

      if (domainPopupClosed) {
        await domainModal.waitFor({
          state: "hidden",
          timeout: 5000,
        });
      }
    }

    // Then handle the promotional popup
    const promoPopupClosed = await this.closeOptionalPopup(
      this.locators.promoPopupClose,
      5000,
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
      "Mobile Number tab",
    );

    await locator.click();
  }

  // Select User ID Tab
  async selectUserIdTab() {
    const locator = await this.validateLocator(
      this.locators.userIdTab,
      "User ID tab",
    );

    await locator.click();
  }

  // Enter User ID
  async enterUserID(userId) {
    const locator = await this.validateLocator(
      this.locators.userId,
      "User ID",
    );

    await locator.fill(userId);
  }

  // Enter Mobile Number
  async enterMobileNumber(mobileNumber) {
    const locator = await this.validateLocator(
      this.locators.mobileNumber,
      "Mobile Number",
    );

    await locator.fill(String(mobileNumber));
  }

  // Enter Password
  async enterPassword(password) {
    const locator = await this.validateLocator(
      this.locators.password,
      "Password",
    );

    await locator.fill(password);
  }

  // Enter MFA Code
  async enterMfaCode(code) {
    const locator = await this.validateLocator(
      this.locators.mfaCode,
      "MFA Code",
    );

    await locator.fill(String(code));
  }

  // Select Login Method
  async selectLoginMethod(method) {
    const methodName = String(method).toLowerCase();

    const methodMap = {
      password: {
        radio: this.locators.passwordOption,
        label: this.page.locator(
          "label.custom-radio:has(#login-password)",
        ),
      },
      mfa: {
        radio: this.locators.mfaOption,
        label: this.page.locator(
          "label.custom-radio:has(#login-mfa)",
        ),
      },
      otp: {
        radio: this.locators.otpOption,
        label: this.page.locator(
          "label.custom-radio:has(#login-otp)",
        ),
      },
    };

    const selectedMethod = methodMap[methodName];

    if (!selectedMethod) {
      throw new Error(
        `Invalid login method: ${method}. Use password, mfa or otp.`,
      );
    }

    await this.validateLocator(
      selectedMethod.label,
      `${methodName} login option label`,
    );

    await selectedMethod.label.click();

    const isChecked = await selectedMethod.radio.isChecked();

    if (!isChecked) {
      throw new Error(
        `${methodName} login method was not selected successfully.`,
      );
    }
  }

  // Request OTP
  async requestOtp() {
    const locator = await this.validateLocator(
      this.locators.getOtpButton,
      "GET OTP button",
    );

    await locator.waitFor({ state: "visible" });

    if (!(await locator.isEnabled())) {
      throw new Error(
        "GET OTP button is disabled. Check the mobile number and OTP state.",
      );
    }

    await locator.click();

    await this.locators.otpInput.waitFor({
      state: "visible",
      timeout: 10000,
    });

    if (!(await this.locators.otpInput.isEnabled())) {
      throw new Error(
        "OTP input is still disabled after OTP request.",
      );
    }
  }

  // Enter OTP
  async enterOtp(otp) {
    const locator = await this.validateLocator(
      this.locators.otpInput,
      "OTP input",
    );

    if (!(await locator.isEnabled())) {
      throw new Error(
        "OTP input is disabled. Request OTP before entering the code.",
      );
    }

    await locator.fill(String(otp));
  }

  // Show / Hide Password
  async togglePasswordVisibility() {
    const locator = await this.validateLocator(
      this.locators.passwordToggle,
      "Password visibility toggle",
    );

    await locator.click();
  }

  // Click Login
  async clickLogin() {
    const locator = await this.validateLocator(
      this.locators.loginButton,
      "Login button",
    );

    await locator.click();
  }

  // Click Demo Login
  async clickDemoLogin() {
    const locator = await this.validateLocator(
      this.locators.demoLoginButton,
      "Demo Login button",
    );

    await locator.click();
  }

  // Click Forgot Password
  async clickForgotPassword() {
    const locator = await this.validateLocator(
      this.locators.forgotPassword,
      "Forgot Password",
    );

    await locator.click();
  }

  // Mobile + Password
  async loginWithMobilePassword(mobileNumber, password) {
    await this.selectMobileNumberTab();
    await this.selectLoginMethod("password");
    await this.enterMobileNumber(mobileNumber);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  // Mobile + MFA
  async loginWithMobileMFA(mobileNumber, code) {
    await this.selectMobileNumberTab();
    await this.selectLoginMethod("mfa");
    await this.enterMobileNumber(mobileNumber);
    await this.enterMfaCode(code);
    await this.clickLogin();
  }

  // Mobile + OTP
  async loginWithMobileOTP(mobileNumber, otp) {
    await this.selectMobileNumberTab();
    await this.selectLoginMethod("otp");
    await this.enterMobileNumber(mobileNumber);
    await this.requestOtp();
    await this.enterOtp(otp);
    await this.clickLogin();
  }

  // User ID + Password
  async loginWithUserIdPassword(userId, password) {
    await this.selectUserIdTab();
    await this.selectLoginMethod("password");
    await this.enterUserID(userId);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  // User ID + MFA
  async loginWithUserIdMFA(userId, code) {
    await this.selectUserIdTab();
    await this.selectLoginMethod("mfa");
    await this.enterUserID(userId);
    await this.enterMfaCode(code);
    await this.clickLogin();
  }
}

module.exports = BaseLoginPage;
