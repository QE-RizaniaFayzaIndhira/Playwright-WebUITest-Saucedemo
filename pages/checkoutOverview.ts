import { Page, Locator, expect } from "@playwright/test";
import { Product, TAX_RATE } from "../test-data/checkout";

export class checkoutOverviewPage{
    readonly page: Page;
    readonly title: Locator;
    readonly itemNames: Locator;
    readonly subTotalLabel: Locator;
    readonly taxLabel: Locator;
    readonly totalLabel: Locator;
    readonly finishButton: Locator;
    readonly cancelButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.title = page.getByTestId('title');
        this.itemNames = page.getByTestId('inventory-item-name');
        this.subTotalLabel = page.getByTestId('subtotal-label');
        this.taxLabel = page.getByTestId('tax-label');
        this.totalLabel = page.getByTestId('total-label');
        this.finishButton = page.getByTestId('finish');
        this.cancelButton = page.getByTestId('cancel');
    }

    async finish(){
        await this.finishButton.click();
    }

    async cancel(){
        await this.cancelButton.click();
    }

    async expectLoaded(){
        await expect(this.page).toHaveURL(/checkout-step-two\.html/);
        await expect(this.title).toHaveText('Checkout: Overview');
    }

    async expectItems(...products: Product[]){
        await expect(this.itemNames).toHaveText(products.map((p) => p.name));
    }

    async expecTotals(...products: Product[]){
        const subtotal = products.reduce((sum, p) => sum + p.price, 0);
        const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
        const total = subtotal + tax;

        await expect(this.subTotalLabel).toHaveText(`Item total: $${subtotal.toFixed(2)}`);
        await expect(this.taxLabel).toHaveText(`Tax: $${tax.toFixed(2)}`);
        await expect(this.totalLabel).toHaveText(`Total: $${total.toFixed(2)}`);
    }
}