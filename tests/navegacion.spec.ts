import { test, expect } from '@playwright/test';

test.describe('Navegacion', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        
    });

    test('Navegacion hacia la pagina de login', async ({ page }) => {

        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
        await expect(page.getByText('Swag Labs')).toBeVisible();
        await expect(page).toHaveURL(/inventory/);
        await page.goto('https://www.saucedemo.com/cart.html');
        await expect(page).toHaveURL(/cart.html/);
        await page.goto('https://www.saucedemo.com/checkout-step-one.html');
        await expect(page).toHaveURL(/checkout-step-one.html/);
        await page.goBack();
        await expect(page).toHaveURL(/cart.html/);
        await page.goForward();
        await expect(page).toHaveURL(/checkout-step-one.html/); 

    });

});