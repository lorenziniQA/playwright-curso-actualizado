import { test, expect } from '../fixtures/Paginas';
import { leerJson } from '../utils/datos';

const casos = leerJson('usuarios.json');

test.describe('Login', () => {
  for (const caso of casos) {
    test(`login ${caso.caso}`, { tag: '@smoke' }, async ({ loginPage, page }) => {
      await loginPage.abrir();
      await loginPage.iniciarSesion(caso.usuario, caso.clave);

      if (caso.error) {
        await expect(loginPage.mensajeError).toContainText(caso.error);
      } else {
        await expect(page).toHaveURL(/inventory/);
      }
    });
  }
});
