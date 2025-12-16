import { LocalsPage } from './locals.page';
import { ActivitiesElements } from '../elements/Activities.elements';

export class ActivitiesPage extends LocalsPage {
    constructor(page) {
        super(page);
        this.page = page;
    }

    // Select activity type by visible option text
    async selectActivityType(optionText) {
        if (ActivitiesElements.activityTypeSelector && ActivitiesElements.activityTypeSelector.selector) {
            await this.page.locator(ActivitiesElements.activityTypeSelector.selector).click();
        } else {
            // fallback to role-based click
            await this.page.getByRole('combobox', { name: 'Activity Type' }).click();
        }
        await this.page.getByRole('option', { name: optionText }).click();
        // small pause after selecting an option to allow UI to settle
        await this.page.waitForTimeout(400);
    }

    // Select primary category by visible option text
    async selectPrimaryCategory(optionText) {
        if (ActivitiesElements.primaryCategorySelector && ActivitiesElements.primaryCategorySelector.selector) {
            await this.page.locator(ActivitiesElements.primaryCategorySelector.selector).click();
        } else {
            await this.page.getByRole('combobox', { name: 'Primary Category' }).click();
        }
    await this.page.getByRole('option', { name: optionText }).click();
    // small pause after selecting an option to allow UI to settle
    await this.page.waitForTimeout(400);

        // If 'Other' is selected, the "Describe your primary category" textbox appears.
        if (optionText === 'Other') {
            try {
                // wait briefly for the describe input to appear
                await this.page.getByRole('textbox', { name: ActivitiesElements.describePrimaryCategoryInput.name }).waitFor({ state: 'visible', timeout: 10000 });
                // small pause to allow input to render fully
                await this.page.waitForTimeout(300);
            } catch (err) {
                // it's okay if it doesn't appear immediately; callers should handle missing field
                console.warn('selectPrimaryCategory: describe input did not appear after selecting Other');
            }
            return true;
        }

        return false;
    }

    // Generic checkbox toggler: accept label string and try multiple strategies
    // Returns true if clicked, false if not found
    async toggleCheckboxByLabel(label) {
        if (!label) return false;

        // 1) Prefer role-based query
        try {
            const checkbox = this.page.getByRole('checkbox', { name: label });
            if (await checkbox.count() > 0) {
                const box = checkbox.first();
                // Try common checked indicators
                const dataState = await box.getAttribute('data-state');
                if (dataState === 'checked') return true;
                try {
                    if (await box.isChecked()) return true;
                } catch (e) {
                    // not an input element with isChecked
                }
                    await box.scrollIntoViewIfNeeded();
                    // brief pause before clicking checkbox
                    await this.page.waitForTimeout(200);
                    await box.click();
                    // brief pause after clicking
                    await this.page.waitForTimeout(250);
                    return true;
            }
        } catch (err) {
            // continue to other strategies
        }

        // 2) Check for known selector-based mappings in ActivitiesElements
        const selectorMap = {
            'families': ActivitiesElements.audienceFamiliesBtn,
            'audience-families': ActivitiesElements.audienceFamiliesBtn,
            'couples': ActivitiesElements.audienceCouplesBtn,
            'audience-couples': ActivitiesElements.audienceCouplesBtn,
            'solo-travelers': ActivitiesElements.audienceSoloTravelersBtn,
            'audience-solo-travelers': ActivitiesElements.audienceSoloTravelersBtn,
        };

        const key = String(label).toLowerCase();
        if (selectorMap[key] && selectorMap[key].selector) {
            const loc = this.page.locator(selectorMap[key].selector);
            if (await loc.count() > 0) {
                // check data-state or checked
                const dataState = await loc.first().getAttribute('data-state');
                if (dataState === 'checked') return true;
                try {
                    if (await loc.first().isChecked()) return true;
                } catch (e) {}
                await loc.first().scrollIntoViewIfNeeded();
                await this.page.waitForTimeout(200);
                await loc.first().click();
                await this.page.waitForTimeout(250);
                return true;
            }
        }

        // 3) Last resort: try locating a label text wrapper and find a checkbox inside
        const wrapper = this.page.locator('div').filter({ hasText: label }).first();
        if (await wrapper.count() > 0) {
            const innerCheckbox = wrapper.getByRole('checkbox').first();
            if (await innerCheckbox.count() > 0) {
                const dataState = await innerCheckbox.getAttribute('data-state');
                if (dataState === 'checked') return true;
                try {
                    if (await innerCheckbox.isChecked()) return true;
                } catch (e) {}
                await innerCheckbox.scrollIntoViewIfNeeded();
                await this.page.waitForTimeout(200);
                await innerCheckbox.click();
                await this.page.waitForTimeout(250);
                return true;
            }
        }

        console.warn(`toggleCheckboxByLabel: no unique locator found for label: ${label}`);
        return false;
    }

