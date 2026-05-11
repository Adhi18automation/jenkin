//import {test,expect} from '@playwright/test'
const {test,expect} = require('@playwright/test')

test('Checkbox',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
  
    const day='monday';
    //locating single checkbox and checked 
    await page.check(`//input[@id='${day}' and @type="checkbox"]`);
    //await page.locator('//input[@id="sunday" and @type="checkbox"]').check();
    await page.waitForTimeout(3000);

    //valdidation 
   //expect(await page.locator('//input[@id="sunday" and @type="checkbox"]')).toBeChecked();
  // expect(await page.locator('//input[@id="sunday" and @type="checkbox"]').isChecked()).toBeTruthy();


//    //multiple checkbox 
//  const   checkboxlocator =[
//                              '//input[@id="sunday" and @type="checkbox"]',
//                              '//input[@id="tuesday" and @type="checkbox"]',
//                              '//input[@id="saturday" and @type="checkbox"]'
//                                                                             ];
//     for(const  checkItems of checkboxlocator)  
//         {
//             await page.locator(checkItems).check();
//         }       

//         await page.waitForTimeout(3000);
// // remove the check box
//    for(const checkItems of checkboxlocator)
//    {
//      if(await page.locator(checkItems).isChecked())
//      {
//         await page.locator(checkItems).uncheck();
//      }
//    }









})


        