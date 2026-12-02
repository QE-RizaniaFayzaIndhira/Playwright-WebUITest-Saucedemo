import { Page, Locator, expect } from "@playwright/test";

export class checkoutInfoPage{
    readonly page: Page;
    readonly title: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly cancelButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page){
        this.page = page;
        this.title = page.getByTestId('title');
        this.firstNameInput = page.getByTestId('firstName');
        this.lastNameInput = page.getByTestId('lastName');
        this.postalCodeInput = page.getByTestId('postalCode');
        this.continueButton = page.getByTestId('continue');
        this.cancelButton = page.getByTestId('cancel');
        this.errorMessage = page.getByTestId('error');
    }

    async fillInfo(info: {firstName: string; lastName: string; postalCode: string}){
        await this.firstNameInput.fill(info.firstName);
        await this.lastNameInput.fill(info.lastName);
        await this.postalCodeInput.fill(info.postalCode);
    }

    async continue(){
        await this.continueButton.click();
    }

    async cancel(){
        await this.cancelButton.click();
    }

    async expectLoaded(){
        await expect(this.page).toHaveURL(/checkout-step-one\.html/);
        await expect(this.title).toHaveText('Checkout: Your Information');
    }

    async expectError(message: string){
        await expect(this.errorMessage).toHaveText(message);
    }
}