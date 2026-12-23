import { test, expect } from '../fixtures/Paginas';
import { ENDPOINTS } from '../api/endpoint';
// Ejercicio de debug: estos 4 tests fallan. Encuentren por qué y corríjanlos.
test.describe('Debug', () => {

    test('agregar la mochila al carrito', async ({ inventarioConLoginExplicito }) => {
    // CAMBIO: Usar inventarioConLoginExplicito en lugar de inventarioConSesion
    // RAZÓN: Este fixture garantiza login explícito (no depende de storageState)
    // VENTAJA: Este test funciona incluso sin correr setup primero
    await inventarioConLoginExplicito.page.pause();

    //faltaba agregar la selección del producto específico antes de hacer click en el botón
    // NOTA: Usar inventarioConLoginExplicito para acceder a los productos
    const mochila = inventarioConLoginExplicito.productos.filter({ hasText: 'Sauce Labs Backpack' });
    await mochila.getByRole('button', { name: 'Add to cart' }).click();
    await expect(inventarioConLoginExplicito.encabezado.contadorCarrito).toHaveText('1');
});
    test('el precio de la mochila es correcto', async ({ inventarioConLoginExplicito }) => {
        const mochila = inventarioConLoginExplicito.productos.filter({ hasText: 'Sauce Labs Backpack' });
        const precio = await mochila.locator('.inventory_item_price').textContent();
        //Fix:  actualizar el valor de tu have text al valor correcto del precio de la mochilla
        await expect(mochila.locator('.inventory_item_price')).toHaveText('$29.99');
    });
    test('el carrito muestra el producto agregado', async ({ inventarioConLoginExplicito, carritoPage }) => {
        // Asegurarse de que el producto esté agregado antes de abrir el carrito
        const mochila = inventarioConLoginExplicito.productos.filter({ hasText: 'Sauce Labs Backpack' });
        await mochila.getByRole('button', { name: 'Add to cart' }).click();
        await carritoPage.abrir();
        await expect(carritoPage.items).toHaveCount(1);
        await expect(carritoPage.items.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
    });
    test('las frutas cargan', async ({ page, frutasPage }) => {
        await page.route(ENDPOINTS.frutas, async (route) => {
            await new Promise((r) => setTimeout(r, Math.random() * 8000));   // el servidor de pruebas es lento
            await route.continue();
        });
        await frutasPage.abrir();
        await expect(frutasPage.fruta('Strawberry')).toBeVisible();
    });
    
});