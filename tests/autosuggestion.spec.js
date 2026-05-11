//import {test,expect} from '@playwright/test'
const {test,expect} = require('@playwright/test')

test('autosuggestion',async ({page})=>{ 
  
    await page.goto('https://www.redbus.com/');
    
   
    await page.fill('#src','chennai');
    
    await page.waitForTimeout(50000);
    
    await page.waitForSelector('//li[contains(@class,"sc-csuQGl ARyzv")]//div[@class="item-name"]');
    
    const from = await page.$$('//li[contains(@class,"sc-csuQGl ARyzv")]//div[@class="item-name"]');

    for(let option of from)
    {
        option = await option.textContent();
         console.log(option);
    }



});