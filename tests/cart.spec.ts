import {test} from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';
import { USERS, PASSWORD } from '../test-data/users';
import { PRODUCTS } from '../test-data/checkout';

const {backpack, bikeLight, boltTShirt} = PRODUCTS

test.describe('Cart', () => {
    let inventoryPage: InventoryPage;
    let cartPage: CartPage;

    test.beforeEach(async ({page}) => {
        const loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);

        await loginPage.goto();
        await loginPage.login(USERS.standard, PASSWORD);
        await inventoryPage.expectLoaded();
    });

    test.describe('Add to Cart (Inventory Page)', () => {
        test('TC-CART-1 - Add 1 product', async () => {
            await inventoryPage.addToCart(backpack);

            await inventoryPage.expectCartCount(1);
            await test.expect(inventoryPage.removeButton(backpack)).toBeVisible();
        });

        test('TC-CART-2 - Add 3 product', async () => {
            await inventoryPage.addToCart(backpack, boltTShirt, bikeLight);

            await inventoryPage.expectCartCount(3);
        });

        test('TC-CART-3 - Remove 1 product', async () => {
            await inventoryPage.addToCart(backpack);
            await inventoryPage.removeFromCart(backpack);

            await inventoryPage.expectCartCount(0);
            await test.expect(inventoryPage.addToCartButton(backpack)).toBeVisible();
        });
    });

    test.describe('Cart Page', () => {
        test('TC-CART-4 - Show added to cart product', async () => {
            await inventoryPage.addToCart(backpack);
            await inventoryPage.openCart();

            await cartPage.expectLoaded();
            await cartPage.expectItem(backpack);
        });

        test('TC-CART-5 - Remove product from cart', async () => {
            await inventoryPage.addToCart(backpack, bikeLight);
            await inventoryPage.openCart();

            await cartPage.removeItem(backpack);

            await cartPage.expectItem(bikeLight);
            await inventoryPage.expectCartCount(1);
        });

        test('TC-CART-6 - Continue shopping (back to inventory pahe)', async () => {
            await inventoryPage.addToCart(backpack);
            await inventoryPage.openCart();

            await cartPage.continueShopping();

            await inventoryPage.expectLoaded();
            await inventoryPage.expectCartCount(1);
        });
    });
})