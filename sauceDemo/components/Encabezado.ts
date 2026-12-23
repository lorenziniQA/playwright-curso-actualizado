  import { type Page, type Locator } from '@playwright/test';
 
export class Encabezado {

  //Elementos de la página
  readonly titulo: Locator;
  readonly carrito: Locator;
  readonly contadorCarrito: Locator;
 
  // Constructor
  constructor(readonly page: Page) {
    this.titulo = page.locator('.title');
    this.carrito = page.locator('.shopping_cart_link');
    this.contadorCarrito = page.locator('.shopping_cart_badge');
  }
 
  // Método para ir al carrito
  async irAlCarrito() {
    await this.carrito.click();
  }
}
