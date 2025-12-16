import { LocalsPage } from './locals.page';
import { VenuesElements } from '../elements/Venues.elements';
import { LocalsElements } from '../elements/locals.elements';
import { Urls } from '../../urls';

export class VenuesPage extends LocalsPage {
    constructor(page) {
        super(page);
        this.page = page;
    }

    /**
     * Venues-only save wrapper.
     * Some venue dashboard flows can navigate/close the page during save.
     * We don't want to change `LocalsPage.saveProgress()` (shared by many workflows),
     * so we handle that edge case here.
     */
    async saveProgress() {
        if (this.page.isClosed()) return;
        try {
            await super.saveProgress();
        } catch (e) {
            if (this.page.isClosed()) return;
            throw e;
        }
    }

    /**
     * Venue-specific signup flow.
     * The venue flow navigates via the 'Event Venue' link and does not require selecting
     * the business type from the dropdown. This mirrors the recorded flow for venues.
     * @param {Object} credentials - { name, email, password }
     * @param {String} verificationCode - code to enter in verification modal (default '123456')
     */
    async signupVenue(credentials, verificationCode = '123456') {
        // Navigate using the Event Venue link (top nav)
        try {
            await this.page.getByRole('link', { name: 'Event Venue' }).click();
            await this.page.waitForTimeout(400);
        } catch (e) {
            // fallback: proceed without clicking if link not present
            console.warn('signupVenue: Event Venue link not found or clickable', e?.message || e);
        }

        // Click the Sign Up tab
        await this.page.getByRole(LocalsElements.signUpTab.role, { name: LocalsElements.signUpTab.name }).click();
        await this.page.waitForTimeout(400);

        // Fill Full Name
        if (credentials.name) {
            await this.page.getByRole(LocalsElements.fullNameInput.role, { name: LocalsElements.fullNameInput.name }).click();
            await this.page.waitForTimeout(200);
            await this.page.getByRole(LocalsElements.fullNameInput.role, { name: LocalsElements.fullNameInput.name }).fill(credentials.name);
            await this.page.waitForTimeout(300);
        }

        // Fill Email
        if (credentials.email) {
            await this.page.getByRole(LocalsElements.emailInput.role, { name: LocalsElements.emailInput.name }).click();
            await this.page.waitForTimeout(200);
            await this.page.getByRole(LocalsElements.emailInput.role, { name: LocalsElements.emailInput.name }).fill(credentials.email);
            await this.page.waitForTimeout(300);
        }

        // Fill Password
        if (credentials.password) {
            await this.page.getByRole(LocalsElements.passwordInput.role, { name: LocalsElements.passwordInput.name, exact: LocalsElements.passwordInput.exact }).click();
            await this.page.waitForTimeout(200);
            await this.page.getByRole(LocalsElements.passwordInput.role, { name: LocalsElements.passwordInput.name, exact: LocalsElements.passwordInput.exact }).fill(credentials.password);
            await this.page.waitForTimeout(300);

            // Confirm Password
            await this.page.getByRole(LocalsElements.confirmPasswordInput.role, { name: LocalsElements.confirmPasswordInput.name }).click();
            await this.page.waitForTimeout(200);
            await this.page.getByRole(LocalsElements.confirmPasswordInput.role, { name: LocalsElements.confirmPasswordInput.name }).fill(credentials.password);
            await this.page.waitForTimeout(300);
        }

        // Click Verify Email button
        await this.page.getByRole(LocalsElements.verifyEmailButton.role, { name: LocalsElements.verifyEmailButton.name }).click();
        await this.page.waitForTimeout(1500);

        // Fill verification code (modal) — try multiple strategies because venue flow UI varies
        try {
            // strategy A: role-based textbox with optional name
            const roleTextbox = this.page.getByRole(LocalsElements.verificationCodeInput.role);
            if (await roleTextbox.count() > 0) {
                await roleTextbox.first().waitFor({ state: 'visible', timeout: 10000 });
                await roleTextbox.first().click();
                await this.page.waitForTimeout(150);
                await roleTextbox.first().fill(verificationCode);
                await this.page.waitForTimeout(200);
                // try clicking verify
                try { await this.page.getByRole(LocalsElements.verifyCodeButton.role, { name: LocalsElements.verifyCodeButton.name }).click(); } catch (e) {}
            } else {
                // strategy B: click the container then fill the first textbox (recorded selector used by some flows)
                try {
                    const container = this.page.locator('.p-3.pt-0 > .space-y-4 > div').first();
                    if (await container.count() > 0) {
                        await container.click();
                        await this.page.waitForTimeout(200);
                        const anyTextbox = this.page.getByRole('textbox').first();
                        if (await anyTextbox.count() > 0) {
                            await anyTextbox.fill(verificationCode);
                            await this.page.waitForTimeout(200);
                            try { await this.page.getByRole(LocalsElements.verifyCodeButton.role, { name: LocalsElements.verifyCodeButton.name }).click(); } catch (e) {}
                        }
                    } else {
                        // strategy C: last-resort, grab first textbox on page
                        const firstTextbox = this.page.getByRole('textbox').first();
                        if (await firstTextbox.count() > 0) {
                            await firstTextbox.click();
                            await this.page.waitForTimeout(150);
                            await firstTextbox.fill(verificationCode);
                            await this.page.waitForTimeout(200);
                            try { await this.page.getByRole(LocalsElements.verifyCodeButton.role, { name: LocalsElements.verifyCodeButton.name }).click(); } catch (e) {}
                        }
                    }
                } catch (inner) {
                    console.warn('signupVenue: fallback verification attempts failed', inner?.message || inner);
                }
            }
            // brief pause after verification
            await this.page.waitForTimeout(800);
        } catch (e) {
            // non-fatal — allow signup to continue
            console.warn('signupVenue: verification step encountered error', e?.message || e);
        }

        // Scroll terms container and accept
        try {
            const termsContainer = this.page.locator(LocalsElements.termsScrollContainer);
            await termsContainer.waitFor({ state: 'visible', timeout: 10000 });
            await termsContainer.evaluate(el => { el.scrollTop = el.scrollHeight; });
            await this.page.waitForTimeout(800);
        } catch (e) {
            // ignore if not present
        }

        // Click Terms and Conditions checkbox and Complete Registration
        try {
            await this.page.getByRole(LocalsElements.termsCheckbox.role, { name: LocalsElements.termsCheckbox.name }).click();
            await this.page.waitForTimeout(300);
        } catch (e) {}

        await this.page.getByRole(LocalsElements.completeRegistrationButton.role, { name: LocalsElements.completeRegistrationButton.name }).click();
        await this.page.waitForTimeout(1500);
        // After registration, ensure we're on the Venues dashboard. Prefer waiting for a heading; otherwise navigate.
        try {
            await this.page.waitForTimeout(800);
            await this.page.getByRole('heading', { name: 'Event Venue Dashboard' }).waitFor({ state: 'visible', timeout: 10000 });
        } catch (e) {
            try {
                const dashboardUrl = `${Urls.homepage}Venues_DashboardNew`;
                await this.page.goto(dashboardUrl, { waitUntil: 'networkidle' });
                await this.page.getByRole('heading', { name: 'Event Venue Dashboard' }).waitFor({ state: 'visible', timeout: 10000 });
            } catch (inner) {
                console.warn('signupVenue: unable to reach Venues dashboard after signup', inner?.message || inner);
            }
        }
    }

