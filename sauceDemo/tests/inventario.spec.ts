import { test, expect } from '../fixtures/Paginas';

test.describe('Catálogo', () => {

  test('muestra los 6 productos', async ({ inventarioConSesion }) => {
    await expect(inventarioConSesion.productos).toHaveCount(6);
    await expect(inventarioConSesion.encabezado.titulo).toHaveText('Products');
  });

  test('ordenar por precio de menor a mayor', async ({ inventarioConSesion }) => {
    await inventarioConSesion.ordenarPor('lohi');
    await expect(inventarioConSesion.precios.first()).toHaveText('$7.99');
  });

  test('ordenar por precio de mayor a menor', async ({ inventarioConSesion }) => {
    await inventarioConSesion.ordenarPor('hilo');
    await expect(inventarioConSesion.precios.first()).toHaveText('$49.99');
  });

  test('ordenar por nombre de la Z a la A', async ({ inventarioConSesion }) => {
    await inventarioConSesion.ordenarPor('za');
    await expect(inventarioConSesion.nombres.first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
  });
  test('ordenar por nombre de la A a la Z', async ({ inventarioConSesion }) => {
    await inventarioConSesion.ordenarPor('az');
    await expect(inventarioConSesion.nombres.first()).toHaveText('Sauce Labs Backpack');
  });

});
