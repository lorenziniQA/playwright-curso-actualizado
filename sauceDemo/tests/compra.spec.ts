import { test, expect } from '../fixtures/Paginas';
 
test('compra completa de dos productos', async ({ loginPage, inventarioPage }) => {

  await loginPage.abrir();
  await loginPage.iniciarSesion(process.env.USUARIO!, process.env.CLAVE!);
 
  await inventarioPage.agregarProducto('Sauce Labs Backpack');
  await inventarioPage.agregarProducto('Sauce Labs Bike Light');
  await expect(inventarioPage.encabezado.contadorCarrito).toHaveText('2');
 
  await inventarioPage.encabezado.irAlCarrito();
  await expect(inventarioPage.page).toHaveURL(/.*cart.html/);
});
