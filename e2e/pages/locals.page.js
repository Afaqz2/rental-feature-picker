import { LocalsElements } from '../elements/locals.elements';
import { RestaurantsElements } from '../elements/Restaurants.elements';
import { Urls } from '../../urls';

export class LocalsPage {
    constructor(page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto(Urls.homepage);
        await this.page.waitForTimeout(3000);
        await this.page.getByRole(LocalsElements.localBusinessLink.role, { name: LocalsElements.localBusinessLink.name }).click();
        await this.page.getByRole(LocalsElements.signUpTab.role, { name: LocalsElements.signUpTab.name }).click();
    }

    async signup(credentials, businessType = 'amenities', verificationCode = '123456') {
        // Fill Full Name
        await this.page.getByRole(LocalsElements.fullNameInput.role, { name: LocalsElements.fullNameInput.name }).click();
        await this.page.waitForTimeout(500);
        await this.page.getByRole(LocalsElements.fullNameInput.role, { name: LocalsElements.fullNameInput.name }).fill(credentials.name || 'Test User');
        await this.page.waitForTimeout(500);
        
        // Fill Email
        await this.page.getByRole(LocalsElements.emailInput.role, { name: LocalsElements.emailInput.name }).click();
        await this.page.waitForTimeout(500);
        await this.page.getByRole(LocalsElements.emailInput.role, { name: LocalsElements.emailInput.name }).fill(credentials.email);
        await this.page.waitForTimeout(500);
        
        // Select Business Type based on argument
        await this.page.getByRole(LocalsElements.businessTypeDropdown.role).click();
        await this.page.waitForTimeout(500);
        
        const businessTypeMap = {
            'amenities': LocalsElements.amenitiesOption,
            'activities': LocalsElements.activityOption,
            'attractions': LocalsElements.attractionsOption,
            'merchants': LocalsElements.merchantOption,
            'rentals': LocalsElements.rentalsOption,
            'restaurants': LocalsElements.restaurantsOption,
            'tours': LocalsElements.toursOption,
            'venues': LocalsElements.venuesOption
        };
        
        const selectedOption = businessTypeMap[businessType.toLowerCase()];
        if (!selectedOption) {
            throw new Error(`Invalid business type: ${businessType}`);
        }
        
        await this.page.getByRole(selectedOption.role, { name: selectedOption.name }).click();
        await this.page.waitForTimeout(300);
        
        // Fill Password
        await this.page.getByRole(LocalsElements.passwordInput.role, { name: LocalsElements.passwordInput.name, exact: LocalsElements.passwordInput.exact }).click();
        await this.page.waitForTimeout(500);
        await this.page.getByRole(LocalsElements.passwordInput.role, { name: LocalsElements.passwordInput.name, exact: LocalsElements.passwordInput.exact }).fill(credentials.password);
        await this.page.waitForTimeout(300);
        
        // Fill Confirm Password
        await this.page.getByRole(LocalsElements.confirmPasswordInput.role, { name: LocalsElements.confirmPasswordInput.name }).click();
        await this.page.waitForTimeout(500);
        await this.page.getByRole(LocalsElements.confirmPasswordInput.role, { name: LocalsElements.confirmPasswordInput.name }).fill(credentials.password);
        // await this.page.waitForTimeout(500);
        
        
        // Click Verify Email Button
        await this.page.getByRole(LocalsElements.verifyEmailButton.role, { name: LocalsElements.verifyEmailButton.name }).click();
    // Wait for verification UI to appear (avoid large fixed sleeps)
    await this.page.getByRole(LocalsElements.verificationCodeInput.role).first().waitFor({ state: 'visible', timeout: 20000 });
        
    // Fill Verification Code
    const verificationInput = this.page.getByRole(LocalsElements.verificationCodeInput.role).first();
    await verificationInput.click();
    await verificationInput.fill(verificationCode);
        
        // Click Verify Code button
        await this.page.getByRole(LocalsElements.verifyCodeButton.role, { name: LocalsElements.verifyCodeButton.name }).click();
    // Wait until verification modal disappears or terms container becomes visible
    await this.page.locator(LocalsElements.termsScrollContainer).first().waitFor({ state: 'visible', timeout: 20000 });

        // Scroll to bottom of terms and conditions to enable checkbox
    const termsContainer = this.page.locator(LocalsElements.termsScrollContainer);
    await termsContainer.waitFor({ state: 'visible', timeout: 20000 });
        
        // Scroll slowly through the container to trigger the enable logic
        await termsContainer.evaluate(el => {
            el.scrollTop = el.scrollHeight;
        });
        await this.page.waitForTimeout(1000); // Wait for checkbox to become enabled
        
        // Click Terms and Conditions checkbox
        await this.page.getByRole(LocalsElements.termsCheckbox.role, { name: LocalsElements.termsCheckbox.name }).click();
        await this.page.waitForTimeout(500);
        
        // Click Complete Registration button
        await this.page.getByRole(LocalsElements.completeRegistrationButton.role, { name: LocalsElements.completeRegistrationButton.name }).click();
        // Wait for registration to complete by waiting for notifications region or sign out button
        await Promise.race([
            this.page.getByRole(LocalsElements.signOutButton.role, { name: LocalsElements.signOutButton.name }).waitFor({ state: 'visible', timeout: 20000 }),
            this.page.getByRole(LocalsElements.notificationRegion.role, { name: LocalsElements.notificationRegion.name }).waitFor({ state: 'visible', timeout: 20000 })
        ]).catch(() => {});
    }

