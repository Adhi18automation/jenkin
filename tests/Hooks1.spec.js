import {test,expect} from '@playwright/test'

let page ;

test.beforeEach(async ({browser}) => {
    
    page = await browser.newPage();
    page.goto('https://www.demoblaze.com/');
    await page.locator("//a[text()='Log in']").click();
    await page.type('#loginusername', 'dhiyan');
    await page.type('#loginpassword', 'demo@123');
    await page.click("//button[text()='Log in']");



})

test.afterEach(async () => {

    await page.locator('//a[text()="Log out"]').click();
    await page.close();
})

test('verify login functionality',async () => { 

 await page.locator("//a[text()='Samsung galaxy s6']").click();
})

test('add product to cart',async () => { 

    await page.locator("//a[text()='Samsung galaxy s6']").click();
    await page.locator('//a[@class="btn btn-success btn-lg"]').click();
    await page.waitForTimeout(3000);
})