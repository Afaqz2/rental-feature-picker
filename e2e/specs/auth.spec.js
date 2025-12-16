import { test, expect } from '@playwright/test';
import { LocalsPage } from '../pages/locals.page';
import { logins } from '../data/logins';

// Consolidated auth tests: sign up and sign in
// Signup includes verify-email modal + terms scroll and often needs more than 12s.
test.setTimeout(60000);

test.describe('Auth: sign up and sign in', () => {
    test('Sign up new local business account and sign in', async ({ page }) => {
        const locals = new LocalsPage(page);

        // Sign up
        await locals.goto();
        await locals.signup(logins.amenity1, 'amenities');

    // To validate auth flows we attempt to sign in explicitly after signup.
    await page.waitForTimeout(1000);
    // Attempt to sign in using same credentials (ensures login works and account exists)
    await locals.login(logins.amenity1);
    const signedInAfter = await locals.VerifyIfUserIsSignedIn();
    expect(signedInAfter).toBeTruthy();
    // Clean up: sign out
    await locals.signOut();
    });
});