    async login(credentials) {
        // await this.page.goto(Urls.homepage);
        await this.page.waitForTimeout(1000);
        
        const check = await this.VerifyIfUserIsSignedIn();
        if (check) {
            await this.signOut();
            await this.page.waitForTimeout(2000);
            await this.page.reload();
        }
        
        await this.page.getByRole(LocalsElements.localBusinessLink.role, { name: LocalsElements.localBusinessLink.name }).click();
        await this.page.waitForTimeout(1000);
        await this.page.getByRole(LocalsElements.signInTab.role, { name: LocalsElements.signInTab.name }).click();
        await this.page.waitForTimeout(1000);
        
        // Fill Email
        await this.page.getByRole(LocalsElements.signInEmailField.role, { name: LocalsElements.signInEmailField.name }).click();
        await this.page.waitForTimeout(300);
        await this.page.getByRole(LocalsElements.signInEmailField.role, { name: LocalsElements.signInEmailField.name }).fill(credentials.email);
        await this.page.waitForTimeout(1000);
        
        // Fill Password
        await this.page.getByRole(LocalsElements.signInPasswordField.role, { name: LocalsElements.signInPasswordField.name }).click();
        await this.page.waitForTimeout(300);
        await this.page.getByRole(LocalsElements.signInPasswordField.role, { name: LocalsElements.signInPasswordField.name }).fill(credentials.password);
        await this.page.waitForTimeout(1000);
        
        // Click Sign In button
        await this.page.getByRole(LocalsElements.signInButton.role, { name: LocalsElements.signInButton.name }).click();
        await this.page.waitForTimeout(2000); // Wait for login to complete
    }

    async verifySuccessMessage() {
        // Check if notification region is visible
        const notification = this.page.getByRole(LocalsElements.notificationRegion.role, { name: LocalsElements.notificationRegion.name });
        return await notification.isVisible();
    }

    /**
     * Verify service provider dashboard by checking the heading
     * @param {string} dashboardName - The name of the dashboard heading (e.g., 'Local Amenity Dashboard', 'Local Attraction Dashboard')
     * @returns {Promise<boolean>} - Returns true if heading is visible
     */
    async verifyServiceProviderProfile(dashboardName) {
        const heading = this.page.getByRole('heading', { name: dashboardName });
        await heading.waitFor({ state: 'visible', timeout: 10000 });
        return await heading.isVisible();
    }

    /**
     * Take a screenshot and save with custom filename
     * @param {string} filename - Screenshot filename (e.g., 'SP_[A]_01_signup_success.png')
     * @param {object} options - Optional screenshot options (fullPage, etc.)
     */
    async takeScreenshot(filename, options = {}) {
        const screenshotPath = `screenshots/${filename}`;
        await this.page.screenshot({ 
            path: screenshotPath,
            fullPage: options.fullPage || false,
            ...options
        });
        console.log(`📸 Screenshot saved: ${screenshotPath}`);
    }

    async VerifyIfUserIsSignedIn() {
        try {
            const verify = this.page.getByRole(LocalsElements.signOutButton.role, { name: LocalsElements.signOutButton.name });
            return await verify.isVisible({ timeout: 3000 });
        } catch (error) {
            return false;
        }
    }

    async signOut() {
        await this.page.waitForTimeout(400);
        await this.page.getByRole(LocalsElements.signOutButton.role, { name: LocalsElements.signOutButton.name }).click();
        await this.page.waitForTimeout(1000);
    }

    async verifyAmenityDashboard() {
        await this.page.waitForTimeout(400);
        await this.page.getByRole(LocalsElements.localAmenityDashboardHeading.role, { name: LocalsElements.localAmenityDashboardHeading.name }).isVisible();
    }

