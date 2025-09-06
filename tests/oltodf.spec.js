import { test, expect } from '@playwright/test';
import { login } from '../utils/login';

test('test', async ({ page }) => {
  await login(page)
  await page.getByRole('button', { name: 'Order Management' }).click();
  await page.getByRole('cell', { name: 'NCR_web_test_two __1749529872' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Zoom In' }).nth(1).click();
  await page.getByRole('button', { name: 'User Driven Layer' }).click();
  await page.getByRole('button', { name: 'EWA01' }).click();
  await page.getByRole('button', { name: 'Zoom In' }).nth(1).click();
  await page.getByRole('button', { name: 'Zoom In' }).nth(1).click();
  await page.getByRole('button', { name: 'EWA01' }).click({
    button: 'right'
  });
  await page.getByText('Relocate ODF').click();
  await page.getByRole('button', { name: 'EWA01' }).click();
  await page.getByRole('img', { name: 'check_circle_hand' }).click();
  await page.getByRole('button', { name: 'EWA01' }).click({
    button: 'right'
  });
  await page.getByText('Relocate ODF').click();
  await page.getByRole('button', { name: 'EWA01' }).click();
  await page.getByRole('button', { name: 'EWA01' }).click();
  await page.getByRole('button', { name: 'EWA01' }).click();
  await page.getByRole('button', { name: 'Zoom In' }).nth(1).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Zoom In' }).nth(1).click();
  await page.getByRole('button', { name: 'add circle' }).click();
  await page.getByRole('button', { name: 'Add OLT Add OLT' }).click();
  await page.getByLabel('OLT').locator('img').click();
  await page.getByLabel('OLT').locator('img').click();
  await page.getByRole('button', { name: 'Zoom In' }).nth(1).click();
  await page.getByRole('button', { name: 'User Driven Layer' }).click();
  await page.getByRole('img', { name: 'OLT' }).locator('img').click();
  await page.getByRole('img', { name: 'check_circle_hand' }).click();
  await page.getByText('Add', { exact: true }).click();
  await page.getByRole('button', { name: 'YEO' }).click({
    button: 'right'
  });
  await page.getByText('Connect ODF').click();
  await page.locator('.gm-style > div > div:nth-child(2)').click();
  await page.getByRole('button', { name: 'CXB05' }).click();
  await page.locator('#fiberCableType').selectOption('12');
  await page.getByText('Connect').click();
});