import { test, expect } from '@playwright/test';

test('Login existoso', async ({ page }) => {
  
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
 
 
  await expect(page.getByText('Swag')).toBeVisible();
  await expect(page.getByText('Swag',)).toBeVisible();




  await expect(page.locator('[data-test="title"]')).toContainText('Arte');

});

test('Login existoso 1', async ({ page }) => {
  
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
 
 
  await expect(page.getByText('Swag')).toBeVisible();
  await expect(page.getByText('Swag',)).toBeVisible();




  await expect(page.locator('[data-test="title"]')).toContainText('Arte');

});