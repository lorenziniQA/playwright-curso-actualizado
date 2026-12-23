import { test, expect } from '../fixtures/Paginas';
import { ENDPOINTS } from '../api/endpoint';


test('la pantalla muestra lo que responde la API (simulando varias frutas)', async ({ page, frutasPage }) => {
  // NOTA: El route debe configurarse ANTES de navegar a la página
  await page.route(ENDPOINTS.frutas, async (route) => {
    // CORRECCIÓN: Se debe usar UNA sola respuesta con todas las frutas en el array
    // ELIMINADO: Múltiples llamadas a route.fulfill() (solo la primera se ejecuta)
    // route.fulfill() solo puede ser llamado UNA VEZ por solicitud
    // Si se llama múltiples veces, solo la primera tiene efecto
    await route.fulfill({
      json: [
        { name: 'Mango', id: 1 },
        { name: 'Papaya', id: 2 },
        { name: 'Maracuya', id: 3 }
      ]
    });
  }); // simulación de la respuesta de la API, no agrega datos reales

  await frutasPage.abrir();

  // NOTA: Ahora todas las frutas están visibles porque vienen en la misma respuesta
  await expect(frutasPage.fruta('Mango')).toBeVisible();
  await expect(frutasPage.fruta('Papaya')).toBeVisible();
  await expect(frutasPage.fruta('Maracuya')).toBeVisible();

  // CORRECCIÓN: Limpiar las rutas al final del test para evitar errores
  // Esto previene el error "route.fetch: Test ended"
  await page.unrouteAll({ behavior: 'ignoreErrors' });
});

test('Quitar straberry de la respuesta real y verificar su ausencia', async ({ page, frutasPage }) => {
  // NOTA: Este test usa route.fetch() para obtener la respuesta REAL de la API
  // y luego la modifica antes de enviarla al navegador
  await page.route(ENDPOINTS.frutas, async (route) => {
    // Interceptar y obtener la respuesta REAL de la API
    const respuesta = await route.fetch();
    const json = await respuesta.json();

    // CORRECCIÓN: Filtrar la respuesta para remover Strawberry
    // json.filter() elimina objetos que coincidan con la condición
    const filtrado = json.filter((fruta: any) => fruta.name !== 'Strawberry');

    // CORRECCIÓN: Usar route.fulfill() SOLO con el json filtrado
    // NO combinar response + json ya que puede causar conflictos
    // Esto asegura que la respuesta se envíe correctamente con status 200
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(filtrado)
    });
  });

  await frutasPage.abrir();

  // NOTA: Strawberry ha sido removida de la respuesta modificada
  await expect(frutasPage.fruta('Strawberry')).toHaveCount(0);

  // CORRECCIÓN: Limpiar las rutas al final del test para evitar errores
  // Esto previene el error "route.fetch: Test ended"
  await page.unrouteAll({ behavior: 'ignoreErrors' });
});