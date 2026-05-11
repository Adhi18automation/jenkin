const BasePage = require('./basepage');

class LoginPage extends basePage {
  constructor(page) {
    super(page); // 🔥 important

    // Locators
    this.email = 'input[name="email"]';
    this.password = 'input[name="password"]';
    this.loginBtn = 'button[type="submit"]';
  }

  async openLoginPage() {
    await this.goto('https://auth.pluginlive.com/');
  }
  
}

module.exports = LoginPage;