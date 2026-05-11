//import {test,expect} from '@playwright/test'
const {test,expect} = require('@playwright/test')

test('bootstrap dropdown',async ({page})=>{ 

    await page.goto('https://testautomationpractice.blogspot.com/');
});