    /**
     * Fill the main Venue details section using a data object.
     * Expected keys: venueTitle, venueType, shortDescription, overviewDescription, capacity
     */
    async fillVenueDetails(data = {}) {
        if (!data) return;

        if (data.venueTitle || data.title) {
            await this.fillField(VenuesElements.venueTitleInput, data.venueTitle || data.title);
            await this.page.waitForTimeout(300);
        }

        // Venue type selection (if provided) — prefer role-based combobox to avoid brittle CSS id waits
        if (data.venueType) {
            try {
                const combobox = this.page.getByRole('combobox', { name: /Venue Type/i });
                if (await combobox.count() > 0) {
                    await combobox.first().click();
                    await this.page.getByRole('option', { name: data.venueType }).click();
                } else if (VenuesElements.venueTypeSelector && VenuesElements.venueTypeSelector.selector) {
                    await this.page.locator(VenuesElements.venueTypeSelector.selector).click();
                    await this.page.waitForTimeout(200);
                    await this.page.getByRole('option', { name: data.venueType }).click();
                } else {
                    // last-resort: open first combobox
                    await this.page.getByRole('combobox').first().click();
                    await this.page.getByRole('option', { name: data.venueType }).click();
                }
                await this.page.waitForTimeout(300);
            } catch (e) {
                console.warn('fillVenueDetails: could not select venueType', e?.message || e);
            }
        }

        if (data.shortDescription) {
            try {
                await this.page.getByRole('textbox', { name: VenuesElements.shortTaglineInput.name }).fill(data.shortDescription);
                await this.page.waitForTimeout(200);
            } catch (e) {}
        }

        if (data.overviewDescription) {
            try {
                await this.page.getByRole('textbox', { name: VenuesElements.overviewDescriptionInput.name }).fill(data.overviewDescription);
                await this.page.waitForTimeout(200);
            } catch (e) {}
        }

        if (data.capacity) {
            try {
                await this.page.getByRole(VenuesElements.capacityInput.role, { name: VenuesElements.capacityInput.name }).click();
                await this.page.waitForTimeout(150);
                await this.page.getByRole(VenuesElements.capacityInput.role, { name: VenuesElements.capacityInput.name }).fill(String(data.capacity));
                await this.page.waitForTimeout(200);
            } catch (e) {}
        }
    }