    // Helper wrappers for audience buttons (IDs present)
    async selectAudienceFamilies() {
        if (ActivitiesElements.audienceFamiliesBtn.selector) {
            const loc = this.page.locator(ActivitiesElements.audienceFamiliesBtn.selector);
            await loc.waitFor({ state: 'visible', timeout: 10000 });
            await loc.click();
            await this.page.waitForTimeout(150);
        }
    }

    async selectAudienceCouples() {
        if (ActivitiesElements.audienceCouplesBtn.selector) {
            const loc = this.page.locator(ActivitiesElements.audienceCouplesBtn.selector);
            await loc.waitFor({ state: 'visible', timeout: 10000 });
            await loc.click();
            await this.page.waitForTimeout(150);
        }
    }

    async selectAudienceSoloTravelers() {
        if (ActivitiesElements.audienceSoloTravelersBtn.selector) {
            const loc = this.page.locator(ActivitiesElements.audienceSoloTravelersBtn.selector);
            await loc.waitFor({ state: 'visible', timeout: 10000 });
            await loc.click();
            await this.page.waitForTimeout(150);
        }
    }

    // Fill highlights array (up to 3)
    async fillHighlights(highlights = []) {
        if (highlights[0]) { await this.page.getByRole('textbox', { name: ActivitiesElements.highlight1Input.name }).fill(highlights[0]); await this.page.waitForTimeout(200); }
        if (highlights[1]) { await this.page.getByRole('textbox', { name: ActivitiesElements.highlight2Input.name }).fill(highlights[1]); await this.page.waitForTimeout(200); }
        if (highlights[2]) { await this.page.getByRole('textbox', { name: ActivitiesElements.highlight3Input.name }).fill(highlights[2]); await this.page.waitForTimeout(200); }
    }

    // Add campaign helper: fills name, status, headline and uploads files if provided
    async addCampaign({ name, statusOption, headline, files = [] } = {}) {
        await this.page.getByRole(ActivitiesElements.addCampaignButton.role, { name: ActivitiesElements.addCampaignButton.name }).click();

        if (name) {
            await this.page.getByRole(ActivitiesElements.campaignNameInput.role, { name: ActivitiesElements.campaignNameInput.name }).fill(name);
            await this.page.waitForTimeout(250);
        }

        if (statusOption) {
            // try to click a combobox option matching statusOption
            try {
                await this.page.getByRole('combobox').filter({ hasText: statusOption }).click();
                await this.page.waitForTimeout(200);
                await this.page.getByRole('option', { name: statusOption }).click();
                await this.page.waitForTimeout(300);
            } catch (err) {
                console.warn('addCampaign: unable to select status via combobox filter, skipping status select');
            }
        }

        if (headline) {
            await this.page.getByPlaceholder(ActivitiesElements.campaignHeadlinePlaceholder.placeholder).fill(headline);
            await this.page.waitForTimeout(250);
        }

        if (files.length > 0) {
            // Prefer file input inside campaign upload area
            const uploadArea = this.page.locator(ActivitiesElements.campaignUploadArea.selector).first();
            const input = uploadArea.locator('input[type="file"]');
            if (await input.count() > 0) {
                await input.setInputFiles(files);
            } else {
                // fallback to recorded nth(4) approach if no input found
                console.warn('addCampaign: campaign upload input not found inside upload area — falling back to nth(4) locator (fragile)');
                const fallback = this.page.locator('div').filter({ hasText: 'Click to upload campaign' }).nth(4);
                await fallback.click();
                const fallbackInput = this.page.locator('input[type="file"]').first();
                await fallbackInput.setInputFiles(files);
            }
        }

        // Try to close any open combobox/dropdown and stabilize the UI before returning
        try {
            await this.page.keyboard.press('Escape');
            await this.page.waitForTimeout(300);
        } catch (e) {
            // non-fatal
        }
    }

