import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
 
const archivoSesion = 'session/.auth/usuario.json';   // ya está en el .gitignore
 
setup('iniciar sesión una sola vez', async ({ page }) => {
  const login = new LoginPage(page);
  await login.abrir();
  await login.iniciarSesion(process.env.USUARIO!, process.env.CLAVE!);
  await expect(page).toHaveURL(/inventory/);
 
  await page.context().storageState({ path: archivoSesion });   // guarda cookies
});