    /**
     * Reusable helper to fill a single field
     */
    async fillField(element, value) {
        if (value === undefined || value === null) {
            console.warn(`Skipping field ${element.name} - value is undefined or null`);
            return;
        }
        // Try multiple strategies to locate and fill the field to be resilient to label/placeholder changes.
        const tried = [];
        try {
            // Attempt to close any blocking overlays before interaction (cookie banners, dialogs, toasts)
            await this.closeBlockingOverlays();

            // Primary: exact role+name locator
            const primary = this.page.getByRole(element.role, { name: element.name });
            tried.push('role+name');
            await primary.first().waitFor({ state: 'visible', timeout: 10000 });
            await primary.first().scrollIntoViewIfNeeded();
            await primary.first().click();
            await primary.first().fill(String(value));
            return;
        } catch (err) {
            // continue to fallbacks
        }

        try {
            // Fallback A: role with hasText filter (label may be substring)
            tried.push('role+hasText');
            const fuzzy = this.page.getByRole(element.role).filter({ hasText: element.name });
            if (await fuzzy.count() > 0) {
                await fuzzy.first().waitFor({ state: 'visible', timeout: 10000 });
                await fuzzy.first().scrollIntoViewIfNeeded();
                await fuzzy.first().click();
                await fuzzy.first().fill(String(value));
                return;
            }
        } catch (err) {
            // continue
        }

        try {
            // Fallback B: try by placeholder if provided
            if (element.placeholder) {
                tried.push('placeholder');
                const byPlaceholder = this.page.getByPlaceholder(element.placeholder);
                if (await byPlaceholder.count() > 0) {
                    await byPlaceholder.first().waitFor({ state: 'visible', timeout: 10000 });
                    await byPlaceholder.first().scrollIntoViewIfNeeded();
                    await byPlaceholder.first().click();
                    await byPlaceholder.first().fill(String(value));
                    return;
                }
            }
        } catch (err) {
            // continue
        }

        try {
            // Final fallback: use the first visible control of the given role
            tried.push('role+first');
            const any = this.page.getByRole(element.role).first();
            await any.waitFor({ state: 'visible', timeout: 10000 });
            await any.scrollIntoViewIfNeeded();
            try {
                await any.click();
                await any.fill(String(value));
                return;
            } catch (e) {
                // If click/fill fails due to an overlay or being covered, try closing overlays and retry
                try {
                    await this.closeBlockingOverlays();
                    await any.waitFor({ state: 'visible', timeout: 2000 });
                    await any.scrollIntoViewIfNeeded();
                    // Try force fill as a fallback
                    await any.fill(String(value), { force: true });
                    return;
                } catch (e2) {
                    // Last resort: set value via JS on the element handle
                    try {
                        await any.evaluate((el, v) => { el.focus(); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, String(value));
                        return;
                    } catch (e3) {
                        // swallow and fall through to final warning
                    }
                }
            }
        } catch (err) {
            console.warn(`fillField: unable to fill ${element.name}. Tried: ${tried.join(', ')}. Error: ${err?.message || err}`);
        }
    }

    /**
     * Try to close/dismiss common blocking overlays that may intercept clicks.
     * This is a best-effort helper; it will attempt a few common patterns then return.
     */
    async closeBlockingOverlays() {
        try {
            // Try Escape key first (closes many modals)
            await this.page.keyboard.press('Escape');
        } catch (e) {
            // ignore
        }

        // Candidate button labels that typically dismiss overlays
        const dismissButtons = ['Close', '×', 'Dismiss', 'OK', 'Got it', 'Accept', 'Accept Cookies', 'Agree', 'I Agree', 'No thanks'];

        for (const label of dismissButtons) {
            try {
                const btn = this.page.getByRole('button', { name: label, exact: false });
                if (await btn.count() > 0) {
                    await btn.first().click({ timeout: 1500 }).catch(() => {});
                }
            } catch (e) {
                // ignore
            }
        }

        // Also try generic dialog close buttons (aria-label close)
        try {
            const ariaClose = this.page.locator('[aria-label="close"]');
            if (await ariaClose.count() > 0) {
                await ariaClose.first().click({ timeout: 2000 }).catch(() => {});
            }
        } catch (e) {
            // ignore
        }

        // Give the page a moment to settle after dismissals
        await this.page.waitForTimeout(250);
    }

    /**
     * Fill common contact fields (Contact Name, Phone, Email)
     */
    async fillCommonContactFields(contactData) {
        await this.fillField(LocalsElements.contactNameField, contactData.contactName);
        await this.fillField(LocalsElements.phoneNumberField, contactData.phoneNumber);
        await this.fillField(LocalsElements.emailAddressField, contactData.emailAddress);
    }

    /**
     * Fill common address fields (Street, City, State, ZIP)
     */
    async fillAddressFields(contactData) {
        // Human-like sequence: click -> small pause -> fill -> small pause
        // Street Address
        if (contactData && contactData.streetAddress) {
            const el = LocalsElements.streetAddressField;
            await this.page.getByRole(el.role, { name: el.name }).click();
            await this.page.waitForTimeout(250);
            await this.page.getByRole(el.role, { name: el.name }).fill(contactData.streetAddress);
            await this.page.waitForTimeout(300);
        }

        // City
        if (contactData && contactData.city) {
            const el = LocalsElements.cityField;
            await this.page.getByRole(el.role, { name: el.name }).click();
            await this.page.waitForTimeout(200);
            await this.page.getByRole(el.role, { name: el.name }).fill(contactData.city);
            await this.page.waitForTimeout(300);
        }

        // State (use textbox field if present)
        if (contactData && contactData.state) {
            const el = LocalsElements.stateField;
            // prefer textbox style fill; if not present, try combobox
            try {
                await this.page.getByRole(el.role, { name: el.name }).click();
                await this.page.waitForTimeout(200);
                await this.page.getByRole(el.role, { name: el.name }).fill(contactData.state);
                await this.page.waitForTimeout(300);
            } catch (err) {
                // fallback to combobox if textbox isn't available
                if (LocalsElements.stateField2nd) {
                    try {
                        await this.page.getByRole(LocalsElements.stateField2nd.role, { name: LocalsElements.stateField2nd.name }).click();
                        await this.page.waitForTimeout(200);
                        await this.page.getByRole('option', { name: contactData.state }).click();
                        await this.page.waitForTimeout(300);
                    } catch (e) {
                        // ignore
                    }
                }
            }
        }

        // ZIP Code
        if (contactData && contactData.zipCode) {
            const el = LocalsElements.zipCodeField;
            await this.page.getByRole(el.role, { name: el.name }).click();
            await this.page.waitForTimeout(200);
            await this.page.getByRole(el.role, { name: el.name }).fill(contactData.zipCode);
            await this.page.waitForTimeout(300);
        }
    }

    /**
     * Fill complete contact information (for Amenities dashboard)
     */
    async fillContactInformation(profileData) {
        await this.page.waitForTimeout(400);
        await this.page.locator(LocalsElements.contactInformationDiv).first().scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(500);

        const contact = profileData.contactInformation;
        
        await this.fillCommonContactFields(contact);
        await this.fillAddressFields(contact);
        await this.page.waitForTimeout(500);
    }

    /**
     * Fill amenity details for a specific amenity number
     * @param {Object} profileData - Profile data containing amenityDetails
     * @param {Number} amenityNumber - Which amenity to fill (1, 2, or 3). Default is 1
     * 
     * Usage:
     * - Single amenity: await fillAmenityDetails(profiles.amenity1, 1)
     * - Multiple amenities: 
     *   await fillAmenityDetails({amenityDetails: profiles.amenity1.amenities[0]}, 1)
     *   await addMoreAmenity()
     *   await fillAmenityDetails({amenityDetails: profiles.amenity1.amenities[1]}, 2)
     */
    async fillAmenityDetails(profileData, amenityNumber = 1) {
        const details = profileData.amenityDetails;

        // Determine which amenity div to scroll to based on amenity number
        const amenityDivMap = {
            1: LocalsElements.amenity1Div,
            2: LocalsElements.amenity2Div,
            3: LocalsElements.amenity3Div
        };

        const amenityDiv = amenityDivMap[amenityNumber];
        if (!amenityDiv) {
            throw new Error(`Invalid amenity number: ${amenityNumber}. Must be 1, 2, or 3.`);
        }

        // Scroll down the page to reveal Amenity section
        await this.page.evaluate(() => window.scrollBy(0, 400));
        await this.page.waitForTimeout(500);

        // Scroll to specific Amenity section
        await this.page.locator(amenityDiv).first().scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(500);

        // Get all amenity title fields and select the one at the correct index
        const amenityTitleFields = await this.page.getByRole(LocalsElements.amenityTitleField.role, { name: LocalsElements.amenityTitleField.name }).all();
        const amenityDescriptionFields = await this.page.getByRole(LocalsElements.amenityDescriptionField.role, { name: LocalsElements.amenityDescriptionField.name }).all();

        // Use amenityNumber - 1 as the index (0-based)
        const targetIndex = amenityNumber - 1;

        // Fill Amenity Title
        await amenityTitleFields[targetIndex].click();
        await this.page.waitForTimeout(300);
        await amenityTitleFields[targetIndex].fill(details.amenityTitle);
        await this.page.waitForTimeout(300);

        // Amenity Type Dropdown (commented out - uncomment when needed)
        // await this.page.getByRole(LocalsElements.amenityTypeDropdown.role, { name: LocalsElements.amenityTypeDropdown.name }).nth(targetIndex).click();
        // await this.page.waitForTimeout(300);
        // await this.page.getByText(LocalsElements.amenityTypeOptions.text).click();
        // await this.page.waitForTimeout(300);

        // Fill Amenity Description
        await amenityDescriptionFields[targetIndex].click();
        await this.page.waitForTimeout(300);
        await amenityDescriptionFields[targetIndex].fill(details.amenityDescription);
        // await this.page.waitForTimeout(500);
    }

    async addMoreAmenity() {
        // Click Add More Amenity button
        await this.page.getByRole(LocalsElements.addMoreAmenityButton.role, { name: LocalsElements.addMoreAmenityButton.name }).click();
        await this.page.waitForTimeout(1000); // Wait for new amenity section to appear
    }

    /**
     * Fill hours of operation details for a specific amenity
     * @param {Number} amenityNumber - Which amenity's hours to fill (1, 2, or 3). Default is 1
     * 
     * Usage:
     * - await fillHoursofDetails(1) // Fill hours for amenity 1
     * - await fillHoursofDetails(2) // Fill hours for amenity 2
     */
    async fillHoursofDetails(amenityNumber = 1) {
        // Get all Hours of Operation sections and checkboxes
        const hoursTexts = await this.page.locator(`text=${LocalsElements.hoursOfOperationText.text}`).all();
        const hoursCheckboxes = await this.page.getByRole(LocalsElements.hoursPerWeekCheckbox.role, { name: LocalsElements.hoursPerWeekCheckbox.name }).all();
        
        // Use amenityNumber - 1 as the index (0-based)
        const targetIndex = amenityNumber - 1;
        
        if (targetIndex >= hoursTexts.length) {
            throw new Error(`Amenity ${amenityNumber} hours section not found. Only ${hoursTexts.length} amenity sections exist.`);
        }

        // Scroll to specific Hours of Operation section
        await hoursTexts[targetIndex].scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(300);
        await hoursTexts[targetIndex].isVisible();
        await this.page.waitForTimeout(300);

        // Click Hours / 7 Days a Week checkbox for the specific amenity
        await hoursCheckboxes[targetIndex].click();
        await this.page.waitForTimeout(500);
    }

//     async fillHoursRandomly() {
//     // Scroll to Hours of Operation
//     await this.page.getByText(LocalsElements.hoursSectionTitle.text).scrollIntoViewIfNeeded();
//     await this.page.waitForTimeout(300);

//     for (let i = 0; i < LocalsElements.daysOfWeek.length; i++) {
//         const day = LocalsElements.daysOfWeek[i];

//         // Uncheck "Closed" checkbox if checked
//         const closedCheckbox = this.page.locator(`#${day.closedId}`);
//         const isChecked = await closedCheckbox.getAttribute("data-state") === "checked";

//         if (isChecked) {
//             await closedCheckbox.click();
//             await this.page.waitForTimeout(150);
//         }

//         // Pick random open & close times
//         const openHour = String(Math.floor(Math.random() * 4) + 8).padStart(2, "0");  // 8–11 AM
//         const closeHour = String(Math.floor(Math.random() * 4) + 16).padStart(2, "0"); // 4–19 PM

//         const openTime = `${openHour}:00`;
//         const closeTime = `${closeHour}:00`;

//         // Get all time inputs (2 per day → open, close)
//         const openField = this.page.locator(LocalsElements.openTimeSelector).nth(i);
//         const closeField = this.page.locator(LocalsElements.closeTimeSelector).nth(i);

//         // Fill fields
//         await openField.fill(openTime);
//         await this.page.waitForTimeout(150);

//         await closeField.fill(closeTime);
//         await this.page.waitForTimeout(150);
//     }
// }
//     async fillHoursRandomly() {
//     await this.page.getByRole('heading', { name: 'Hours of Operation' })
//         .scrollIntoViewIfNeeded();
//     await this.page.waitForTimeout(300);

//     const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

//     for (const day of days) {
//         // 1️⃣ Locate the row for THIS day
//         const row = this.page.locator("div.grid").filter({ hasText: day }).first();

//         await row.scrollIntoViewIfNeeded();
//         await this.page.waitForTimeout(1500);

//         // 2️⃣ Locate checkbox inside this row only
//         const checkbox = row.getByRole("checkbox");

//         if (await checkbox.count() > 0) {
//             const state = await checkbox.getAttribute("data-state");

//             if (state === "checked") {
//                 await checkbox.click(); // Enable input fields
//                 await this.page.waitForTimeout(250);
//             }
//         }

//         // 3️⃣ Get the Open/Close fields **inside THIS row**
//         const openField  = row.getByPlaceholder("Open");
//         const closeField = row.getByPlaceholder("Close");

//         // If a day was previously "Closed", inputs appear only AFTER checkbox click
//         if (await openField.count() > 0) {
//             const openHr = String(Math.floor(Math.random() * 4) + 8).padStart(2, "0");
//             await openField.fill(`${openHr}:00`);
//             await this.page.waitForTimeout(500);
//         }

//         if (await closeField.count() > 0) {
//             const closeHr = String(Math.floor(Math.random() * 4) + 16).padStart(2, "0");
//             await closeField.fill(`${closeHr}:00`);
//             await this.page.waitForTimeout(500);
//         }

//         await this.page.waitForTimeout(150);
//     }
// }

    async fillHoursRandomly() {
        await this.page.getByRole('heading', { name: 'Hours of Operation' })
            .scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(300);

        const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

        for (const day of days) {

            // 🎯 PRECISE ROW SELECTOR (fixes your Rentals issue)
            const row = this.page.locator("div.grid.md\\:grid-cols-4")  
                .filter({ has: this.page.locator("label", { hasText: day }) })
                .first();

            await row.scrollIntoViewIfNeeded();
            await this.page.waitForTimeout(100);

            // 1️⃣ Get ONLY the Closed checkbox inside this row
            const checkbox = row.locator("button[role='checkbox']");

            if (await checkbox.count() > 0) {
                const state = await checkbox.getAttribute("data-state");

                // Enable fields if 'Closed'
                if (state === "checked") {
                    await checkbox.click();
                    await this.page.waitForTimeout(200);
                }
            }

            // 2️⃣ Fill Open/Close fields inside this row only
            const openField  = row.getByPlaceholder("Open");
            const closeField = row.getByPlaceholder("Close");

            // Fill them only if visible
            if (await openField.count() > 0) {
                const openHr = String(Math.floor(Math.random() * 4) + 8).padStart(2, "0");
                await openField.fill(`${openHr}:00`);
            }

            if (await closeField.count() > 0) {
                const closeHr = String(Math.floor(Math.random() * 4) + 16).padStart(2, "0");
                await closeField.fill(`${closeHr}:00`);
            }

            await this.page.waitForTimeout(150);
        }
    }


    
    async fillSpecialDiscounts() {
    // Scroll to the section
    await this.page.getByRole('heading', { name: 'Special Discounts' }).scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(300);

    // List of discount labels
    const discounts = [
        "Seniors Discount",
        "Military Discount",
        "Students Discount"
    ];

    for (const label of discounts) {
        // Locate discount card
        const card = this.page.locator("div").filter({ hasText: new RegExp(`^${label}$`) }).first();

        await card.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(200);

        // Click the card to expand/focus it (matches your recording)
        await card.click();
        await this.page.waitForTimeout(150);

        // Locate the checkbox inside the card
        const checkbox = card.locator(".peer").first();

        // If already checked, skip — but don't uncheck
        const state = await checkbox.getAttribute("data-state");
        if (state !== "checked") {
            await checkbox.click();
            await this.page.waitForTimeout(150);
        }
    }
}


    async saveProgress(){

        // Save Progress Button
        // Refresh the page first to stabilize the UI (per new guidance)
        try {
            // NOTE: `networkidle` can hang on apps that keep connections open.
            // Keep reload best-effort and time-bounded.
            await Promise.race([
                this.page.reload({ waitUntil: 'domcontentloaded' }),
                this.page.waitForTimeout(5000)
            ]);
            await this.page.waitForTimeout(300);
        } catch (e) {
            // non-fatal if reload fails for any reason
            console.warn('saveProgress: page reload failed or not necessary', e?.message || e);
        }

        const btnLocator = this.page.getByRole(LocalsElements.saveProgressButton.role, { name: LocalsElements.saveProgressButton.name });

        // Try up to 3 times with increasing backoff to handle transient overlays or slow UI
        for (let attempt = 1; attempt <= 3; attempt++) {
            try {
                if (this.page.isClosed()) {
                    throw new Error('saveProgress: page already closed');
                }
                // human-like pause before interacting
                await this.page.waitForTimeout(400 + attempt * 250);

                // If we can get a handle, perform a smooth, human-like scroll to it
                const handle = await btnLocator.elementHandle();
                if (handle) {
                    await this.page.evaluate((el) => {
                        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, handle);
                } else {
                    // fallback: small scroll down to encourage button into view
                    await this.page.evaluate(() => { window.scrollBy({ top: 250, behavior: 'smooth' }); });
                }

                // wait a bit for animations to finish
                await this.page.waitForTimeout(600 + attempt * 200);

                // Wait for the button to be visible and enabled (max 10s)
                await btnLocator.waitFor({ state: 'visible', timeout: 10000 });

                // If the button is actually a native input/button, check disabled attribute/state
                try {
                    const disabled = await btnLocator.getAttribute('disabled');
                    if (disabled !== null && (disabled === 'true' || disabled === 'disabled')) {
                        throw new Error('saveProgress: button disabled');
                    }
                } catch (e) {
                    // ignore attribute access errors
                }

                // final human-like pause before click
                await this.page.waitForTimeout(250);
                await btnLocator.click({ timeout: 10000 });

                // wait for save to process (bounded)
                await Promise.race([
                    this.page.getByRole(LocalsElements.notificationRegion.role, { name: LocalsElements.notificationRegion.name }).waitFor({ state: 'visible', timeout: 8000 }),
                    this.page.waitForTimeout(2000)
                ]).catch(() => {});
                return;
            } catch (err) {
                // on last attempt, rethrow so test fails with original error
                if (attempt === 3) throw err;
                // otherwise wait a bit longer and retry
                if (!this.page.isClosed()) {
                    await this.page.waitForTimeout(1000 * attempt);
                }
            }
        }
    }

    async submitForReview(){
        // Submit for Review Button
        await this.page.getByRole(LocalsElements.submitForReviewButton.role, { name: LocalsElements.submitForReviewButton.name }).click();
        await this.page.waitForTimeout(300);
    }

    // ============ ATTRACTION DASHBOARD FUNCTIONS ============

    /**
     * Fill business information section for attractions
     */
    async fillBusinessInfo(profileData) {
        await this.page.waitForTimeout(400);
        const contact = profileData.contactInformation;
        await this.page.waitForTimeout(500);
        // Business Name
        await this.fillField(LocalsElements.businessNameField, contact.businessName || contact.contactName);
        await this.page.waitForTimeout(500);
        // Common contact fields
        await this.fillCommonContactFields(contact);
    }

    /**
     * Fill public information and location for attractions
     */
    async fillPublicInfo(profileData) {
        const contact = profileData.contactInformation;
        await this.page.waitForTimeout(500);
        await this.fillAddressFields(contact);
    }

    /**
     * Fill attraction details
     */
    async fillAttractionDetails(profileData) {
        await this.page.waitForTimeout(500);
        await this.page.locator(LocalsElements.attractionDetailsDiv).first().scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(500);
        
        const details = profileData.attractionDetails;
        
        // Attraction Name
        await this.fillField(LocalsElements.attractionNameField, details.attractionName);
        await this.page.waitForTimeout(500);
        // Short Tagline
        await this.fillField(LocalsElements.shortTaglineField, details.shortTagline);
        await this.page.waitForTimeout(500);
    }

    /**
     * Fill pricing and admissions for attractions
     */
    async fillAttractionPricing(pricingData) {
        await this.page.waitForTimeout(500);
        
        // Adult Admission
        await this.fillField(LocalsElements.adultAdmissionField, pricingData.adultAdmission);
        
        // Child Admission (0-5)
        if (pricingData.childAdmission) {
            await this.fillField(LocalsElements.childAdmissionField, pricingData.childAdmission);
        }
        
        // Senior Admission
        if (pricingData.seniorAdmission) {
            await this.fillField(LocalsElements.seniorAdmissionField, pricingData.seniorAdmission);
        }
        
        // Kids 6-12 Admission
        if (pricingData.kids6to12Admission) {
            await this.fillField(LocalsElements.kids6to12AdmissionField, pricingData.kids6to12Admission);
        }
        
        // Kids under 5 free checkbox
        if (pricingData.kidsUnder5Free) {
            await this.page.getByRole(LocalsElements.kidsUnder5FreeCheckbox.role, { name: LocalsElements.kidsUnder5FreeCheckbox.name }).click();
            await this.page.waitForTimeout(500);
        }
        
        // Express Pass
        if (pricingData.expressPass) {
            await this.fillField(LocalsElements.expressPassField, pricingData.expressPass);
        }
        
        // VIP Basic Package
        if (pricingData.vipBasicPackage) {
            await this.fillField(LocalsElements.vipBasicPackageField, pricingData.vipBasicPackage);
        }
    }

    /**
     * Fill attraction discounts
     * Flow: scroll → check → type → uncheck for each discount
     */
    async fillDiscounts(discountsData) {
        // Helper function to handle each discount
        const processDiscount = async (labelText, value) => {
            // Find the discount card by label text.
            // The DOM/layout can differ slightly between signup vs login flows, so keep this flexible.
            const discountCard = this.page
                .locator('div')
                .filter({ hasText: labelText })
                .locator('xpath=ancestor::div[contains(@class,"rounded")][1]')
                .first();

            await discountCard.waitFor({ state: 'visible' });
            await discountCard.scrollIntoViewIfNeeded();

            // Find and click the checkbox within this card
            const checkbox = discountCard.getByRole('checkbox').first();
            await checkbox.waitFor({ state: 'visible' });
            if (!(await checkbox.isChecked())) {
                await checkbox.click();
            }

            // Find and fill the input field within this card (often appears/enables after checking)
            const input = discountCard.getByRole('spinbutton').first();
            await input.waitFor({ state: 'visible' });
            await input.scrollIntoViewIfNeeded();
            await input.click({ timeout: 10_000 });
            await input.fill(String(value));
            
            // Uncheck the checkbox
        //     await checkbox.click();
        //     await this.page.waitForTimeout(300);
        };

        // Process each discount if provided
        if (discountsData.seniors) {
            await processDiscount('Seniors (65+)', discountsData.seniors);
        }
        
        if (discountsData.activeMilitary) {
            await processDiscount('Active Military', discountsData.activeMilitary);
        }
        
        if (discountsData.students) {
            await processDiscount('Students', discountsData.students);
        }
    }

    /**
     * Fill attraction overview and highlights
     */
    async fillAttractionOverview(overviewData) {
        await this.page.waitForTimeout(500);
        
        // Overview Description
        await this.fillField(LocalsElements.overviewDescriptionField, overviewData.description);
        
        // Highlights
        if (overviewData.highlight1) {
            await this.fillField(LocalsElements.highlight1Field, overviewData.highlight1);
        }
        if (overviewData.highlight2) {
            await this.fillField(LocalsElements.highlight2Field, overviewData.highlight2);
        }
        if (overviewData.highlight3) {
            await this.fillField(LocalsElements.highlight3Field, overviewData.highlight3);
        }
    }

    async selectThreeRandomActivities() {

    // Choose 3 unique random items
    const pool = [...LocalsElements.activityOptions];
    const selected = new Set();

    while (selected.size < 3) {
        const index = Math.floor(Math.random() * pool.length);
        const picked = pool.splice(index, 1)[0];
        selected.add(picked);
    }

    // Select each of the 3 options
    for (const option of selected) {

        // Open dropdown
        await this.page.getByRole(
            LocalsElements.activitiesDropdown.role,
            { name: LocalsElements.activitiesDropdown.name }
        ).click();
        await this.page.waitForTimeout(200);

        // Select the option
        await this.page.getByRole('option', { name: option }).click();
        await this.page.waitForTimeout(200);
        }
    }

    async selectRandomAttractionType() {
        const list = LocalsElements.attractionTypeOptions;

        // pick one random option
        const choice = list[Math.floor(Math.random() * list.length)];

        // open the Attraction Type dropdown
        await this.page.getByRole(
            LocalsElements.attractionTypeDropdown.role,
            { name: LocalsElements.attractionTypeDropdown.name }
        ).click();
        await this.page.waitForTimeout(200);

        // click the option by matching FULL text only (no substrings)
        const optionLocator = this.page
            .locator('div[role="option"]')
            .filter({ hasText: new RegExp(`^${choice}$`) })   // match exact text

        await optionLocator.first().click();
        await this.page.waitForTimeout(200);

        console.log('Selected Attraction Type:', choice);
    }

    async selectRandomPrimaryCategory() {
        const list = LocalsElements.primaryCategoryOptions;
        const choice = list[Math.floor(Math.random() * list.length)];

        await this.page.getByRole(
            LocalsElements.primaryCategoryDropdown.role,
            { name: LocalsElements.primaryCategoryDropdown.name }
        ).click();
        await this.page.waitForTimeout(200);

        await this.page.getByRole('option', { name: choice }).click();
        await this.page.waitForTimeout(200);

        console.log('Selected Primary Category:', choice);
    }

    async selectRandomDuration() {

        const list = LocalsElements.durationOptions;
        const choice = list[Math.floor(Math.random() * list.length)];

        // Open the dropdown
        await this.page.getByRole(
            LocalsElements.durationDropdown.role,
            { name: LocalsElements.durationDropdown.name }
        ).click();
        await this.page.waitForTimeout(200);

        // Select duration option
        await this.page
            .locator('div[role="option"]')
            .filter({ hasText: new RegExp(`^${choice}$`) })
            .first()
            .click();

        await this.page.waitForTimeout(200);

        console.log("Selected Duration:", choice);
    }
    async setRandomCapacity() {
        const min = 1;
        const max = 500; // or whatever limit your project prefers

        const randomValue = Math.floor(Math.random() * (max - min + 1)) + min;

        await this.page.getByRole(LocalsElements.capacityInput.role, {name: LocalsElements.capacityInput.name}).click()
        await this.page.getByRole(LocalsElements.capacityInput.role, {name: LocalsElements.capacityInput.name}).fill(String(randomValue));
        await this.page.waitForTimeout(150);

        console.log("Participant capacity set to:", randomValue);
    }



    async submitForReviewBypassPayment (){
        if (this.page.isClosed()) return;

        const btn = this.page.getByRole(
            LocalsElements.submitForReviewBypassPayment.role,
            { name: LocalsElements.submitForReviewBypassPayment.name }
        );

        // Avoid blind sleeps; wait for the action to be possible.
        await btn.waitFor({ state: 'visible', timeout: 30_000 });
        await btn.scrollIntoViewIfNeeded();

        // In some flows the click triggers a navigation / page close; that's OK.
        try {
            await btn.click({ timeout: 10_000 });
        } catch (e) {
            if (this.page.isClosed()) return;
            // One small retry in case a toast/overlay briefly blocked the click.
            await this.closeBlockingOverlays?.().catch(() => {});
            await btn.click({ timeout: 10_000 });
        }
    }
    
    async fillRentalDetails (){
        await this.page.waitForTimeout(2000);

        await this.page.getByRole(LocalsElements.bicyclesCheckbox.role, { name: LocalsElements.bicyclesCheckbox.name }).scrollIntoViewIfNeeded();
        await this.page.getByRole(LocalsElements.bicyclesCheckbox.role, { name: LocalsElements.bicyclesCheckbox.name }).check();

        await this.page.getByRole(LocalsElements.boatsCheckbox.role, { name: LocalsElements.boatsCheckbox.name }).scrollIntoViewIfNeeded();
        await this.page.getByRole(LocalsElements.boatsCheckbox.role, { name: LocalsElements.boatsCheckbox.name }).check();

        await this.page.getByRole(LocalsElements.campingCheckbox.role, { name: LocalsElements.campingCheckbox.name }).scrollIntoViewIfNeeded();
        await this.page.getByRole(LocalsElements.campingCheckbox.role, { name: LocalsElements.campingCheckbox.name }).check();

        // Delivery Available Checkbox
        await this.page
        .getByRole(LocalsElements.deliveryAvailableCheckbox.role, { 
            name: LocalsElements.deliveryAvailableCheckbox.name 
        })
        .scrollIntoViewIfNeeded();
        await this.page.getByRole(
        LocalsElements.deliveryAvailableCheckbox.role, 
        { name: LocalsElements.deliveryAvailableCheckbox.name }
        ).click();
        await this.page.waitForTimeout(300);

        // Delivery Fee
        await this.page
        .getByRole(LocalsElements.deliveryFeeField.role, { 
            name: LocalsElements.deliveryFeeField.name 
        })
        .scrollIntoViewIfNeeded();
        await this.page.getByRole(
        LocalsElements.deliveryFeeField.role, 
        { name: LocalsElements.deliveryFeeField.name }
        ).click();
        await this.page.getByRole(
        LocalsElements.deliveryFeeField.role, 
        { name: LocalsElements.deliveryFeeField.name }
        ).fill('20');
        await this.page.waitForTimeout(300);

        // Delivery Radius
        await this.page
        .getByRole(LocalsElements.deliveryRadiusField.role, { 
            name: LocalsElements.deliveryRadiusField.name 
        })
        .scrollIntoViewIfNeeded();
        await this.page.getByRole(
        LocalsElements.deliveryRadiusField.role, 
        { name: LocalsElements.deliveryRadiusField.name }
        ).click();
        await this.page.getByRole(
        LocalsElements.deliveryRadiusField.role, 
        { name: LocalsElements.deliveryRadiusField.name }
        ).fill('20');
        await this.page.waitForTimeout(300);

        // Pickup Method Dropdown
        const wrapper = this.page.locator("label:text('Pickup Method')").locator('..');

    // 2. Find the combobox inside that wrapper
    const dropdown = wrapper.getByRole('combobox');

    // Ensure it's visible and click to open
    await dropdown.scrollIntoViewIfNeeded();
    await dropdown.click();
    await this.page.waitForTimeout(200);

    // 3. If dropdown did NOT open, force open it again
    let expanded = await dropdown.getAttribute("aria-expanded");
    if (expanded !== "true") {
        await dropdown.click();
        await this.page.waitForTimeout(200);
    }

    // 4. Target option: "Delivery Only" OR whatever you want
    const option = this.page.getByRole('option', { name: 'Delivery Only', exact: true });

    // Ensure option is visible before click
    await option.scrollIntoViewIfNeeded();

    // 5. Force-click even if already selected
    await option.click({ force: true });
    await this.page.waitForTimeout(200);
        // Pickup Instructions
        await this.page
        .getByRole(LocalsElements.pickupInstructionsField.role, { 
            name: LocalsElements.pickupInstructionsField.name 
        })
        .scrollIntoViewIfNeeded();
        await this.page.getByRole(
        LocalsElements.pickupInstructionsField.role, 
        { name: LocalsElements.pickupInstructionsField.name }
        ).click();
        await this.page.getByRole(
        LocalsElements.pickupInstructionsField.role, 
        { name: LocalsElements.pickupInstructionsField.name }
        ).fill('Testing Pickup Instructions');
        await this.page.waitForTimeout(300);

        // Delivery Areas Description
        await this.page
        .getByRole(LocalsElements.deliveryAreasDescriptionField.role, { 
            name: LocalsElements.deliveryAreasDescriptionField.name 
        })
        .scrollIntoViewIfNeeded();

        await this.page.getByRole(
        LocalsElements.deliveryAreasDescriptionField.role,
        { name: LocalsElements.deliveryAreasDescriptionField.name }
        ).click();

        await this.page.getByRole(
        LocalsElements.deliveryAreasDescriptionField.role,
        { name: LocalsElements.deliveryAreasDescriptionField.name }
        ).fill('Testing delivery areas description...');
        await this.page.waitForTimeout(300);

        // Delivery Scheduling Notes
        await this.page
        .getByRole(LocalsElements.deliverySchedulingNotesField.role, { 
            name: LocalsElements.deliverySchedulingNotesField.name 
        })
        .scrollIntoViewIfNeeded();

        await this.page.getByRole(
        LocalsElements.deliverySchedulingNotesField.role,
        { name: LocalsElements.deliverySchedulingNotesField.name }
        ).click();

        await this.page.getByRole(
        LocalsElements.deliverySchedulingNotesField.role,
        { name: LocalsElements.deliverySchedulingNotesField.name }
        ).fill('Testing scheduling notes...');
        await this.page.waitForTimeout(300);

        }

        async fillRestaurantPublicDetails (profileData){

            const contact = profileData.contactInformation
            await this.page.waitForTimeout(2000);
            // ---- Street Address ----
            const streetField = this.page.getByRole('textbox', { name: /Street/i });
            await streetField.scrollIntoViewIfNeeded();
            await streetField.fill(contact.streetAddress);
            await this.page.waitForTimeout(150);

            // ---- City ----
            const cityField = this.page.getByRole('textbox', { name: /City/i });
            await cityField.fill('India');
            await this.page.waitForTimeout(150);

            // ---- State Dropdown ----
            // const stateDropdown = this.page
            //     .getByRole(LocalsElements.stateField2nd.role, {name : LocalsElements.stateField2nd.name} )
                

            // await stateDropdown.scrollIntoViewIfNeeded();
            // await stateDropdown.click();
            // await this.page.waitForTimeout(150);

            // // Re-open dropdown if Radix closed it instantly
            // let expanded = await stateDropdown.getAttribute("aria-expanded");
            // if (expanded !== "true") {
            //     await stateDropdown.click();
            //     await this.page.waitForTimeout(150);
            // }

            // Select "Virginia" (or change to any state dynamically later)
            // const option = this.page.getByRole('option', { name: 'Virginia', exact: true });
            // await option.scrollIntoViewIfNeeded();
            // await option.click({ force: true });
            // await this.page.waitForTimeout(200);

            // ---- Postal Code ----
            const postalField = this.page.getByRole('textbox', { name: /[0-9]{5}/ });
            await postalField.fill('431513');
            await this.page.waitForTimeout(150);
        }
/// Restuarents specific 

        async selectDropdown(dropdownElement, optionText) {
            await this.page.getByRole(dropdownElement.role, { name: dropdownElement.name }).click();
            await this.page.getByRole('option', { name: optionText }).click();
        }
        
        async selectCuisine(value) {
            await this.page.getByRole(RestaurantsElements.primaryCuisineDropdown.role,
                { name: RestaurantsElements.primaryCuisineDropdown.name }).click();
            await this.page.getByRole('option', { name: value }).click();
        }
        async selectPricePoint(value) {
            await this.page.getByRole(RestaurantsElements.pricePointDropdown.role,
                { name: RestaurantsElements.pricePointDropdown.name }).click();
            await this.page.getByRole('option', { name: value }).click();
        }
        async selectDiningExperience(value) {
            await this.page.getByRole(RestaurantsElements.diningExperienceDropdown.role,
                { name: RestaurantsElements.diningExperienceDropdown.name }).click();
            await this.page.getByRole('option', { name: value }).click();
        }
        async selectServiceModel(value) {
            await this.page.getByRole(RestaurantsElements.serviceModelDropdown.role,
                { name: RestaurantsElements.serviceModelDropdown.name }).click();
            await this.page.getByRole('option', { name: value }).click();
        }
        async toggleAmenity(elementObj) {
            await this.page.getByRole(elementObj.role, { name: elementObj.name }).click();
        }
        async openMenuUpload() {
            await this.page.getByRole(RestaurantsElements.uploadMenuImagesButton.role,
                { name: RestaurantsElements.uploadMenuImagesButton.name }).click();
        }
        async selectRestaurantAmenities(amenitiesArray) {
            for (const amenity of amenitiesArray) {
                await this.page.getByRole('checkbox', { name: amenity }).click();
            }
        }
        async selectOutdoorAndPets(data) {
            await this.page.getByRole('button', { name: RestaurantsElements.outdoorPetsButton.name }).click();

            for (const amenity of data) {
                await this.page.getByRole('checkbox', { name: amenity }).click();
            }
        }
        async selectParkingAndArrival(data) {
            await this.page.getByRole('button', { name: RestaurantsElements.parkingArrivalButton.name }).click();

            for (const amenity of data) {
                await this.page.getByRole('checkbox', { name: amenity }).click();
            }
        }
        async selectServiceType(data) {
        for (const type of data) {
            await this.page.getByRole('checkbox', { name: type }).click();
        }
    }
        async uploadMenuImages(files) {
        await this.page.getByRole('button', { name: RestaurantsElements.uploadMenuImagesButton.name }).click();

        // expect files array: ["menu1.png", "menu2.jpg", ...]
        const input = await this.page.locator('input[type="file"]');
        await input.setInputFiles(files);
    }

}