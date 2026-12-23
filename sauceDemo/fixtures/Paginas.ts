import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventarioPage } from '../pages/InventoryPage';
import { CarritoPage } from '../pages/CarritoPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { FrutasPage } from '../pages/FrutasPage';

type Paginas = {
  loginPage: LoginPage;
  inventarioPage: InventarioPage;
  carritoPage: CarritoPage;
  checkoutPage: CheckoutPage;
  loginPageConSesion: LoginPage;
  inventarioConSesion: InventarioPage;
  // AGREGADO: Nuevo fixture para tests aislados que no usan storageState
  inventarioConLoginExplicito: InventarioPage;
  carritoConProducto: CarritoPage;
  frutasPage: FrutasPage;

};

export const test = base.extend<Paginas>({
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  inventarioPage: async ({ page }, use) => { await use(new InventarioPage(page)); },
  carritoPage: async ({ page }, use) => { await use(new CarritoPage(page)); },
  checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },
  frutasPage: async ({ page }, use) => {await use(new FrutasPage(page));
},

  loginPageConSesion: async ({ loginPage }, use) => {
    await loginPage.abrir();
    await loginPage.iniciarSesion(process.env.USUARIO!, process.env.CLAVE!);
    await use(loginPage);
  },

  // ============================================================================
  // FIXTURE: inventarioConSesion (ORIGINAL - SIN CAMBIOS)
  // ============================================================================
  // CÓMO FUNCIONA: Depende de storageState (cookies guardadas del setup)
  // CUÁNDO FUNCIONA: Cuando setup corre primero (normal flow)
  // RAZÓN: El setup.ts crea session/.auth/usuario.json con cookies
  // ============================================================================
  inventarioConSesion: async ({ inventarioPage }, use) => {
    // VERSIÓN ORIGINAL - Mantener como estaba para no romper otros tests
    // Este fixture ASUME que el browser ya tiene storageState (cookies)
    // Cuando tests corren normalmente: setup → browser carga cookies → test usa inventarioConSesion
    await inventarioPage.abrir();
    await use(inventarioPage);
    await inventarioPage.menu.reiniciarEstado();
  },
  // ============================================================================

  // ============================================================================
  // FIXTURE NUEVA: inventarioConLoginExplicito
  // ============================================================================
  // ACCIÓN: Nueva fixture para tests aislados que no tienen storageState
  // RAZÓN: Algunos tests (como debug.spec.ts) necesitan login explícito
  // CUÁNDO USAR: Cuando corres un test SIN ejecutar setup primero
  // ============================================================================
  inventarioConLoginExplicito: async ({ loginPageConSesion, inventarioPage }, use) => {
    // ACCIÓN 1: Usar loginPageConSesion para garantizar login explícito
    // EFECTO: Funciona incluso sin storageState
    // VENTAJA: Tests aislados funcionan sin correr setup

    // ACCIÓN 2: Abrir página de inventario
    // EFECTO: Asegura que estamos en /inventory.html
    await inventarioPage.abrir();

    // ACCIÓN 3: Ejecutar el test
    // EFECTO: Test tiene acceso a inventarioPage con usuario logueado
    await use(inventarioPage);

    // ACCIÓN 4: Limpiar carrito después
    // EFECTO: Reinicia estado para próximo test
    await inventarioPage.menu.reiniciarEstado();
  },
  // ============================================================================

  carritoConProducto: async ({ inventarioConSesion, carritoPage }, use) => {
    await inventarioConSesion.agregarProducto('Sauce Labs Backpack');
    await carritoPage.abrir();
    await use(carritoPage);
  },

});

export { expect } from '@playwright/test';
