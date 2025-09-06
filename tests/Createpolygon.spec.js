import { test } from '@playwright/test';
import { login } from '../utils/login';
test('main polygon creation', async ({ page }) => {
  await login (page);
  await page.getByRole('button', { name: 'Order Management' }).click();
  await page.getByRole('button', { name: 'Create Order' }).click();
  await page.getByRole('textbox', { name: 'Enter Locality Name' }).fill('Fiverse2 polygon');
  await page.getByRole('dialog').getByRole('button', { name: 'Submit' }).click();
  await page.waitForTimeout(2000)
  await page.getByRole('button', { name: 'Start Main Polygon' }).click();
  await page.locator('button[title="Toggle fullscreen view"].MapTools_all_control__1y9EF').click();
  await page.waitForTimeout(2000);
  await page.getByPlaceholder("Search by Place").fill('28.544679,77.336989');
  await page.waitForTimeout(2000);
  const mapInfo = await page.evaluate(() => {
    return {
      mapInstance: window.mapInstance ? Object.keys(window.mapInstance) : null,
      L: window.L ? Object.keys(window.L) : null,
      google: window.google ? Object.keys(window.google) : null,
      mapbox: window.mapboxgl ? Object.keys(window.mapboxgl) : null
    };
  });
 // console.log('Map Debug Info:', mapInfo);
  await page.evaluate(() => {
    const zoomIn = document.querySelector('.leaflet-control-zoom-in') || 
                   document.querySelector('.map-zoom-in') ||
                   document.querySelector('[aria-label="Zoom in"]');
    // if (zoomIn) {
    //   for (let i = 0; i < 10; i++) {
    //     zoomIn.click();
    //     new Promise(resolve => setTimeout(resolve, 300));
    //   }
    // } else {
    //   console.error('No zoom controls found');
    // }
  });
  await name(page)
// const polygonPixels = [
//   { x: 400, y: 200 }, // top-left
//   { x: 800, y: 220 }, // top-middle-right
//   { x: 1000, y: 300 }, // top-right
//   { x: 950, y: 500 },  // mid-right
//   { x: 850, y: 650 },  // bottom-right
//   { x: 600, y: 700 },  // bottom-middle
//   { x: 350, y: 650 },  // bottom-left
//   { x: 300, y: 450 },  // mid-left
//   { x: 400, y: 200 }   // back to start (close polygon)
// ];
// for (const point of polygonPixels) {
//   await page.mouse.click(point.x, point.y);
//   await page.waitForTimeout(300);
// }
// const last = polygonPixels[polygonPixels.length - 1];
// await page.mouse.dblclick(last.x, last.y);
await page.getByRole('textbox', { name: 'Projected Household Count' }).click();
await page.getByRole('textbox', { name: 'Projected Household Count' }).fill('13');
await page.getByRole('textbox', { name: 'Projected Home Pass Count' }).click();
await page.getByRole('textbox', { name: 'Projected Home Pass Count' }).fill('22');
await page.getByRole('textbox', { name: 'Mobility User Count' }).click();
await page.getByRole('textbox', { name: 'Mobility User Count' }).fill('23');
await page.getByRole('textbox', { name: 'B2B User Count' }).click();
await page.getByRole('textbox', { name: 'B2B User Count' }).fill('23');
await page.getByRole('textbox', { name: 'Vo-wifi User Count' }).click();
await page.getByRole('textbox', { name: 'Vo-wifi User Count' }).fill('21');
await page.getByRole('textbox', { name: 'Leads Count' }).click();
await page.getByRole('textbox', { name: 'Leads Count' }).fill('22');
await page.locator('.css-194vhft').click();
await page.getByRole('option', { name: 'ACT' }).click();
await page.getByRole('textbox', { name: 'Competition Home Pass Count' }).click();
await page.getByRole('textbox', { name: 'Competition Home Pass Count' }).fill('2');
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(1000);
//await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
//await page.waitForTimeout(500);
await page.keyboard.press('PageDown');
await page.getByRole('button',{name: 'Submit'}).click();
await page.waitForTimeout(1000);
await page.getByRole('button', { name: 'Save as Draft' }).click();
});