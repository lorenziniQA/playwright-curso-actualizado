import { type Page, type Locator, type Response } from '@playwright/test';

export class BasePage {

    constructor(readonly page: Page, readonly ruta: string = '/') { 

    }

    // Sesión 2 · abrir la página con baseURL
    async abrir() {
        await this.page.goto(this.ruta);
    }

    // Sesión 4 · preparar la espera ANTES de la acción
    async esperarRespuesta(endpoint: string, accion: () => Promise<unknown>): Promise<Response> {
        const promesaRespuesta = this.page.waitForResponse(endpoint);
        await accion();
        return await promesaRespuesta;
    }
    // Sesión 3 · aceptar el próximo alert y devolver su mensaje
    async aceptarDialogo(accion: () => Promise<unknown>): Promise<string> {
        let mensaje = '';
        this.page.once('dialog', async (dialogo) => {
            mensaje = dialogo.message();
            await dialogo.accept();
        });
        await accion();
        return mensaje;
    }

    // Sesión 4 · drag & drop con el mouse, para cuando dragTo no alcanza
    async arrastrarConMouse(origen: Locator, destino: Locator) {
        await origen.hover();
        await this.page.mouse.down();
        await destino.hover();
        await this.page.mouse.up();
    }

}
