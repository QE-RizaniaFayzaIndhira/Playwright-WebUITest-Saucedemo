import { Page, Locator, expect } from "@playwright/test";
import { Product } from "../test-data/checkout";

export class CartPage{
    readonly page: Page;
    readonly title: Locator;
    readonly cartItems: Locator;
    readonly itemNames: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.title = page.getByTestId('title');
        this.cartItems = page.getByTestId('inventory-item');
        this.itemNames = page.getByTestId('inventory-item-name');
        this.checkoutButton = page.getByTestId('checkout');
        this.continueShoppingButton = page.getByTestId('continue-shopping');
    }

    removeButton(product: Product): Locator{
        return this.page.getByTestId(`remove-${product.id}`);
    }

    async removeItem(product: Product){
        await this.removeButton(product).click();
    }

    async checkout(){
        await this.checkoutButton.click();
    }

    async continueShopping(){
        await this.continueShoppingButton.click();
    }

    async expectLoaded(){
        await expect(this.page).toHaveURL(/cart\.html/);
        await expect(this.title).toHaveText('Your Cart');
    }

    async expectItem(...products: Product[]){
        await expect(this.cartItems).toHaveCount(products.length);
        await expect(this.itemNames).toHaveText(products.map((p) => p.name));
    }
}