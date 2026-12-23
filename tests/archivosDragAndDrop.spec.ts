import { test, expect } from '@playwright/test';

test.describe('Archivos and Drag and Drop', () => {


    test('upload', async ({ page }) => {

        await page.goto('https://the-internet.herokuapp.com/upload');

        await page.locator('#file-upload').setInputFiles('tests/archivos/ejemplo.txt');
        await page.waitForTimeout(3000);
        await page.getByRole('button', { name: 'Upload' }).click();
        await page.waitForTimeout(3000);
        await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();
        await expect(page.locator('#uploaded-files')).toContainText('ejemplo.txt');
        await page.waitForTimeout(3000);

    });

    test('download', async ({ page }) => {

        await page.goto('https://the-internet.herokuapp.com/download');

        const enlace = page.locator('#content a').first();
        const nombreEsperado = (await enlace.textContent())?.trim();
        const promesaDescarga = page.waitForEvent('download');     // 1. preparar la espera ANTES del clic / listener
        await enlace.click();                                       // 2. descargar
        const descarga = await promesaDescarga;
        await page.waitForTimeout(3000);                 // 3. obtener la descarga
        expect(descarga.suggestedFilename()).toBe(nombreEsperado);
        await descarga.saveAs('descargas/' + descarga.suggestedFilename());
        await page.waitForTimeout(3000);

    });

    test('dragAndDrop_1', async ({ page }) => {

        await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
        await page.locator('#column-a').dragTo(page.locator('#column-b'));
        await page.waitForTimeout(4000);
        await expect(page.locator('#column-a header')).toHaveText('B');
        await expect(page.locator('#column-b header')).toHaveText('A');

    });

    test('dragAndDrop_2', async ({ page }) => {

        await page.goto('https://jqueryui.com/droppable/');
        const marco = page.frameLocator('.demo-frame');                    // entrar al iframe
        await marco.locator('#draggable').dragTo(marco.locator('#droppable'));
        await expect(marco.locator('#droppable')).toContainText('Dropped!');
    });

    test('dragAndDrop_3', async ({ page }) => {

        await page.goto('https://jqueryui.com/droppable/');
        const marco = page.frameLocator('.demo-frame');
        await marco.locator('#draggable').hover();     // ponerse encima del elemento
        await page.mouse.down();                       // presionar el botón
        await marco.locator('#droppable').hover();     // moverse al destino
        await page.mouse.up();                         // soltar
        await expect(marco.locator('#droppable')).toContainText('Dropped!');

    });

    test('status validation', async ({ page }) => {

        const promesaRespuesta = page.waitForResponse('**/api/v1/fruits');   // 1. preparar la espera
        await page.goto('https://demo.playwright.dev/api-mocking');            // 2. la página llama a la API
        const respuesta = await promesaRespuesta;                              // 3. obtener la respuesta
        expect(respuesta.status()).toBe(200);
        await expect(page.getByText('Strawberry')).toBeVisible();


    });

    test('status and response validation', async ({ page }) => {

        const promesaRespuesta = page.waitForResponse('**/api/v1/fruits');   // 1. preparar la espera
        await page.goto('https://demo.playwright.dev/api-mocking');            // 2. la página llama a la API
        const respuesta = await promesaRespuesta;                              // 3. obtener la respuesta
        expect(respuesta.ok()).toBeTruthy();          // código entre 200 y 299
        const frutas = await respuesta.json();        // los datos que envió la API
        expect(frutas.length).toBeGreaterThan(0);
        console.log(frutas[0].name);
        console.log('id: ' + frutas[0].id);

    });

});