import { test, expect } from '@playwright/test';
import path from 'path';

test("practice the session", async ({ page }) => {
  await page.goto("https://www.ilovepdf.com/pdf_to_word");
  await page.pause();

  // Full path to file in Downloads
  const filePath = path.resolve("C:/Users/a1mbxp8v/Downloads/Dipu_Pradhan_annual_payslip.pdf");

  // Upload PDF to file input
  await page.setInputFiles('input[type="file"]', filePath);
});
