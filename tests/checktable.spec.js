import {test,expect} from '@playwright/test'
//const {test,expect} = require('@playwrighht/test')

test('handling table',async ({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/')
    
    const table = await page.locator('#productTable');

    const headersColumn = await table.locator('thead tr th');

    console.log('number of columns:',await headersColumn.count());

    await expect(await headersColumn.count()).toBe(4);

 
   const Rows = await table.locator('tbody tr');

   console.log(' number of rows:',await Rows.count());

   await expect(await Rows.count()).toBe(5);
   
   //filter the data from table single data
/*
 const filteredRows = await Rows.filter({
    has: page.locator('td'),
    hasText: 'Smartwatch'
   })
  
  await filteredRows.locator('input').check();
*/

//filter the data from table multiple data

/*
await filterDataFromTable(Rows,page,'Smartwatch');
await filterDataFromTable(Rows,page,'Laptop');
await filterDataFromTable(Rows,page,'Wireless Earbuds');

//filter the data from table multiple data
async function filterDataFromTable(Rows,page,data){


 const filteredRows = await Rows.filter({
    has: page.locator('td'),
    hasText: data 
   })
  
  await filteredRows.locator('input').check();

}
  */

      const pages = await page.locator('.pagination li a');

  for(let p=0; p < await pages.count(); p++){

       if(p>0){
        await pages.nth(p).click();
       }


    for(let i=0; i < await Rows.count(); i++)   
    {
        const row = await Rows.nth(i);
        const tds = await row.locator('td');

        for(let j=0; j < await tds.count()-1; j++){
            const td = await tds.nth(j);
            const text = await td.textContent();
            console.log(text);
        }
    }
      }

  await page.waitForTimeout(3000);

});
