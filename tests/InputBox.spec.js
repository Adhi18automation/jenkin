import {test,expect} from '@playwright/test'

test('InputBox',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

   await expect(page.locator('#name')).toBeVisible();
   await expect(page.locator('#name')).toBeEnabled();
   await expect(page.locator('#name')).toBeEditable();
   await expect(page.locator('#name')).toBeEmpty();

   //  const InputBox = await page.locator('#name'); ---->Type1
   //  await InputBox.fill('Dhiyan');
   //  await page.fill('#name','Dhiyan');  ---->Type2
   //  ------Type1-------
       await page.locator('#name').fill('Dhiyan');
  

       await page.waitForTimeout(3000);
    
});