import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { Encabezado } from '../components/Encabezado';
import { MenuLateral } from '../components/MenuLateral';

export class InventarioPage extends BasePage {

    //Elementos de la página
    readonly encabezado: Encabezado;
    readonly menu: MenuLateral;
    readonly productos: Locator;
    readonly orden: Locator;
    readonly precios: Locator;
    readonly nombres: Locator;

    // Constructor
    constructor(page: Page) {
        super(page, '/inventory.html');
        this.encabezado = new Encabezado(page);
        this.menu = new MenuLateral(page);
        this.productos = page.locator('.inventory_item');
        this.orden = page.locator('[data-test="product-sort-container"]');
        this.precios = page.locator('.inventory_item_price');
        this.nombres = page.locator('.inventory_item_name');
    }

    // Métodos de la página
    async agregarProducto(nombre: string) {
        await this.productos.filter({ hasText: nombre })
            .getByRole('button', { name: 'Add to cart' }).click();
    }

    async quitarProducto(nombre: string) {
        await this.productos.filter({ hasText: nombre })
            .getByRole('button', { name: 'Remove' }).click();
    }

    async ordenarPor(opcion: string) {
        await this.orden.selectOption(opcion);
    }
}
