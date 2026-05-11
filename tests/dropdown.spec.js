//import {test,expect} from '@playwright/test'
const {test,expect} = require('@playwright/test')

test('DropDown',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

   //  await page.locator('#country').selectOption({ label: 'India' });  ----Type1
   //  await page.locator('#country').selectOption('india');   ----Type2
   //  await page.locator('#country').selectOption({value : 'usa'});  ----Type3
   //  await page.locator('#country').selectOption({index : 1});  ----Type4
       await page.selectOption('#country','india');  

       
    
    await page.waitForTimeout(5000);




/*
 const dropdown = 'China';
await page.locator('#country').selectOption({ label: dropdown });
*/

})