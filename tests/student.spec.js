const { test } = require('@playwright/test');
const LoginPage = require('../pages/loginpage');
const

test('Login Test', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();
  await loginPage.login('adhilingam18@gmail.com', '123456');
});