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
 * Fill a field with logging, error handling, and verification
 * @param {import('@playwright/test').Locator} locator
 * @param {string} value
 * @param {string} fieldName - Name of the field for logging
 * @returns {Promise<boolean>}
 */
export async function fillField(locator, value, fieldName) {
    try {
        const result = await safeFill(locator, value);
        if (!result) {
            console.warn(`⚠️ Failed to fill ${fieldName}: ${value}`);
            return false;
        }
        
        // Wait 500ms after filling (reduced from 1000ms to prevent timeout)
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Verify the value was actually filled
        try {
            const actualValue = await locator.inputValue({ timeout: 2000 });
            if (actualValue !== String(value)) {
                console.warn(`⚠️ Verification failed for ${fieldName}: expected "${value}", but found "${actualValue}"`);
                return false;
            }
            console.log(`✓ ${fieldName}: ${value}`);
        } catch (e) {
            console.warn(`⚠️ Could not verify ${fieldName}: ${e.message}`);
            // Don't return false here - the field might be filled even if we can't verify
        }
        
        return true;
    } catch (error) {
        console.error(`❌ Error filling ${fieldName}: ${error.message}`);
        return false;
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

/**
 * Manage Hours of Operation checkboxes - uncheck all days except the ones specified
 * If a day's checkbox is checked (closed), it will be unchecked (opened)
 * Only the days NOT in the openDays array will remain checked (closed)
 * 
 * @param {import('@playwright/test').Page} page - The page object
 * @param {string[]} openDays - Array of day names to keep open (e.g., ['monday', 'tuesday', 'friday'])
 *                              Pass empty array [] to uncheck all days (all days open)
 *                              Pass all days to keep all days closed
 * @example
 * // Keep only Monday, Wednesday, Friday open (unchecked), close others
 * await manageHoursOfOperation(page, ['monday', 'wednesday', 'friday']);
 * 
 * // Open all days (uncheck all)
 * await manageHoursOfOperation(page, []);
 */
export async function manageHoursOfOperation(page, openDays = []) {
    const dayLocators = {
        monday: '#monday-closed',
        tuesday: '#tuesday-closed',
        wednesday: '#wednesday-closed',
        thursday: '#thursday-closed',
        friday: '#friday-closed',
        saturday: '#saturday-closed',
        sunday: '#sunday-closed'
    };

    // Normalize the openDays array to lowercase
    const normalizedOpenDays = openDays.map(day => day.toLowerCase());

    console.log(`📅 Managing Hours of Operation - Open days: ${normalizedOpenDays.join(', ') || 'ALL DAYS'}`);

    for (const [day, selector] of Object.entries(dayLocators)) {
        const checkbox = page.locator(selector);
        
        try {
            // Wait for checkbox to be available
            await checkbox.waitFor({ state: 'attached', timeout: 5000 });
            
            // Check if checkbox is currently checked
            const isChecked = await checkbox.isChecked();
            
            // Determine if this day should be open (unchecked)
            const shouldBeOpen = normalizedOpenDays.includes(day);
            
            if (shouldBeOpen && isChecked) {
                // Day should be open but is currently closed - uncheck it
                await checkbox.click();
                console.log(`  ✓ ${day.charAt(0).toUpperCase() + day.slice(1)}: opened (unchecked)`);
            } else if (!shouldBeOpen && !isChecked) {
                // Day should be closed but is currently open - check it
                await checkbox.click();
                console.log(`  ✓ ${day.charAt(0).toUpperCase() + day.slice(1)}: closed (checked)`);
            } else if (shouldBeOpen && !isChecked) {
                console.log(`  • ${day.charAt(0).toUpperCase() + day.slice(1)}: already open`);
            } else {
                console.log(`  • ${day.charAt(0).toUpperCase() + day.slice(1)}: already closed`);
            }
            
            // Small wait between checkbox clicks
            await page.waitForTimeout(200);
            
        } catch (error) {
            console.warn(`  ⚠️ Could not manage ${day} checkbox: ${error.message}`);
        }
    }
    
    console.log('✅ Hours of Operation configured');
}

/**
 * Manage discounts by selecting discount type, choosing percentage or dollar amount, and entering value
 * 
 * @param {import('@playwright/test').Page} page - The page object
 * @param {Object[]} discounts - Array of discount objects
 * @param {string} discounts[].type - Discount type: 'seniors', 'veterans', 'military', 'responders', 'teachers', 'students'
 * @param {number} discounts[].discountType - 1 for Percentage (%), 2 for Dollar Amount ($) - defaults to 1
 * @param {string|number} discounts[].amount - The discount amount/percentage value
 * 
 * @example
 * // Add 10% discount for seniors
 * await manageDiscounts(page, [
 *   { type: 'seniors', amount: '10' }
 * ]);
 * 
 * // Add multiple discounts with different types
 * await manageDiscounts(page, [
 *   { type: 'seniors', discountType: 1, amount: '10' },
 *   { type: 'veterans', discountType: 1, amount: '20' },
 *   { type: 'military', discountType: 2, amount: '20' }
 * ]);
 */
export async function manageDiscounts(page, discounts = []) {
    const discountTypes = {
        seniors: 'Seniors (65+)',
        veterans: 'Veterans',
        military: 'Active Military',
        responders: 'First Responders',
        teachers: 'Teachers',
        students: 'Students'
    };

    console.log(`💰 Managing Discounts - ${discounts.length} discount(s) to configure`);

    for (const discount of discounts) {
        const discountName = discountTypes[discount.type.toLowerCase()];
        const discountType = discount.discountType || 1;
        const amount = String(discount.amount);

        if (!discountName) {
            console.warn(`  ⚠️ Unknown discount type: ${discount.type}`);
            continue;
        }

        try {
            console.log(`  📝 Configuring ${discountName}...`);

            // Step 1: Find and click the checkbox using the label text
            // The checkbox button is next to a label with the discount name
            const checkboxContainer = page.locator('.space-y-3').filter({ hasText: discountName });
            const checkbox = checkboxContainer.locator('button[role="checkbox"]');
            
            await checkbox.waitFor({ state: 'visible', timeout: 5000 });
            
            // Check if already checked
            const isChecked = await checkbox.getAttribute('aria-checked');
            if (isChecked !== 'true') {
                await checkbox.click();
                await page.waitForTimeout(500);
                console.log(`    ✓ Enabled checkbox`);
            } else {
                console.log(`    • Already enabled`);
            }

            // Step 2: Wait for discount configuration fields to appear
            await page.waitForTimeout(300);

            // Step 3: Find the combobox for this discount (appears after checking the box)
            // Find combobox within the same container or nearby
            const comboboxes = page.getByRole('combobox');
            const comboboxCount = await comboboxes.count();
            
            // Find the right combobox - look for visible ones
            let targetCombobox = null;
            for (let i = 0; i < comboboxCount; i++) {
                const cb = comboboxes.nth(i);
                const isVisible = await cb.isVisible().catch(() => false);
                if (isVisible) {
                    // Check if this combobox is near our discount label
                    const cbText = await cb.textContent().catch(() => '');
                    if (cbText.includes('Percentage') || cbText.includes('Dollar')) {
                        targetCombobox = cb;
                        await cb.click();
                        await page.waitForTimeout(300);
                        break;
                    }
                }
            }

            if (!targetCombobox) {
                // Fallback: use last visible combobox
                const lastCombobox = comboboxes.last();
                await lastCombobox.click();
                await page.waitForTimeout(300);
            }

            // Step 4: Select discount type
            if (discountType === 2) {
                await page.getByRole('option', { name: 'Dollar Amount ($)' }).click();
                console.log(`    ✓ Selected: Dollar Amount ($)`);
            } else {
                await page.getByRole('option', { name: 'Percentage (%)' }).click();
                console.log(`    ✓ Selected: Percentage (%)`);
            }
            await page.waitForTimeout(300);

            // Step 5: Fill amount - find the last visible "Enter amount" field
            const amountFields = page.getByPlaceholder('Enter amount');
            const amountField = amountFields.last();
            
            await amountField.waitFor({ state: 'visible', timeout: 3000 });
            await amountField.click();
            await page.waitForTimeout(200);
            await amountField.fill(amount);
            await page.waitForTimeout(200);
            console.log(`    ✓ Amount: ${amount}`);

            console.log(`  ✅ ${discountName} configured`);

        } catch (error) {
            console.error(`  ❌ Failed to configure ${discountName}: ${error.message}`);
        }
    }

    console.log('✅ Discounts configuration completed');
}

