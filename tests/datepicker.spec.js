import { test, expect } from '@playwright/test';

test('handle datepicker', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const date = '20';
  const month = 'May';
  const year = '2025';

  const datepicker = page.locator('//input[@id="datepicker"]');
  await datepicker.click();

  while (true) {
    const monthPicker = await page.locator('//span[@class="ui-datepicker-month"]').textContent();
    const yearPicker = await page.locator('//span[@class="ui-datepicker-year"]').textContent();

    console.log(`Current Month: ${monthPicker}, Current Year: ${yearPicker}`);

    if (monthPicker === month && yearPicker === year) {
      break;
    }

     // const nextBtn = page.locator('//a[@title="Next"]');
     // await nextBtn.click();

      const prevBtn = page.locator('//a[@title="Prev"]');
      await prevBtn.click();
  }

  const dates = await page.$$('//a[@class="ui-state-default"]');

  for (let dt of dates) {
    const dttext = await dt.textContent();
    if (dttext === String(date)) {
      await dt.click();
      break;
    }
  }
});






// import { test, expect } from '@playwright/test';

// test('handle datepicker smartly', async ({ page }) => {
//   await page.goto('https://testautomationpractice.blogspot.com/');

//   const targetDate = '20';
//   const targetMonth = 'May';
//   const targetYear = '2026';

//   await page.locator('//input[@id="datepicker"]').click();

//   const monthNames = [
//     'January', 'February', 'March', 'April', 'May', 'June',
//     'July', 'August', 'September', 'October', 'November', 'December'
//   ];

//   while (true) {
//     const currentMonth = await page.locator('//span[@class="ui-datepicker-month"]').textContent();
//     const currentYear = await page.locator('//span[@class="ui-datepicker-year"]').textContent();

//     console.log(`Current Month: ${currentMonth}, Current Year: ${currentYear}`);

//     if (currentMonth === targetMonth && currentYear === targetYear) {
//       break;
//     }

//     const currentMonthIndex = monthNames.indexOf(currentMonth);
//     const targetMonthIndex = monthNames.indexOf(targetMonth);

//     const currentDate = new Date(Number(currentYear), currentMonthIndex);
//     const desiredDate = new Date(Number(targetYear), targetMonthIndex);

//     if (currentDate < desiredDate) {
//       await page.locator('//a[@title="Next"]').click();
//     } else {
//       await page.locator('//a[@title="Prev"]').click();
//     }
//   }

//   const dates = await page.$$('//a[@class="ui-state-default"]');

//   for (const dt of dates) {
//     const dttext = await dt.textContent();
//     if (dttext === targetDate) {
//       await dt.click();
//       break;
//     }
//   }
// });