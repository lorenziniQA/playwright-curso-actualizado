import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  //Elementos de la página
  readonly usuario: Locator;
  readonly clave: Locator;
  readonly botonLogin: Locator;
  readonly mensajeError: Locator;

  // Constructor
  constructor(page: Page) {
    super(page, '/');
    this.usuario = page.getByPlaceholder('Username');
    this.clave = page.getByPlaceholder('Password');
    this.botonLogin = page.getByRole('button', { name: 'Login' });
    this.mensajeError = page.locator('[data-test="error"]');
  }
 
  // Método para iniciar sesión
  async iniciarSesion(usuario: string, clave: string) {
    await this.usuario.fill(usuario);
    await this.clave.fill(clave);
    await this.botonLogin.click();
  }
}
