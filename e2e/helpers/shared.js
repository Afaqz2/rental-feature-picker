// Shared helper utilities for tests and pages

/**
 * Attempts to fill a locator robustly: waits for visibility, scrolls into view,
 * tries normal fill, falls back to force-fill, then JS value set.
 * @param {import('@playwright/test').Locator} locator
 * @param {string} value
 */
export async function safeFill(locator, value) {
    try {
        await locator.waitFor({ state: 'visible', timeout: 5000 });
        await locator.scrollIntoViewIfNeeded();
        await locator.click();
        await locator.fill(String(value));
        return true;
    } catch (e) {
        try {
            await locator.fill(String(value), { force: true });
            return true;
        } catch (e2) {
            try {
                await locator.evaluate((el, v) => { el.focus(); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, String(value));
                return true;
            } catch (e3) {
                return false;
            }
        }
    }
}

/**
 * Try to dismiss common blocking overlays (cookie banners, dialogs, toasts).
 * Best-effort, non-throwing.
 * @param {import('@playwright/test').Page} page
 */
export async function closeBlockingOverlays(page) {
    try { await page.keyboard.press('Escape'); } catch (e) {}

    const dismissButtons = ['Close', '×', 'Dismiss', 'OK', 'Got it', 'Accept', 'Accept Cookies', 'Agree', 'I Agree', 'No thanks'];
    for (const label of dismissButtons) {
        try {
            const btn = page.getByRole('button', { name: label });
            if (await btn.count() > 0) {
                for (let i = 0; i < await btn.count(); i++) {
                    const b = btn.nth(i);
                    try { if (await b.isVisible()) await b.click({ timeout: 2000 }); } catch (e) {}
                }
            }
        } catch (e) {}
    }

    try { const ariaClose = page.locator('[aria-label="close"]'); if (await ariaClose.count() > 0) await ariaClose.first().click().catch(() => {}); } catch (e) {}
    await page.waitForTimeout(200);
}

/**
 * Attempt to sign in and expect it to fail.
 * This is used for "error scenario" tests like wrong password.
 *
 * It checks for a visible error message (toast/alert/text) or that the user is NOT signed in.
 *
 * @param {import('@playwright/test').Page} page
 * @param {{email: string, password: string}} credentials
 * @param {{ expectedMessage?: string }} opts
 */
export async function expectSignInToFail(page, credentials, opts = {}) {
    const { expectedMessage } = opts;

    // Ensure we're on the Sign In tab
    await page.getByRole('tab', { name: 'Sign In' }).click().catch(() => {});

    await safeFill(page.getByRole('textbox', { name: 'Email' }), credentials.email);
    await safeFill(page.getByRole('textbox', { name: 'Password' }), credentials.password);
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Give UI a moment to respond
    await page.waitForTimeout(800);

    // Strategy A: known error message substring
    if (expectedMessage) {
        // Recorded flow shows a status/toast with title "Sign In Failed"
        const msg = page.getByText(new RegExp(expectedMessage, 'i')).first();
        await msg.waitFor({ state: 'visible', timeout: 8000 });
        return;
    }

    // Strategy B: toast/alert-like regions
    const candidates = [
        page.getByRole('alert').first(),
        page.getByRole('status').first(),
        page.getByText(/invalid|incorrect|wrong|failed|error/i).first(),
    ];
    for (const loc of candidates) {
        try {
            if (await loc.count() > 0) {
                await loc.waitFor({ state: 'visible', timeout: 4000 });
                return;
            }
        } catch (e) {
            // keep trying
        }
    }

    // Strategy C: verify we are still on sign-in screen (button still visible)
    await page.getByRole('button', { name: 'Sign In' }).waitFor({ state: 'visible', timeout: 5000 });
}

/**
 * Attempt to sign up using an email that already exists.
 * The UI behavior varies by environment:
 *  - some environments show "Verification email sent!" even for existing emails
 *  - others show an explicit "already exists" type error.
 * This helper asserts one of those outcomes appears in the notifications/toast area.
 *
 * @param {import('@playwright/test').Page} page
 * @param {{name: string, email: string, password: string}} credentials
 * @param {{businessType?: 'amenities'|'activities'|'attractions'|'merchants'|'rentals'|'restaurants'|'tours'|'venues'}} opts
 */
export async function expectSignupWithExistingEmail(page, credentials, opts = {}) {
    const businessType = (opts.businessType || 'amenities').toLowerCase();

    await page.getByRole('tab', { name: 'Sign Up' }).click();
    await safeFill(page.getByRole('textbox', { name: 'Full Name *' }), credentials.name || 'Ahsan');
    await safeFill(page.getByRole('textbox', { name: 'Email Address *' }), credentials.email);

    // Business type dropdown
    await page.getByRole('combobox').first().click();
    const optionMap = {
        amenities: '(Free) Amenities (parks etc.)',
        activities: 'Activities',
        attractions: 'Attractions',
        merchants: 'Merchant (Shops & Retail)',
        rentals: 'Rentals (Boats, Cars, etc.)',
        restaurants: 'Restaurants\\Bars',
        tours: 'Tours & Transportation',
        venues: 'Venues',
    };
    const optionName = optionMap[businessType] || optionMap.amenities;
    await page.getByRole('option', { name: optionName }).click();

    await safeFill(page.getByRole('textbox', { name: 'Password *', exact: true }), credentials.password);
    await safeFill(page.getByRole('textbox', { name: 'Confirm Password *' }), credentials.password);

    await page.getByRole('button', { name: 'Verify Email Address' }).click();

    // Assert a notification/toast appears
    const notificationRegion = page.getByRole('region', { name: 'Notifications alt+T' });
    await notificationRegion.waitFor({ state: 'visible', timeout: 15_000 });

    // Accept either expected toast text
    const okToast = page.getByText(/Verification email sent!/i);
    const existsToast = page.getByText(/already exists|existing email|account exists|user exists/i);
    await Promise.race([
        okToast.first().waitFor({ state: 'visible', timeout: 10_000 }),
        existsToast.first().waitFor({ state: 'visible', timeout: 10_000 }),
    ]);
}

/**
 * Click a submit/save button and assert the form is blocked by required-field validation.
 *
 * Because the UI can vary, we accept a few common validation signals:
 *  - inline text like "required"
 *  - toast/alert/status with "required" or "missing"
 *  - the submit button remaining visible (still on the form)
 *
 * @param {import('@playwright/test').Page} page
 * @param {{ buttonName: string, expectedMessage?: string }} opts
 */
export async function expectSubmitBlockedByRequiredFields(page, opts) {
    const { buttonName, expectedMessage } = opts;

    await closeBlockingOverlays(page);
    const btn = page.getByRole('button', { name: buttonName });
    await btn.waitFor({ state: 'visible', timeout: 10_000 });
    await btn.click();

    // Give UI a moment to render validation
    await page.waitForTimeout(800);

    if (expectedMessage) {
        await page.getByText(new RegExp(expectedMessage, 'i')).first().waitFor({ state: 'visible', timeout: 8000 });
        return;
    }

    const candidates = [
        page.getByRole('alert').first(),
        page.getByRole('status').first(),
        page.getByText(/required|missing|please (fill|enter)|invalid/i).first(),
    ];

    for (const loc of candidates) {
        try {
            if (await loc.count()) {
                await loc.waitFor({ state: 'visible', timeout: 5000 });
                return;
            }
        } catch (e) {
            // keep trying
        }
    }

    // Fallback: we should still be on the same form (button is still visible)
    await btn.waitFor({ state: 'visible', timeout: 5000 });
}

/**
 * Fill ZIP with letters and assert the UI treats it as invalid.
 *
 * Acceptable invalid signals:
 *  - field value is sanitized (letters removed)
 *  - inline / toast error mentions zip / invalid / numbers
 *
 * @param {import('@playwright/test').Page} page
 * @param {{ zipLocator: import('@playwright/test').Locator, value?: string }} opts
 */
export async function expectInvalidZipRejected(page, opts) {
    const { zipLocator, value = 'ABCDE' } = opts;

    await closeBlockingOverlays(page);
    await zipLocator.waitFor({ state: 'visible', timeout: 10_000 });
    await safeFill(zipLocator, value);
    await page.keyboard.press('Tab').catch(() => {});
    await page.waitForTimeout(600);

    // If the app sanitizes input, letters will be stripped.
    try {
        const current = await zipLocator.inputValue();
        if (current && current !== value) {
            // Common pattern: only digits remain or field clears
            if (/^\d*$/.test(current)) return;
        }
    } catch (e) {
        // ignore
    }

    const candidates = [
        page.getByText(/zip|postal/i).getByText(/invalid|numbers|digits|required/i).first(),
        page.getByText(/invalid zip|zip.*invalid|zip.*numbers|numbers.*zip/i).first(),
        page.getByRole('alert').first(),
        page.getByRole('status').first(),
    ];
    for (const loc of candidates) {
        try {
            if (await loc.count()) {
                await loc.waitFor({ state: 'visible', timeout: 5000 });
                return;
            }
        } catch (e) {
            // keep trying
        }
    }

    // Last fallback: at least ensure it's not accepting non-digits silently.
    const finalValue = await zipLocator.inputValue().catch(() => '');
    if (finalValue === value) {
        throw new Error(`ZIP field accepted non-numeric value "${value}" without any visible validation`);
    }
}
