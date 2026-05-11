import {test,expect} from '@playwright/test'

test('RadioButton',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
     
    const male='male';
    const female='female';
    // const radioButton = await page.locator('//input[@id="male"]'); --->Type1
    // await radioButton.check();
    // await page.locator('//input[@id="male"]').check(); ---->Type2
    // ------Type3-------
    await page.check('//input[@id="male"]');
    //---------- access dynamic -------- 
    // await page.check(`//input[@id='${female}']`);
  

    await expect(page.locator('//input[@id="male"]')).toBeChecked();
    await expect(page.locator('//input[@id="male"]').isChecked()).toBeTruthy();

    await page.locator('//input[@id="female"]');
    await expect(page.locator('//input[@id="female"]').isChecked()).toBeTruthy();
    await page.waitForTimeout(3000);


});