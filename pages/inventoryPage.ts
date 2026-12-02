import { Page, Locator, expect } from "@playwright/test";
import { Product } from "../test-data/checkout";

export class InventoryPage{
    readonly page: Page;
    readonly title: Locator;
    readonly InventoryItems: Locator;
    readonly menuButton: Locator;
    readonly logoutButton: Locator;
    readonly cartLink: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page){
        this.page = page;
        this.title = page.getByTestId('title');
        this.InventoryItems = page.getByTestId('inventory-item');
        this.menuButton = page.getByRole('button', {name: 'Open Menu'});
        this.logoutButton = page.getByTestId('logout-sidebar-link');
        this.cartLink = page.getByTestId('shopping-cart-link');
        this.cartBadge = page.getByTestId('shopping-cart-badge');
    }

    addToCartButton(product: Product): Locator {
        return this.page.getByTestId(`add-to-cart-${product.id}`);
    }

    removeButton(product: Product): Locator{
        return this.page.getByTestId(`remove-${product.id}`);
    }

    async goto(){
        await this.page.goto('/inventory.html');
    }

    async addToCart(...products: Product[]){
        for (const product of products){
            await this.addToCartButton(product).click();
        }
    }

    async removeFromCart(...products: Product[]){
        for (const product of products){
            await this.removeButton(product).click();
        }
    }

    async openCart(){
        await this.cartLink.click();
    }

    async logout(){
        await this.menuButton.click();
        await this.logoutButton.click();
    }

    async expectLoaded(){
        await expect(this.page).toHaveURL(/inventory\.html/);
        await expect(this.title).toHaveText('Products');
    }

    async expectCartCount(count: number){
        if (count === 0){
            await expect(this.cartBadge).toBeHidden();
        } else{
            await expect(this.cartBadge).toHaveText(String(count));
        }
    }
}
