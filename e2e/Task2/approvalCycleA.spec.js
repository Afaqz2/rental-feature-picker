import { expect, test } from '@playwright/test';
import { ServiceProviderPage } from '../pages/serviceProvider.page';
import { logins } from '../data/logins';

test.describe('Workflow1 : Sign up', () => {
    test('Simple signup (Service Provider - Cleaning)', async ({ page }) => {
        const spPage = new ServiceProviderPage(page);

        await spPage.goto();
        await spPage.signup(logins.approvalCreds1, 'Cleaning');
        await spPage.signUpVerification()
        
        // Verify signup success
        await spPage.verifySuccessMessage();

        // Verify redirection to dashboard
        await expect(page).toHaveURL(/.*LocalServices_DashboardNew/);
        
        // Verify dashboard heading
        await spPage.verifyServiceProviderProfile('Welcome Test User');
        
        // Take screenshot after successful signup
        await spPage.takeScreenshot('SP_A_01_signup_success.png');
    });
});
