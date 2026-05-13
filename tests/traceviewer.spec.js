import {test , expect} from '@playwright/test'

test('Trace viewer demo', async ({page}) => {

    await page.goto('https://the-internet.herokuapp.com/'); 

})