    /**
     * Fill public-facing contact & location details for a Venue.
     * Reuses `fillPublicInfo` from LocalsPage for address and adds public phone/email.
     */
    async fillPublicDetails(data = {}) {
        const contact = data.contactInformation || data;

        try {
            await this.fillPublicInfo({ contactInformation: contact });
            await this.page.waitForTimeout(300);
        } catch (e) {}

        const phone = data.publicPhone || contact.phoneNumber || contact.phone || data.phone;
        const email = data.publicEmail || contact.emailAddress || contact.email || data.email;

        if (phone) {
            try {
                await this.page.getByRole('textbox', { name: VenuesElements.publicPhoneInput.name }).click();
                await this.page.waitForTimeout(120);
                await this.page.getByRole('textbox', { name: VenuesElements.publicPhoneInput.name }).fill(String(phone));
                await this.page.waitForTimeout(200);
            } catch (e) {
                console.warn('fillPublicDetails: public phone input not found');
            }
        }

        if (email) {
            try {
                await this.page.getByRole('textbox', { name: VenuesElements.publicEmailInput.name }).click();
                await this.page.waitForTimeout(120);
                await this.page.getByRole('textbox', { name: VenuesElements.publicEmailInput.name }).fill(String(email));
                await this.page.waitForTimeout(200);
            } catch (e) {
                console.warn('fillPublicDetails: public email input not found');
            }
        }
    }

    /**
     * Add a special event using a simplified set of fields.
     * eventData: { title, type, ageRestriction, location, description }
     */
    async addSpecialEvent(eventData = {}) {
        // Convenience wrapper: create an event and optionally fill details + tickets.
        const idx = await this.createSpecialEvent();
        // if (eventData && Object.keys(eventData).length > 0) {
            // await this.fillEventDetails(idx, eventData).catch(() => {});
            // await this.fillEventTickets(idx, eventData).catch(() => {});
            // Optionally add one schedule date or itinerary if provided
            // if (eventData.date || eventData.startTime || eventData.endTime) {
            //     await this.addEventDate(idx, { date: eventData.date, startTime: eventData.startTime, endTime: eventData.endTime }).catch(() => {});
            // }
            // if (eventData.itinerary && Array.isArray(eventData.itinerary)) {
            //     for (const item of eventData.itinerary) {
            //         await this.addItineraryItem(idx, item).catch(() => {});
            //     }
            // }
        // }
        // return idx;
    }

    // Return locator for event containers (those that contain the event title input)
    getEventContainers() {
        const titleInputLocator = this.page.getByRole('textbox', { name: 'e.g., Summer Concert Series' });
        return this.page.locator('div', { has: titleInputLocator });
    }

    async getEventCount() {
        return await this.getEventContainers().count();
    }

    // Create a new special event and return its index (0-based)
    async createSpecialEvent() {
        const addBtn = this.page.getByRole('button', { name: /Add Special Event/i }).first();
        const before = await this.getEventCount();
        await addBtn.click();
        // wait up to 5s for new container
        for (let i = 0; i < 50; i++) {
            const after = await this.getEventCount();
            if (after > before) return after - 1;
            await this.page.waitForTimeout(100);
        }
        return Math.max(0, before);
    }