    // Fill the main activity section using profile-like data
    async fillActivityDetails(data = {}) {
        // Title
        if (data.title) {
            await this.fillField(ActivitiesElements.activityTitleInput, data.title);
        }

        // Activity type
        if (data.activityType) {
            await this.selectActivityType(data.activityType);
        }

        // Primary category — only fill the "Describe your primary category" field when 'Other' is selected
        let primaryIsOther = false;
        if (data.primaryCategory) {
            primaryIsOther = await this.selectPrimaryCategory(data.primaryCategory);
        }

        // description / public contact — only fill describePrimaryCategory if the primary category was 'Other'
        if (primaryIsOther && data.describePrimaryCategory) {
            const describeLocator = this.page.getByRole('textbox', { name: ActivitiesElements.describePrimaryCategoryInput.name });
            if (await describeLocator.count() > 0) {
                await describeLocator.fill(data.describePrimaryCategory);
            } else {
                console.warn('fillActivityDetails: describePrimaryCategory input not found after selecting Other');
            }
        }
        if (data.publicPhone) await this.page.getByRole('textbox', { name: ActivitiesElements.publicPhoneInput.name }).fill(data.publicPhone);
        if (data.publicEmail) await this.page.getByRole('textbox', { name: ActivitiesElements.publicEmailInput.name }).fill(data.publicEmail);
        if (data.shortDescription) await this.page.getByRole('textbox', { name: ActivitiesElements.shortDescriptionInput.name }).fill(data.shortDescription);
        if (data.detailedDescription) await this.page.getByRole('textbox', { name: ActivitiesElements.detailedDescriptionInput.name }).fill(data.detailedDescription);

        // highlights
        if (Array.isArray(data.highlights)) await this.fillHighlights(data.highlights);

        // amenities / inclusions
        if (Array.isArray(data.amenities)) {
            for (const amenity of data.amenities) {
                await this.toggleCheckboxByLabel(amenity);
            }
        }
    }

    /**
     * Fill public-facing contact & location details.
     * Accepts either a profile-like object (with contactInformation) or a flat object
     * with publicPhone/publicEmail and address fields.
     */
    async fillPublicDetails(data = {}) {
        // If caller passed a profile wrapper, standardize to inner contact info
        const contact = data.contactInformation || data;

        // Fill address using the inherited helper
        try {
            await this.fillPublicInfo({ contactInformation: contact });
            await this.page.waitForTimeout(300);
        } catch (e) {
            // non-fatal
        }

        // Determine phone/email from common keys
        const phone = data.publicPhone || contact.phoneNumber || contact.phone || data.phone;
        const email = data.publicEmail || contact.emailAddress || contact.email || data.email;

        if (phone) {
            try {
                await this.page.getByRole('textbox', { name: ActivitiesElements.publicPhoneInput.name }).click();
                await this.page.waitForTimeout(150);
                await this.page.getByRole('textbox', { name: ActivitiesElements.publicPhoneInput.name }).fill(String(phone));
                await this.page.waitForTimeout(200);
            } catch (e) {
                console.warn('fillPublicDetails: public phone input not found', e?.message || e);
            }
        }

        if (email) {
            try {
                await this.page.getByRole('textbox', { name: ActivitiesElements.publicEmailInput.name }).click();
                await this.page.waitForTimeout(150);
                await this.page.getByRole('textbox', { name: ActivitiesElements.publicEmailInput.name }).fill(String(email));
                await this.page.waitForTimeout(200);
            } catch (e) {
                console.warn('fillPublicDetails: public email input not found', e?.message || e);
            }
        }
    }
}

export default ActivitiesPage;
