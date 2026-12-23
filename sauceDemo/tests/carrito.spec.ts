/// <reference types="node" />
import { test, expect } from '../fixtures/Paginas';

test.describe('Carrito', () => {

  test('agregar y quitar un producto', async ({ loginPageConSesion, inventarioPage }) => {
    // REFACTORIZACIÓN: Reemplazado manualLogin por loginPageConSesion fixture
    // ELIMINADO: await loginPage.abrir();
    // ELIMINADO: await loginPage.iniciarSesion(process.env.USUARIO!, process.env.CLAVE!);
    // La fixture loginPageConSesion ya ejecuta estas líneas automáticamente

    await inventarioPage.agregarProducto('Sauce Labs Backpack');
    await expect(inventarioPage.encabezado.contadorCarrito).toHaveText('1');

    await inventarioPage.quitarProducto('Sauce Labs Backpack');
    await expect(inventarioPage.encabezado.contadorCarrito).toBeHidden();
  });

  test('el carrito muestra los productos agregados', async ({ carritoConProducto }) => {
    await expect(carritoConProducto.items).toHaveCount(1);
    await expect(carritoConProducto.items.first()).toContainText('Sauce Labs Backpack');
  });

  test('seguir comprando vuelve al catálogo', async ({ loginPageConSesion, inventarioPage, carritoPage, page }) => {
    // REFACTORIZACIÓN: Reemplazado manualLogin por loginPageConSesion fixture
    // ELIMINADO: await loginPage.abrir();
    // ELIMINADO: await loginPage.iniciarSesion(process.env.USUARIO!, process.env.CLAVE!);
    // Ya estamos logueados desde la fixture

    // NOTA: loginPageConSesion es del tipo LoginPage, pero usamos inventarioPage para las acciones
    await inventarioPage.encabezado.irAlCarrito();
    await carritoPage.seguirComprando();
    await expect(page).toHaveURL(/inventory/);
  });
});
