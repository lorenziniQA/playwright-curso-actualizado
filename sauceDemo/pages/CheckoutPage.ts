import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {

  //Elementos de la página
  readonly nombre: Locator;
  readonly apellido: Locator;
  readonly postal: Locator;
  readonly botonContinuar: Locator;
  readonly botonFinalizar: Locator;
  readonly total: Locator;
  readonly mensajeFinal: Locator;
  readonly mensajeError: Locator;

  // Constructor
  constructor(page: Page) {
    super(page, '/checkout-step-one.html');
    this.nombre = page.getByPlaceholder('First Name');
    this.apellido = page.getByPlaceholder('Last Name');
    this.postal = page.getByPlaceholder('Zip/Postal Code');
    this.botonContinuar = page.getByRole('button', { name: 'Continue' });
    this.botonFinalizar = page.getByRole('button', { name: 'Finish' });
    this.total = page.locator('.summary_total_label');
    this.mensajeFinal = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.mensajeError = page.locator('[data-test="error"]');
  }

  // Métodos de la página
  async completarDatos(nombre: string, apellido: string, postal: string) {
    await this.nombre.fill(nombre);
    await this.apellido.fill(apellido);
    await this.postal.fill(postal);
    await this.botonContinuar.click();
  }

  async finalizarCompra() {
    await this.botonFinalizar.click();
  }
}
