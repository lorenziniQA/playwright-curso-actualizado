import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';
 
export class FrutasPage extends BasePage {
 
  // Constructor: es otra aplicación, por eso la URL es completa
  constructor(page: Page) {
    super(page, 'https://demo.playwright.dev/api-mocking');
  }
 
  // Devuelve el texto de una fruta de la lista
  fruta(nombre: string): Locator {
    return this.page.getByText(nombre, { exact: true });
  }
}
