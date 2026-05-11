import {test , expect} from '@playwright/test'

test('handling keyboard action',async ({page})=> {  

    await page.goto('https://testautomationpractice.blogspot.com/');

   // const input  = await page.fill('//input[@id="name"]','i love dhiyan advik');

 //  const input  = await page.fill('//input[@id="name"]','i love dhiyan advik');

   const input  = await page.type('//input[@id="name"]','i love dhiyan');


    //selecting the text from input field

    await page.keyboard.press('Control+A');

    //copy the text from input field
    await page.keyboard.press('Control+C');

    //tab to next input field
    await page.keyboard.down('Tab');
    await page.keyboard.up('Tab');

    //paste the text in next input field
    await page.keyboard.press('Control+V');

    // await page.keyboard.down('Control');
    // await page.keyboard.press('KeyA');  
    // await page.keyboard.up('Control');


    await page.waitForTimeout(3000);


})