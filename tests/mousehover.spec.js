import {test,expect} from '@playwright/test';

test('handle mouse hover', async ({page}) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const  MouseHover = await page.locator('//div[@class="dropdown"]');

  await MouseHover.hover();

  const submenu = await page.locator("//a[text()='Laptops']");

  await submenu.hover();

  await expect(submenu).toBeVisible();

  await page.waitForTimeout(3000);



});