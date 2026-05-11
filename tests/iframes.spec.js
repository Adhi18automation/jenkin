import {test,expect} from '@playwright/test'
test('handle iframes', async ({page})=>{

    await page.goto('https://demo.automationtesting.in/Frames.html');

    const frame = await page.frame({url: 'https://demo.automationtesting.in/SingleFrame.html'})

    await frame.fill('')
})