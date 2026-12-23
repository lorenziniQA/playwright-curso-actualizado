import * as fs from 'fs';
import * as path from 'path';
import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';


test.describe('Manejo de datos', () => {

    const casos = [
        { usuario: 'standard_user', clave: 'secret_sauce', esperado: 'Products' },
        { usuario: 'locked_out_user', clave: 'secret_sauce', esperado: 'Sorry, this user has been locked out.' },
        { usuario: 'standard_user', clave: 'mala', esperado: 'Username and password do not match' },
    ];

    const ruta = path.join(__dirname, 'data', 'login.json');
    const casosJson = JSON.parse(fs.readFileSync(ruta, 'utf-8'));


    for (const caso of casos) {
        test(`login con ${caso.usuario} / ${caso.clave}`, async ({ page }) => {
            await page.goto('https://www.saucedemo.com/');
            await page.getByPlaceholder('Username').fill(caso.usuario);
            await page.getByPlaceholder('Password').fill(caso.clave);
            await page.getByRole('button', { name: 'Login' }).click();
            await expect(page.getByText(caso.esperado)).toBeVisible();
        });
    }

    for (const caso of casosJson) {
        test(`login con ${caso.usuario} / ${caso.clave} desde JSON`, async ({ page }) => {
            await page.goto('https://www.saucedemo.com/');
            await page.getByPlaceholder('Username').fill(caso.usuario);
            await page.getByPlaceholder('Password').fill(caso.clave);
            await page.getByRole('button', { name: 'Login' }).click();
            await expect(page.getByText(caso.esperado)).toBeVisible();
        });
    }


    test(`login con datos aleatorios`, async ({ page }) => {
        const username = faker.internet.username();
        const password = faker.internet.password();

        console.log('Usuario aleatorio: ' + username);
        console.log('Contraseña aleatoria: ' + password);

        await page.goto('https://www.saucedemo.com/');
        await page.getByPlaceholder('Username').fill(username);
        await page.getByPlaceholder('Password').fill(password);
        await page.waitForTimeout(3000);
    });

    test(`login con datos de ambiente`, async ({ page }) => {
        await page.goto('/');
        await page.getByPlaceholder('Username').fill(process.env.USUARIO!);
        await page.getByPlaceholder('Password').fill(process.env.CLAVE!);

    });

});