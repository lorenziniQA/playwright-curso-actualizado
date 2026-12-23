import { test, expect } from '../fixtures/Paginas';

test.describe('Menú lateral', () => {

  test('cerrar sesión vuelve al login', async ({ loginPage, inventarioPage }) => {
    await loginPage.abrir();
    await loginPage.iniciarSesion(process.env.USUARIO!, process.env.CLAVE!);

    await inventarioPage.menu.cerrarSesion();
    await expect(loginPage.botonLogin).toBeVisible();
  });

  test('reiniciar el estado vacía el carrito', async ({ loginPage, inventarioPage }) => {
    await loginPage.abrir();
    await loginPage.iniciarSesion(process.env.USUARIO!, process.env.CLAVE!);

    await inventarioPage.agregarProducto('Sauce Labs Backpack');
    await expect(inventarioPage.encabezado.contadorCarrito).toHaveText('1');

    await inventarioPage.menu.reiniciarEstado();
    await expect(inventarioPage.encabezado.contadorCarrito).toBeHidden();
  });
});
