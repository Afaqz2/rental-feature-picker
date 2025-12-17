import { test } from '@playwright/test';
import { LocalsPage } from '../pages/locals.page';
import { logins } from '../data/logins';

test.describe('Task2: Workflow1', () => {
    test('Simple signup (Amenities)', async ({ page }) => {
        const localsPage = new LocalsPage(page);

        await localsPage.goto();

        const uniqueEmail = `ahsan_qa+task2_${Date.now()}@outlook.com`;
        await localsPage.signup(
            {
                name: 'Task2 User',
                email: uniqueEmail,
                password: logins.amenity1.password,
            },
            'amenities'
        );

        await localsPage.verifySuccessMessage();
    });
});
