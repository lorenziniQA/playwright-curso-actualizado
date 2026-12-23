import { test, expect } from "@playwright/test";
import checkoutData from './data/checkout.json';
import { faker } from '@faker-js/faker';
import * as path from 'path';

const ruta = path.join(__dirname, 'data', 'checkout.json');
for (const caso of checkoutData) {
    test(`Prueba con nombre ${caso.nombre} / apellido ${caso.apellido} / codigo postal ${caso['codigo postal']}`, async ({ page }) => {
        await page.goto('/');
        await page.getByPlaceholder('Username').fill(process.env.USUARIO!);
        await page.getByPlaceholder('Password').fill(process.env.CLAVE!);
        await page.click('#login-button');
        await expect(page).toHaveURL(/.*inventory.html/);
        await page.locator('[data-test="shopping-cart-link"]').click();
        await page.click('#checkout');
        await page.fill('#first-name', caso.nombre);
        await page.fill('#last-name', caso.apellido);
        await page.fill('#postal-code', caso['codigo postal']);
        await page.click('#continue');
        if (caso.esperado) {
            await expect(page.locator('[data-test="error"]')).toHaveText(caso.esperado);
        }
    });
}
    test('Prueba con datos Faker', async ({ page }) => {
        await page.goto('/');
        await page.getByPlaceholder('Username').fill(process.env.USUARIO!);
        await page.getByPlaceholder('Password').fill(process.env.CLAVE!);
        await page.click('#login-button');
        await expect(page).toHaveURL(/.*inventory.html/);
        await page.locator('[data-test="shopping-cart-link"]').click();
        await page.click('#checkout');
        await page.fill('#first-name', faker.person.firstName());
        await page.fill('#last-name', faker.person.lastName());
        await page.fill('#postal-code', faker.location.zipCode());
        await page.click('#continue');
        await expect(page).toHaveURL(/.*checkout-step-two.html/);
        await expect(page.getByText("Checkout: Overview")).toBeVisible();
    });
