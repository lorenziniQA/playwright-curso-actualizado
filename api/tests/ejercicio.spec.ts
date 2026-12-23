import { test, expect } from '../fixtures/api.fixture';
import Ajv from 'ajv';
import recetas from '../data/recetas.json';
import { recetaSchema } from '../schemas/receta.schema';

// ============================================================================
// INICIALIZACIÓN
// ============================================================================
// DESCRIPCIÓN: Crear instancia única de AJV para validar todas las recetas
// contra el schema definido
const ajv = new Ajv();
const validateReceta = ajv.compile(recetaSchema);

// ============================================================================
// TEST 1: Recetas (data-driven)
// ============================================================================
// DESCRIPCIÓN: Para cada receta en recetas.json, verificar:
//   - Status code sea el esperado
//   - Si existe: validar nombre y schema
//   - Si no existe: validar mensaje de error
// ============================================================================
test.describe('Recetas (data-driven)', () => {
  for (const caso of recetas) {
    test(`GET /recipes/${caso.id} -> ${caso.expectedStatus}`, async ({ request }) => {
      // ACCIÓN 1: Hacer GET a la receta
      // EFECTO: Obtenemos la respuesta del API
      const response = await request.get(`https://dummyjson.com/recipes/${caso.id}`);

      // VALIDACIÓN 1: Verificar status code
      // EFECTO: Confirma que el API responde con el status esperado
      expect(response.status()).toBe(caso.expectedStatus);

      // ACCIÓN 2: Extraer body JSON
      const body = await response.json();

      // VALIDACIÓN 2: Verificar contenido según si existe o no
      if (caso.exists) {
        // Si la receta EXISTE:
        // - Verificar que el nombre coincida
        expect(body.name).toBe(caso.name);

        // - Validar que cumple con el schema de receta
        const valid = validateReceta(body);
        expect(valid, JSON.stringify(validateReceta.errors)).toBe(true);
      } else {
        // Si la receta NO EXISTE:
        // - Verificar que el mensaje de error es correcto
        expect(body.message).toBe(caso.errorMessage);
      }
    });
  }
});

// ============================================================================
// TEST 2: Publicaciones autenticadas
// ============================================================================
// DESCRIPCIÓN: Verificar que un usuario autenticado puede:
//   - Obtener su información (/auth/me)
//   - Obtener todas sus publicaciones (/posts/user/{id})
//   - Que la cantidad de publicaciones coincida con el total
// ============================================================================
test.describe('Publicaciones autenticadas', () => {
  test('GET /auth/me y /posts/user/{id}', async ({ apiAutenticada }) => {
    // ACCIÓN 1: Obtener información del usuario autenticado
    // EFECTO: Obtenemos el userId del usuario actual
    const meResponse = await apiAutenticada.get('/auth/me');
    expect(meResponse.status()).toBe(200);
    const me = await meResponse.json();
    const userId = me.id;

    // ACCIÓN 2: Obtener publicaciones del usuario
    // EFECTO: Obtenemos la lista de posts del usuario logueado
    const postsResponse = await apiAutenticada.get(`/posts/user/${userId}`);
    expect(postsResponse.status()).toBe(200);
    const data = await postsResponse.json();

    // VALIDACIÓN 1: Verificar que la cantidad de posts coincide con total
    // EFECTO: Confirma que recibimos todos los posts
    expect(data.posts.length).toBe(data.total);

    // VALIDACIÓN 2: Verificar que todos los posts pertenecen al usuario
    // EFECTO: Confirma que el API devuelve solo los posts del usuario
    for (const post of data.posts) {
      expect(post.userId).toBe(userId);
    }
  });
});

