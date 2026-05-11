const {test,ecpect} = require('@playwright/test')

test('handle drag and drop', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

   const dragable1 = await page.locator('#draggable');

   const droppable1 = await page.locator('#droppable');

    //Approach 1
    await dragable1.hover();
    await page.mouse.down();
    
    await droppable1.hover();
    await page.mouse.up();

      //Approach 2
      
    //await dragable1.dragTo(droppable1);

    await page.waitForTimeout(5000);
})