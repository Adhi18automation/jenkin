const {test,expect} = require('@playwright/test');


test('handling file upload',async ({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/');
    
    const filepath1 = 'C:/Users/Dhiyan/Downloads/Day2.txt';
    const filepath2 = 'C:/Users/Dhiyan/Downloads/HTTP+Status+Codes.jpg';
 
     
    await page.setInputFiles('//input[@id="singleFileInput"]', filepath1);

   

    await page.setInputFiles('#multipleFilesInput', [filepath1, filepath2]);

    await page.waitForTimeout(6000);

})

test.only('handling file upload with drag and drop',async ({page})=> {

    await page.goto('https://www.dropzone.dev/');    

})