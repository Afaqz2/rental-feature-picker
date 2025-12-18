import { expect, test } from '@playwright/test';
import { ServiceProviderPage } from '../pages/serviceProvider.page';
import { logins } from '../data/logins';
import { LocalsPage } from '../pages/locals.page';
import { profiles } from '../data/profiles';
import { manageHoursOfOperation, manageDiscounts } from '../helpers/shared';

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


test.describe('Workflow 2: Dashboard Data Entry', () => {
    test('Filling Data - (Cleaning)', async ({ page }) => {
        const spPage = new ServiceProviderPage(page);
        const localsPage = new LocalsPage(page);
        
        await spPage.goto();
        await spPage.signup(logins.approvalCreds1, 'Cleaning');
        await spPage.signUpVerification()

        await spPage.clearDraftIfExists();
        await spPage.fillSPbusinessDetails(profiles.approvalAddress1);
        await spPage.fillSPContactInformation(profiles.approvalAddress1);

        await manageHoursOfOperation(page, ['monday', 'tuesday', 'friday']);
        await manageDiscounts(page, [
            { type: 'seniors', discountType: 1, amount: '10' },      // 10% for seniors
            { type: 'veterans', discountType: 1, amount: '20' },     // 20% for veterans
            { type: 'military', discountType: 2, amount: '20' },     // $20 for active military
            { type: 'teachers', discountType: 1, amount: '15' }      // 15% for teachers
        ]);
    });
});

