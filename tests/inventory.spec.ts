import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { USERS, PASSWORD, ERROR_MESSAGES } from '../test-data/users';

test.describe('Inventory Page', () => {
    test.describe('After Login', () => {
        let loginPage: LoginPage;
        let inventoryPage: InventoryPage;

        test.beforeEach(async({page}) => {
            loginPage = new LoginPage(page);
            inventoryPage = new InventoryPage(page);

            await loginPage.goto();
            await loginPage.login(USERS.standard, PASSWORD);
            await inventoryPage.expectLoaded();
        });

        test('TC-INV-1 - Show 6 Products', async () => {
        await expect(inventoryPage.InventoryItems).toHaveCount(6);
        });

        test('TC-INV-2 - Logout', async () => {
        await inventoryPage.logout();

        await loginPage.expectOnLoginPage();
        });
    });

        test.describe('Without Login', () => {
            test('TC-INV-3 - Access Denied and Redirected to Login Page',
                async ({page}) => {
                    const inventoryPage = new InventoryPage(page);
                    const loginPage = new LoginPage(page);

                    await inventoryPage.goto();
                    await loginPage.expectError(ERROR_MESSAGES.notLoggedIn);
                });
            });
        });