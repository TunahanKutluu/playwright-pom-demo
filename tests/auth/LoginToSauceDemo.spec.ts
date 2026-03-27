import { test, expect } from '@playwright/test';
import { LoginPage } from '../../Pages/LoginPage';

test("User should login successfully", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login("standard_user", "secret_sauce");


    await expect(page).toHaveURL(/inventory/);



});