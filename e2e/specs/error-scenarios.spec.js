import { test } from '@playwright/test';
import { LocalsPage } from '../pages/locals.page';
import { logins } from '../data/logins';
import { expectSignInToFail, expectSignupWithExistingEmail, expectSubmitBlockedByRequiredFields, expectInvalidZipRejected } from '../helpers/shared';

// NOTE: This spec is intentionally focused on negative/error flows.

test.describe('Workflow Error Scenarios', () => {
    test('TC # 1: Authenticating sign in flow - Amenities wrong password', async ({ page }) => {
        const locals = new LocalsPage(page);

        await locals.goto();

        // Use a valid amenities user email but an invalid password
        const badCreds = {
            email: logins.amenity1.email,
            password: 'WrongPassword@123',
        };

        await expectSignInToFail(page, badCreds, {
            expectedMessage: 'Sign In Failed',
        });
    });

    test('TC # 2: Sign up with existing email - should fail', async ({ page }) => {
        const locals = new LocalsPage(page);
        await locals.goto();

        await expectSignupWithExistingEmail(page, {
            name: 'Ahsan',
            email: logins.amenity1.email,
            password: logins.amenity1.password,
        }, { businessType: 'amenities' });
    });

    test('TC # 3: Submit form with missing required fields - should be blocked', async ({ page }) => {
        const locals = new LocalsPage(page);
        await locals.goto();

        // Sign in to reach the dashboard
        await locals.login(logins.amenity1);

        // Try to submit without filling anything (required fields should block)
        await expectSubmitBlockedByRequiredFields(page, {
            buttonName: 'Submit for Review',
        });
    });

    test('TC # 4: Type invalid ZIP code (letters) - should be rejected (BUG: saves successfully)', async ({ page }) => {
        // Your recording shows the app *still saves successfully* with letters in ZIP.
        // This test documents the bug and is expected-to-fail until validation is fixed.
        test.fail(true, 'BUG: ZIP accepts letters and Save Progress still succeeds');

        const locals = new LocalsPage(page);
        await locals.goto();

        await locals.login(logins.amenity1);

        await this.page.waitForTimeout(4000);

        const zip = page.getByRole('textbox', { name: 'ZIP Code *' });
        await zip.click();
        await zip.fill('FBHFEUAI');
        await this.page.waitForTimeout(2000);
        // Try saving; per your flow this succeeds, which is the validation bug.
        await page.getByRole('button', { name: 'Save Progress' }).click();
        // Notification name varies by env/versions, so just assert the text.
        await page.getByText('Invalid').first().waitFor({ state: 'visible', timeout: 15_000 });
    });
});

