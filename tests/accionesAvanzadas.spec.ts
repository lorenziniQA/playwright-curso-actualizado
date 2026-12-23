import { test, expect } from '@playwright/test';

test.describe('Acciones avanzadas', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    });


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

    test('Ventanas y tabs', async ({ page }) => {

        //tab
        //listener
        const promesaPestana = page.waitForEvent('popup');     // 1. preparar la espera ANTES del clic
        await page.getByRole('link', { name: 'Open Tab' }).click();   // 2. abrir la pestaña
        const nueva = await promesaPestana;
        // 3. obtener la página nueva
        await expect(nueva.getByRole('link', { name: 'cloudflare.com' })).toBeVisible();
        await page.waitForTimeout(3000);
        await nueva.close();

        //windows
        await page.locator('#checkBoxOption1').check();
        await page.waitForTimeout(3000);

        //listener
        const ventana = page.waitForEvent('popup');
        await page.getByRole('button', { name: 'Open Window' }).click();
        const nueva1 = await ventana;                      // 3. obtener la página nueva

        await expect(nueva1).toHaveURL(/qaclickacademy/);
        await expect(nueva1.getByRole('link', { name: 'cloudflare.com' })).toBeVisible();
        await page.waitForTimeout(3000);
        await nueva1.close();

    });

    test('hide / show', async ({ page }) => {

        const campo = page.getByPlaceholder('Hide/Show Example');
        await page.getByRole('button', { name: 'Hide' }).click();
        await expect(campo).toBeHidden();
        await page.getByRole('button', { name: 'Show' }).click();
        await expect(campo).toBeVisible();

    });

    test('tabla', async ({ page }) => {

        const filas = page.locator("table[name='courses'] tr");
        await expect(filas).toHaveCount(10);
        // encabezado + 10 cursos
        const fila = filas.filter({ hasText: 'Learn SQL' });
        await expect(fila.locator('td').nth(2)).toHaveText('25');   // tercera columna: Price


    });

    test('tabla encabezado fijo', async ({ page }) => {

        const montos = await page.locator("//div[@class='tableFixHead']//td[4]").allTextContents();

        let suma = 0;

        for (const i of montos) {
            suma = suma + Number(i);  // Number convierte el texto '28' en el número 28
        }

        const textoTotal = await page.locator('.totalAmount').textContent();
        expect(textoTotal).toContain(String(suma));

        console.log('Suma: ' + suma);
        console.log('Texto total: ' + textoTotal);


    });

    test.only('iframe', async ({ page }) => {

        const marco = page.frameLocator('#courses-iframe'); // entrar al iframe

        await marco.getByRole('link', { name: 'Mentorship' }).click(); // los locators se usan igual, desde marco
        await page.waitForTimeout(3000);
        await expect(marco.getByText('BRONZE', { exact: true })).toBeVisible();



    });





});

