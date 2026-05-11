import {test,expect} from '@playwright/test'
test('NEW STUDENT',async ({page})=>{

    await page.goto('https://auth.uat.pluginlive.com/');

    await page.fill('//input[@id="email"]','Sailesh+001@pluginlive.com');

    await page.fill('//input[@id="psw"]','Sailesh@2021');

    await page.click('//button[@class="btn-primary"]');

    await page.click('//span[@class="ant-menu-title-content"]//div[text()="Institutes"]');
    await page.fill('//input[@placeholder="Search by Institute"]','Jain Polytechnic');

    await page.locator('//div[contains(@class,"sc-gsGlKL")]//span[text()="View"]').first().click();

})