import { Page, Locator, expect } from "@playwright/test";

export class checkoutCompletePage{
    readonly page: Page;
    readonly title: Locator;
    readonly completeHeader: Locator;
    readonly backHomeButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.title = page.getByTestId('title');
        this.completeHeader = page.getByTestId('complete-header');
        this.backHomeButton = page.getByTestId('back-to-products');
    }

    async backHome(){
        await this.backHomeButton.click();
    }

    async expectLoaded(){
        await expect(this.page).toHaveURL(/checkout-complete\.html/);
        await expect(this.title).toHaveText('Checkout: Complete!');
        await expect(this.completeHeader).toHaveText('Thank you for your order!');
    }
}