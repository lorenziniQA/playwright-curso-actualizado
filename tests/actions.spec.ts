import { test, expect } from '@playwright/test';

test.describe('Acciones avanzadas', () => {

    /* test.beforeEach(async ({ page }) => {
         await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
     });
 */

    test('Mouse Hover', async ({ page }) => {

        await page.getByRole('button', { name: 'Mouse Hover' }).hover(); // Hover over the button with the name 'Mouse Hover' 
        await page.waitForTimeout(3000);
        await page.getByRole('link', { name: 'Top' }).click();
        await expect(page).toHaveURL(/#top/);

    });

    test('Checkboxes and Radio Buttons', async ({ page }) => {

        await page.locator('#checkBoxOption1').check();
        await expect(page.locator('#checkBoxOption1')).toBeChecked();
        await page.locator('#checkBoxOption1').uncheck();
        await page.locator("input[value='radio2']").check();
        await expect(page.locator("input[value='radio2']")).toBeChecked();

    });

    test('Dropdowns', async ({ page }) => {

        await page.locator('#dropdown-class-example').selectOption('option2');
        await expect(page.locator('#dropdown-class-example')).toHaveValue('option2');
    });

    test('Press Key', async ({ page }) => {

        await page.getByPlaceholder('Type to Select Countries').pressSequentially('Bra', { delay: 2000 });
        await page.getByText('Brazil', { exact: true }).click();
        await expect(page.locator('#autocomplete')).toHaveValue('Brazil');

    })

    test('Alerts', async ({ page }) => {

        page.once('dialog', async (dialogo) => {
            expect(dialogo.message()).toContain('Rodrigo');
            await dialogo.dismiss();   // o dialogo.dismiss() para «Cancelar»
        }); // Listen for the next dialog event and handle it

        await page.locator('#name').fill('Rodrigo');
        await page.locator('#alertbtn').click();

    });

    test('pestañas', async ({ page }) => {

        const promesaPestana = page.waitForEvent('popup');     // 1. preparar la espera ANTES del clic
        await page.getByRole('link', { name: 'Open Tab' }).click();   // 2. abrir la pestaña
        const nueva = await promesaPestana;                      // 3. obtener la página nueva
        await expect(nueva).toHaveURL(/qaclickacademy/);
        await expect(nueva.getByRole('link', { name: 'cloudflare.com' })).toBeVisible();
        await page.waitForTimeout(3000);
        await page.locator('#dropdown-class-example').selectOption('option2');
        await page.waitForTimeout(3000);
        await nueva.close();
        await page.waitForTimeout(3000);
    });

    test('ventana', async ({ page }) => {

        const promesaPestana = page.waitForEvent('popup');     // 1. preparar la espera ANTES del clic
        await page.getByRole('button', { name: 'Open Window' }).click();   // 2. abrir la pestaña
        const nueva = await promesaPestana;                      // 3. obtener la página nueva
        await expect(nueva).toHaveURL(/qaclickacademy/);
        await expect(nueva.getByRole('link', { name: 'cloudflare.com' })).toBeVisible();
        await page.waitForTimeout(3000);
        await page.locator('#dropdown-class-example').selectOption('option2');
        await page.waitForTimeout(3000);
        await nueva.close();
        await page.waitForTimeout(3000);
    });

    test('hidden and shown', async ({ page }) => {

        const campo = page.getByPlaceholder('Hide/Show Example');
        await page.getByRole('button', { name: 'Hide' }).click();
        await expect(campo).toBeHidden();
        await page.getByRole('button', { name: 'Show' }).click();
        await expect(campo).toBeVisible();


    });

    test('tabla', async ({ page }) => {

        const filas = page.locator("table[name='courses'] tr");
        await expect(filas).toHaveCount(11);                     // encabezado + 10 cursos

        const fila = filas.filter({ hasText: 'Learn SQL' });
        const precio = fila.locator('td').nth(2);
        await expect(precio).toHaveText('25'); // tercera columna: Price
    });

    test('tabla encabezado fijo', async ({ page }) => {

        const montos = await page.locator("//div[@class='tableFixHead']//td[4]").allTextContents();

        let suma = 0;
        for (const monto of montos) {
            suma = suma + Number(monto);       // Number convierte el texto '28' en el número 28
        }
        const textoTotal = await page.locator('.totalAmount').textContent();
        expect(textoTotal).toContain(String(suma));              // aserción genérica: valores ya leídos

    });

    test('iframe', async ({ page }) => {
        const marco = page.frameLocator('#courses-iframe');   // entrar al iframe
        await marco.getByRole('link', { name: 'Mentorship' }).click();        // los locators se usan igual, desde marco
        await page.waitForTimeout(3000);
        await expect(marco.getByText('BRONZE', { exact: true })).toBeVisible();


    });

    test('file', async ({ page }) => {

        await page.goto('https://the-internet.herokuapp.com/upload');
        await page.locator('#file-upload').setInputFiles('tests/archivos/ejemplo.txt');
        await page.waitForTimeout(3000);
        await page.getByRole('button', { name: 'Upload' }).click();
        await page.waitForTimeout(3000);
        await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();
        await expect(page.locator('#uploaded-files')).toContainText('ejemplo.txt');



    });

    test('download', async ({ page }) => {

        await page.goto('https://the-internet.herokuapp.com/download');
        const enlace = page.getByRole('link', { name: 'puppy.png' });
        const nombreEsperado = (await enlace.textContent())?.trim();
        console.log('Nombre esperado: ' + nombreEsperado);
        const promesaDescarga = page.waitForEvent('download');     // 1. preparar la espera ANTES del clic
        await enlace.click();
        await page.waitForTimeout(3000);                            // 2. descargar
        const descarga = await promesaDescarga;                     // 3. obtener la descarga
        expect(descarga.suggestedFilename()).toBe(nombreEsperado);
        await descarga.saveAs('descargas/' + descarga.suggestedFilename());
        await page.waitForTimeout(3000);



    });

    test('dragAndDrop', async ({ page }) => {

        await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
        await page.waitForTimeout(3000);
        await page.locator('#column-a').dragTo(page.locator('#column-b'));
        await page.waitForTimeout(3000);
        await expect(page.locator('#column-a header')).toHaveText('B');
        await expect(page.locator('#column-b header')).toHaveText('A');
    });

    test('dragAndDrop1', async ({ page }) => {

        await page.goto('https://jqueryui.com/droppable/');
        await page.waitForTimeout(3000);
        const marco = page.frameLocator('.demo-frame');                    // entrar al iframe
        await marco.locator('#draggable').dragTo(marco.locator('#droppable'));
        await page.waitForTimeout(3000);
        await expect(marco.locator('#droppable')).toContainText('Dropped!');
    });

    test('dragAndDrop2', async ({ page }) => {

        await page.goto('https://jqueryui.com/droppable/');
        await page.waitForTimeout(3000);
        const marco = page.frameLocator('.demo-frame');
        await marco.locator('#draggable').hover();     // ponerse encima del elemento
        await page.mouse.down();                       // presionar el botón
        await marco.locator('#droppable').hover();     // moverse al destino
        await page.mouse.up();
        await page.waitForTimeout(3000);                  // soltar
        await expect(marco.locator('#droppable')).toContainText('Dropped!');

    });

    test('sync1', async ({ page }) => {

        const promesaRespuesta = page.waitForResponse('**/api/v1/fruits');   // 1. preparar la espera
        await page.goto('https://demo.playwright.dev/api-mocking');            // 2. la página llama a la API
        const respuesta = await promesaRespuesta;                              // 3. obtener la respuesta
        expect(respuesta.status()).toBe(200);
        await expect(page.getByText('Strawberry')).toBeVisible();

    });

    test('sync2', async ({ page }) => {

        const promesaRespuesta = page.waitForResponse('**/api/v1/fruits');   // 1. preparar la espera
        await page.goto('https://demo.playwright.dev/api-mocking');            // 2. la página llama a la API
        const respuesta = await promesaRespuesta;                              // 3. obtener la respuesta
        expect(respuesta.ok()).toBeTruthy();          // código entre 200 y 299

        const frutas = await respuesta.json();        // los datos que envió la API
        expect(frutas.length).toBeGreaterThan(0);
        console.log(frutas[0].name);
        console.log(frutas[0].id);


    });




});

