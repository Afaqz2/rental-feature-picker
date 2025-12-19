import { test } from '@playwright/test';
import { ServiceProviderPage } from '../pages/serviceProvider.page';
import { logins } from '../data/logins';

test.describe('Workflow 1: Rejection Cycle B - Signup', () => {
    test('Simple signup (Service Provider - Cleaning)', async ({ page }) => {
        const spPage = new ServiceProviderPage(page);

        await spPage.goto();
        await spPage.signup(logins.rejectionCreds1, 'Cleaning');
        await spPage.signUpVerification()
        await spPage.verifySuccessMessage();
    });
});
