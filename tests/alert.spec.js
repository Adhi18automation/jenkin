import {test,expect} from '@playwright/test'

test.skip('alert handling ', async ({page})=>{

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    // Listen for the dialog event and handle the alert
    page.on('dialog',async dialog=>{
        await expect(dialog.message()).toContain('I am a JS Alert');
        await expect(dialog.type()).toBe('alert');
        await dialog.accept();

    })

    await page.click("//button[text()='Click for JS Alert']");

    await page.waitForTimeout(6000);

})

test.skip('Confirmation alert handling ', async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Listen for the dialog event and handle the alert
    page.on('dialog',async dialog=>{

        await expect(dialog.type()).toContain('confirm');
        await expect(dialog.message()).toContain('Press a button!');
        // await dialog.accept();
           await dialog.dismiss();

    })

    await page.click("//button[text()='Confirmation Alert']")

    await expect(page.locator('#demo')).toHaveText('You pressed Cancel!');

    await page.waitForTimeout(6000);

})


test('Prompt alert handling ', async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Listen for the dialog event and handle the alert
    page.on('dilog',async dialog=>{

        await expect(dialog.type()).toContain('prompt');
        await expect(dialog.message()).toContain('Please enter your name:');
        await expect(dialog.defaultValue()).toBe('Harry Potter');
          await dialog.accept('adhi');
        //await dialog.dismiss();

    })

    await page.click("//button[text()='Prompt Alert']")

    //   await expect(page.locator('#demo')).toHaveText('Hello adhi! How are you today?');

    await page.waitForTimeout(6000);

})