    getEventContainerByIndex(index) {
        return this.getEventContainers().nth(index);
    }

    /**
     * Resolve which event container to use.
     * You can target by:
     *  - number: 1-based (Event 1, Event 2, ...)
     *  - title: string in the event accordion header
     *  - label: exact button text like "Event 2"
     */
    async getEventContainer(target = {}) {
        if (target === null || target === undefined) {
            return this.getEventContainerByIndex(0);
        }

        // Allow passing just a number directly
        if (typeof target === 'number') {
            return this.getEventContainerByIndex(Math.max(0, target - 1));
        }

        const { number, title, label } = target;

        if (typeof number === 'number') {
            return this.getEventContainerByIndex(Math.max(0, number - 1));
        }

        // If the UI shows an accordion header that contains the title, prefer that.
        // (Opening is best-effort; scoping is via the event container list.)
        if (title) {
            const header = this.page.locator('div').filter({ hasText: new RegExp(`^Event\\s+\\d+:\\s+${this._escapeRegExp(String(title))}$`) }).first();
            if (await header.count().catch(() => 0) > 0) {
                await header.scrollIntoViewIfNeeded().catch(() => {});
                await header.click().catch(() => {});
            }
            return this.getEventContainers().first();
        }

        if (label) {
            const btn = this.page.getByRole('button', { name: String(label) }).first();
            if (await btn.count().catch(() => 0) > 0) {
                await btn.scrollIntoViewIfNeeded().catch(() => {});
                await btn.click().catch(() => {});
            }
            return this.getEventContainers().first();
        }

        return this.getEventContainerByIndex(0);
    }

