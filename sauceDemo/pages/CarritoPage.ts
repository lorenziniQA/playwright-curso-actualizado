import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CarritoPage extends BasePage {

  //Elementos de la página
  readonly items: Locator;
  readonly botonCheckout: Locator;
  readonly botonSeguirComprando: Locator;

  // Constructor
  constructor(page: Page) {
    super(page, '/cart.html');
    this.items = page.locator('.cart_item');
    this.botonCheckout = page.getByRole('button', { name: 'Checkout' });
    this.botonSeguirComprando = page.getByRole('button', { name: 'Continue Shopping' });
  }

  // Métodos de la página
  async irAlCheckout() {
    await this.botonCheckout.click();
  }

  async seguirComprando() {
    await this.botonSeguirComprando.click();
  }
}
