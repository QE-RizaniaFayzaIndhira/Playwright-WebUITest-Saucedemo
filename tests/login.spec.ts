import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { USERS, PASSWORD, ERROR_MESSAGES } from '../test-data/users';
import { InventoryPage } from '../pages/inventoryPage';

test.describe('Login Page', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({page}) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    test.describe('Positive Case', () => {
        test('TC-LOGIN-1 - Login With Valid Username & Password', async ({page}) => {
            await loginPage.login(USERS.standard, PASSWORD);

            await new InventoryPage(page).expectLoaded();
        })
    })

    test.describe('Negative Test', () => {
        test('TC-LOGIN-2 - Login With Invalid Password', async ({page}) => {
            await loginPage.login(USERS.standard, 'invalid_password');

            await loginPage.expectError(ERROR_MESSAGES.wrongCredentials);
            await expect(page).not.toHaveURL(/inventory\.html/);
            
        });

        test('TC-LOGIN-3 - Login With locked_out_user', async ({page}) => {
            await loginPage.login(USERS.lockedOut, PASSWORD);

            await loginPage.expectError(ERROR_MESSAGES.lockedOut);
            
        });

        test('TC-LOGIN-4 - Login With Empty Username', async ({page}) => {
            await loginPage.login('', PASSWORD);

            await loginPage.expectError(ERROR_MESSAGES.usernameRequired);
            
        });

        test('TC-LOGIN-5 - Login With Empty Password', async ({page}) => {
            await loginPage.login(USERS.standard, '');

            await loginPage.expectError(ERROR_MESSAGES.passwordRequired);
            
        });
    });

    test.describe('UI', () => {
        test('TC-LOGIN-6 - Error Message Can Be Closed', async () => {
            await loginPage.login('', '');
            await expect(loginPage.errorMessage).toBeVisible();

            await loginPage.closeError();

            await expect(loginPage.errorMessage).toBeHidden();
        });
    });
});