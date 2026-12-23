import { test, expect } from '../fixtures/Paginas';
import { ENDPOINTS } from '../api/endpoint';

test.only('la pantalla muestra lo que responde la API (respuesta simulada)', async ({ page, frutasPage }) => {
  await page.route(ENDPOINTS.frutas, async (route) => {
    await route.fulfill({ json: [{ name: 'Fruta QA', id: 1 }] });
  });
  await frutasPage.abrir();
  await expect(frutasPage.fruta('Fruta QA')).toBeVisible();
  await expect(frutasPage.fruta('Strawberry')).toHaveCount(0);
});

test.describe('Ejercicio 1: mocks', () => {
  test('1. Tres frutas simuladas: mockear Mango, Papaya y Maracuyá', async ({ page, frutasPage }) => {
    //este ejercicio es para eliminar strawberry de la api response, o sea la lista sale pero sin straberry.
    // en este test especificamente de gemini, la lista no carga y se necesita mockear las frutas para que se vean en la UI.
    //pero el test pasa, por ende la validacion esta mal.
    await page.route(ENDPOINTS.frutas, async (route) => {
      const json = [
        { name: 'Mango', id: 1 },
        { name: 'Papaya', id: 2 },
        { name: 'Maracuyá', id: 3 },
      ];
      await route.fulfill({ json });
    });

    await frutasPage.abrir();

    await expect(frutasPage.fruta('Mango')).toBeVisible();
    await expect(frutasPage.fruta('Papaya')).toBeVisible();
    await expect(frutasPage.fruta('Maracuyá')).toBeVisible();
  });

  test('2. Quitar un dato de la respuesta real: quitar Strawberry con route.fetch()', async ({ page, frutasPage }) => {
  await page.route(ENDPOINTS.frutas, async (route) => {
    try {
      const response = await route.fetch();
      const json: Array<{ name: string; id: number }> = await response.json();
      const filteredFruits = json.filter((fruit) => fruit.name !== 'Strawberry');

      await route.fulfill({ response, json: filteredFruits });
    } catch {
      // Ignore if the page/test closed while the route was in flight
    }
  });

  await frutasPage.abrir();
  await expect(frutasPage.fruta('Strawberry')).toHaveCount(0);

  await page.unrouteAll({ behavior: 'ignoreErrors' });
  });
});