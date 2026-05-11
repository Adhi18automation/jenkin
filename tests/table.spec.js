import {test,expect} from '@playwright/test'
//const {test,expect} = require('@playwrighht/test')

test('tables',async ({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/')
    
    const table = await page.locator('//table[@name="BookTable"]');

    const headersColumn = await table.locator('tbody tr th');

    console.log('number of columns:',await headersColumn.count());

    await expect(await headersColumn.count()).toBe(4);

 
   const Rows = await table.locator('tbody tr');

   console.log(' number of rows:',await Rows.count());

   await expect(await Rows.count()).toBe(7);
   
   //filter the data from table

   for(let i=0; i< await Rows.count();i++){
        const rowText = await Rows.nth(i);
       const cellText = await rowText.locator('td');
     //   console.log(cellText);

        for(let j=0; j <await cellText.count();j++){
            const cellValue = await cellText.nth(j).textContent();
            console.log(cellValue);
        }
   }

 
});
