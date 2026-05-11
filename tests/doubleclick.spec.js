const {test, expect} = require('@playwright/test');

test('handle double click', async ({page}) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

 const doubleClickButton = await page.locator("//button[text()='Copy Text']");

  // await doubleClickButton.click({ clickCount: 2 });
  await doubleClickButton.dblclick();
    await page.waitForTimeout(5000);

  


})