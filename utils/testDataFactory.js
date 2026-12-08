const users = require("../test-data/users.json");

class TestDataFactory {
  static getUser(role = "user") {
    const user = users[role];

    if (!user) {
      throw new Error(`Test data not found for role: ${role}`);
    }

    return { ...user };
  }

  static getPasswordResetData(role = "user") {
    const user = this.getUser(role);

    return {
      mobileNumber: user.mobileNumber,
      otp: user.otp,
      currentPassword: user.currentPassword,
      newPassword: user.newPassword,
    };
  }
}

module.exports = TestDataFactory;