    _escapeRegExp(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    /**
     * Public API:
     *  - target: { number?: 1-based, title?: string, label?: string } OR just a number
     *  - data: all values are strings
     */
    async addEventDetailsFor(target, data = {}) {
        const container = await this.getEventContainer(target);

        // Ensure we're in the Event Details area (recorded flow clicks a tab/heading)
        try {
            await this.page.getByText('Event Details').first().click({ timeout: 2000 });
        } catch (e) {
            // ignore if the UI doesn't have a separate tab
        }

        await this._fillEventDetailsInContainer(container, data);
    }

    // Alias for readability in specs
    async fillEventDetailsFor(target, data = {}) {
        await this.addEventDetailsFor(target, data);
    }

    async _fillEventDetailsInContainer(container, data = {}) {
        const title = data.title ?? data.eventName;
        const type = data.type ?? data.eventType;
        const ageRestriction = data.ageRestriction ?? data.age;
        const location = data.location ?? data.venueLocation;
        const description = data.description ?? data.details;

        if (title) {
            const titleField = container.getByRole('textbox', { name: 'e.g., Summer Concert Series' });
            await this._safeFill(titleField, title);
        }
        if (type) {
            try {
                // Radix Select: the trigger is a button[role=combobox] and the text "Select type"
                // is inside a span with pointer-events none. So filter by *having* that span.
                const typeTrigger = container
                    .locator('button[role="combobox"]', { has: this.page.locator('span', { hasText: /^Select type$/ }) })
                    .first();

                const fallback = container.getByRole('combobox').first();
                const trigger = (await typeTrigger.count()) > 0 ? typeTrigger : fallback;

                await trigger.scrollIntoViewIfNeeded();
                await trigger.click();

                // Wait for the listbox to open (aria-controls points at it)
                const listboxId = await trigger.getAttribute('aria-controls');
                const listbox = listboxId ? this.page.locator(`#${listboxId}[role="listbox"]`) : this.page.getByRole('listbox');
                await listbox.waitFor({ state: 'visible', timeout: 5000 });

                await listbox.getByRole('option', { name: String(type) }).click();
            } catch (e) {}
        }
        if (ageRestriction) {
            try {
                // Same Radix pattern for age
                const ageTrigger = container
                    .locator('button[role="combobox"]', { has: this.page.locator('span', { hasText: /Select age/i }) })
                    .first();

                const fallback = container.getByRole('combobox').nth(1);
                const trigger = (await ageTrigger.count()) > 0 ? ageTrigger : fallback;

                await trigger.scrollIntoViewIfNeeded();
                await trigger.click();

                const listboxId = await trigger.getAttribute('aria-controls');
                const listbox = listboxId ? this.page.locator(`#${listboxId}[role="listbox"]`) : this.page.getByRole('listbox');
                await listbox.waitFor({ state: 'visible', timeout: 5000 });

                await listbox.getByRole('option', { name: String(ageRestriction) }).click();
            } catch (e) {}
        }
        if (location) {
            const locField = container.getByRole('textbox', { name: 'e.g., Main Stage' });
            await this._safeFill(locField, location);
        }
        if (description) {
            const descField = container.getByRole('textbox', { name: 'Describe this special event...' });
            await this._safeFill(descField, description);
        }
    }

    // small reusable safe fill used across event helpers
    async _safeFill(locator, value, timeout = 5000) {
        try {
            await locator.waitFor({ state: 'visible', timeout });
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
     * Fill event details for an event at a given index.
     * index: 0-based index of the event container
     * eventData: { title, type, ageRestriction, location, description }
     */
    async fillEventDetails(index, eventData = {}) {
        const container = this.getEventContainerByIndex(index);
        await this._fillEventDetailsInContainer(container, eventData);
    }

    /**
     * Fill ticket-related fields for an event at index.
     * ticketData: { price, availability, link }
     */
    async fillEventTickets(index, ticketData = {}) {
        const container = this.getEventContainerByIndex(index);
        if (ticketData.price) {
            const priceField = container.getByRole('textbox', { name: 'e.g., $15 adv / $20 door' });
            await this._safeFill(priceField, ticketData.price);
        }
        if (ticketData.availability) {
            try {
                const availCombobox = container.getByRole('combobox').nth(2);
                await availCombobox.click();
                await this.page.getByRole('option', { name: ticketData.availability }).click();
            } catch (e) {}
        }
        if (ticketData.link) {
            const linkField = container.getByRole('textbox', { name: 'https://tickets.example.com' });
            await this._safeFill(linkField, ticketData.link);
        }
    }

    /**
     * Add a schedule date to the event at index. dateData: { date, startTime, endTime }
     */
    async addEventDate(index, dateData = {}) {
        const container = this.getEventContainerByIndex(index);
        const addDateBtn = container.getByRole('button', { name: 'Add Date' }).first();
        const beforeDates = await container.locator('input[type="date"]').count();
        await addDateBtn.click();
        // wait for new date input
        for (let i = 0; i < 40; i++) {
            const afterDates = await container.locator('input[type="date"]').count();
            if (afterDates > beforeDates) break;
            await this.page.waitForTimeout(100);
        }
        const dateInputs = container.locator('input[type="date"]');
        const timeInputs = container.locator('input[type="time"]');
        const dcount = await dateInputs.count();
        const tcount = await timeInputs.count();
        if (dateData.date && dcount > 0) {
            await dateInputs.nth(dcount - 1).fill(dateData.date);
        }
        if (dateData.startTime && tcount > 0) {
            // assume start is second-last if pairs
            await timeInputs.nth(Math.max(0, tcount - 2)).fill(dateData.startTime);
        }
        if (dateData.endTime && tcount > 0) {
            await timeInputs.nth(tcount - 1).fill(dateData.endTime);
        }
    }

    /**
     * Add an itinerary item to the event at index. itemData: { time, description }
     */
    async addItineraryItem(index, itemData = {}) {
        const container = this.getEventContainerByIndex(index);
        const addItemBtn = container.getByRole('button', { name: 'Add Item' }).first();
        const before = await container.getByRole('textbox').count();
        await addItemBtn.click();
        // wait for new input (best-effort)
        await this.page.waitForTimeout(200);
        // Try to fill the last textbox that matches itinerary description placeholder
        try {
            const descInputs = container.getByRole('textbox').filter({ hasText: 'Doors open' });
            if (await descInputs.count() > 0) {
                await this._safeFill(descInputs.nth((await descInputs.count()) - 1), itemData.description || '');
            } else {
                // fallback: fill last textbox
                const allText = container.getByRole('textbox');
                if (await allText.count() > 0) {
                    await this._safeFill(allText.nth((await allText.count()) - 1), itemData.description || '');
                }
            }
            if (itemData.time) {
                const timeInputs = container.locator('input[type="time"]');
                if (await timeInputs.count() > 0) {
                    await timeInputs.nth((await timeInputs.count()) - 1).fill(itemData.time);
                }
            }
        } catch (e) {
            // ignore
        }
    }

    /*
     * Thin wrappers requested by the user
     */
    // Just click the Add Special Event button (do nothing else)
    async clickAddSpecialEvent() {
        const addBtn = this.page.getByRole('button', { name: /Add Special Event/i }).first();
        await addBtn.click();
        await this.page.waitForTimeout(150);
    }

    // Add event details: title, type, ageRestriction, location, description
    async addEventDetails(index, { title, type, ageRestriction, location, description } = {}) {
        // reuse fillEventDetails for consistent behavior
        await this.fillEventDetails(index, { title, type, ageRestriction, location, description });
    }

    // Add event tickets: price, availability, link
    async addEventTickets(index, { price, availability, link } = {}) {
        await this.fillEventTickets(index, { price, availability, link });
    }

    // Click Add Date (schedule) for event at index - does not fill anything
    async clickAddScheduleItem(index) {
        const container = this.getEventContainerByIndex(index);
        const addDateBtn = container.getByRole('button', { name: 'Add Date' }).first();
        await addDateBtn.click();
        await this.page.waitForTimeout(120);
    }

    // Fill schedule item for event at index. dateIndex is 0-based; if omitted, fills the last added date
    async fillScheduleItem(index, { date, startTime, endTime }, dateIndex = null) {
        const container = this.getEventContainerByIndex(index);
        const dateInputs = container.locator('input[type="date"]');
        const timeInputs = container.locator('input[type="time"]');
        const dcount = await dateInputs.count();
        const tcount = await timeInputs.count();
        const di = (dateIndex === null) ? Math.max(0, dcount - 1) : dateIndex;
        if (date && dcount > 0) await dateInputs.nth(di).fill(date);
        if (startTime && tcount > 0) await timeInputs.nth(Math.max(0, tcount - 2)).fill(startTime);
        if (endTime && tcount > 0) await timeInputs.nth(tcount - 1).fill(endTime);
        await this.page.waitForTimeout(150);
    }

    // Click Add Item (itinerary) for event at index
    async clickAddItineraryItem(index) {
        const container = this.getEventContainerByIndex(index);
        const addItemBtn = container.getByRole('button', { name: 'Add Item' }).first();
        await addItemBtn.click();
        await this.page.waitForTimeout(120);
    }

    // Fill itinerary description for the latest itinerary item of the event (user passes only description)
    async fillItineraryDescription(index, description) {
        const container = this.getEventContainerByIndex(index);
        // Find description inputs for itinerary: fallback to last textbox inside itinerary area
        try {
            const descInputs = container.getByRole('textbox').filter({ hasText: 'Doors open' });
            if (await descInputs.count() > 0) {
                await this._safeFill(descInputs.nth((await descInputs.count()) - 1), description);
                return;
            }
        } catch (e) {
            // ignore
        }
        const allText = container.getByRole('textbox');
        const count = await allText.count();
        if (count > 0) {
            await this._safeFill(allText.nth(count - 1), description);
        }
    }

    /**
     * Toggle reservations and set average cost (if applicable)
     * opts: { enabled: boolean, averageCost: number }
     */
    async setReservationInfo(opts = {}) {
        const { enabled, averageCost } = opts;
        try {
            // try to find a reservations-related checkbox by text
            const checkbox = this.page.getByRole('checkbox', { name: /reservations?/i });
            if (await checkbox.count() > 0) {
                const first = checkbox.first();
                // if enabled true and not checked -> click; if false and checked -> click (but default behavior might differ)
                try {
                    const checked = await first.isChecked();
                    if (enabled === true && !checked) await first.click();
                    if (enabled === false && checked) await first.click();
                } catch (e) {
                    // fallback: just click when enabled
                    if (enabled) await first.click();
                }
                await this.page.waitForTimeout(200);
            }
        } catch (e) {}

        if (averageCost !== undefined && averageCost !== null) {
            try {
                // try common cost input placeholder
                const costInput = this.page.getByRole('textbox', { name: /cost|price|average/i }).first();
                if (await costInput.count() > 0) {
                    await costInput.click();
                    await this.page.waitForTimeout(80);
                    await costInput.fill(String(averageCost));
                    await this.page.waitForTimeout(120);
                }
            } catch (e) {}
        }
    }
}

export default VenuesPage;