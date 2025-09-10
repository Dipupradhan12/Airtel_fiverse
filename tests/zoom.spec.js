import { test, expect } from '@playwright/test';

test("upload using FileChooser", async ({ page }) => {
  await page.goto("https://www.ilovepdf.com/pdf_to_word");

  // Wait for file chooser to appear
  const [fileChooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.getByRole('link', { name: 'Select PDF file' }).click() // triggers file chooser
  ]);

  // Set your file path (absolute path)
  await fileChooser.setFiles("C:/Users/a1mbxp8v/Downloads/Appointment Letter -Dipu Pradhan - 15 Dec 2021.pdf");

  await page.pause();
});
