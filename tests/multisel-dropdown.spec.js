//import {test,expect} from '@playwright/test'
const {test,expect} = require('@playwright/test')

test('multiselect dropdown',async ({page})=>{ 

    await page.goto('https://testautomationpractice.blogspot.com/');

    // await page.selectOption('#colors',['Red','Blue','Green']);
    
    //Assertions
    //check number of options in dropdown
    // const options = await page.locator('#colors option');
    // await expect(options).toHaveCount(7);

    //------------check number of options in dropdown in js----------

    // const options = await page.$$('#colors option');
    // await expect(options.length).toBe(7);

    // console.log("number of options in dropdown is :" +options.length);

    //check presence of value in dropdown
    const options = await page.locator('#colors').textContent();
   // console.log("options in dropdown are :" +options);
   // await expect(options).toContain('Red');
   //await expect(options.includes('Red')).toBeTruthy();
   // await expect(options.includes('black')).toBeTruthy(); ----> false
     await expect(options.includes('black')).toBeFalsy(); 


    await page.waitForTimeout(5000);


})
