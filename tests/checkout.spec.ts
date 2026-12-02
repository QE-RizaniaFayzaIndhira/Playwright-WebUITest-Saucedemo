import { test } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';
import { checkoutInfoPage } from '../pages/checkoutInfoPage';
import { checkoutOverviewPage } from '../pages/checkoutOverview';
import { USERS, PASSWORD } from '../test-data/users';
import { PRODUCTS, CUSTOMER, CHECKOUT_ERRORS } from '../test-data/checkout';
import { checkoutCompletePage } from '../pages/checkoutCompletePage';

const { backpack, bikeLight } = PRODUCTS;

test.describe('Checkout', () => {
    let inventoryPage: InventoryPage;
    let cartPage: CartPage;
    let infoPage: checkoutInfoPage;
    let overviewPage: checkoutOverviewPage;
    let completePage: checkoutCompletePage;

    test.beforeEach(async ({page}) => {
        const loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        infoPage = new checkoutInfoPage(page);
        overviewPage = new checkoutOverviewPage(page);
        completePage = new checkoutCompletePage(page);

        await loginPage.goto();
        await loginPage.login(USERS.standard, PASSWORD);
        await inventoryPage.expectLoaded();
    })

    test.describe('Checkout Products', () => {
        test('TC-CHECKOUT-1 - Checkout 1 product until finish', async () => {
            await inventoryPage.addToCart(backpack);
            await inventoryPage.openCart();
            await cartPage.expectLoaded();
            await cartPage.checkout();

            await infoPage.expectLoaded();
            await infoPage.fillInfo(CUSTOMER);
            await infoPage.continue();

            await overviewPage.expectLoaded();
            await overviewPage.expectItems(backpack);
            await overviewPage.expecTotals(backpack);

            await overviewPage.finish();

            await completePage.expectLoaded();
        });

        test('TC-CHECKOUT-2 - Checkout 2 product with correct expect totals', async () => {
            await inventoryPage.addToCart(backpack, bikeLight);
            await inventoryPage.openCart();

            await cartPage.checkout();

            await infoPage.expectLoaded();
            await infoPage.fillInfo(CUSTOMER);
            await infoPage.continue();

            await overviewPage.expectItems(backpack, bikeLight);
            await overviewPage.expecTotals(backpack, bikeLight);

            await overviewPage.finish();

            await completePage.expectLoaded();
        });

        test('TC-CHECKOUT-3 - Back to products after finish checkout', async () => {
            await inventoryPage.addToCart(backpack);
            await inventoryPage.openCart();
            await cartPage.checkout();
            await infoPage.fillInfo(CUSTOMER);
            await infoPage.continue();

            await overviewPage.finish();

            await completePage.backHome();

            await inventoryPage.expectLoaded();
            await inventoryPage.expectCartCount(0);
        });
    });

    test.describe('Checkout: Your Information (Validation)', () => {
        test.beforeEach(async () => {
            await inventoryPage.addToCart(backpack);
            await inventoryPage.openCart();
            await cartPage.checkout();
            await infoPage.expectLoaded();
        });

        test('TC-CHECKOUT-4 - Empty firstname', async () => {
            await infoPage.fillInfo({ ...CUSTOMER, firstName: ''});
            await infoPage.continue();

            await infoPage.expectError(CHECKOUT_ERRORS.firstNameRequired);
        });

        test('TC-CHECKOUT-5 - Empty lastname', async () => {
            await infoPage.fillInfo({ ...CUSTOMER, lastName: ''});
            await infoPage.continue();

            await infoPage.expectError(CHECKOUT_ERRORS.lastNameRequired);
        });

        test('TC-CHECKOUT-6 - Empty postal code', async () => {
            await infoPage.fillInfo({ ...CUSTOMER, postalCode: ''});
            await infoPage.continue();

            await infoPage.expectError(CHECKOUT_ERRORS.postalCodeRequired);
        });

        test('TC-CHECKOUT-7 - Cancel and back to cart', async () => {
            await infoPage.cancel();

            await cartPage.expectLoaded();
            await cartPage.expectItem(backpack);
        });
    });

    test.describe('Checkout: Overview', () => {
        test('TC-CHECKOUT-8 - Back to products, cart filled', async () => {
            await inventoryPage.addToCart(backpack);
            await inventoryPage.openCart();
            await cartPage.checkout();
            await infoPage.fillInfo(CUSTOMER);
            await infoPage.continue();
            await overviewPage.expectLoaded();

            await overviewPage.cancel();

            await inventoryPage.expectLoaded();
            await inventoryPage.expectCartCount(1);
        })
    })
})