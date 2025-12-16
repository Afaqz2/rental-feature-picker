import { LocalsPage } from './locals.page';
import { TravelElements } from '../elements/Travel.elements';

export class TravelPage extends LocalsPage {
    constructor(page) {
        super(page);
        this.page = page;
    }

    /**
     * Fill business information for travel/tour business
     */
    async fillTravelBusinessInfo(profileData) {
        await this.fillBusinessInfo(profileData);
    }

    /**
     * Fill public information and location for travel business
     */
    async fillTravelPublicInfo(profileData) {
        await this.fillPublicInfo(profileData);
    }

    /**
     * Fill hours of operation randomly
     */
    async fillTravelHours() {
        await this.fillHoursRandomly();
    }

    /**
     * Fill special discounts for travel services
     */
    async fillTravelDiscounts(discountsData) {
        // Travel discounts UI differs: it uses a "Special Discounts" section
        // with a "Configure special discounts" action, then plain checkbox toggles.
        await this.page.locator('div').filter({ hasText: /^Special Discounts$/ }).first().click();
        await this.page.locator('div').filter({ hasText: 'Configure special discounts' }).first().click();

        // Recorded flow: just click relevant checkboxes (percentage input isn't required for our flow)
        if (discountsData?.seniors) {
            await this.page.getByRole('checkbox', { name: 'Seniors (65+)' }).click();
        }
        if (discountsData?.activeMilitary) {
            await this.page.getByRole('checkbox', { name: 'Active Military' }).click();
        }
        if (discountsData?.students) {
            await this.page.getByRole('checkbox', { name: 'Students' }).click();
        }
    }

    /**
     * Save progress on the form
     */
    async saveProgress() {
        await super.saveProgress();
    }

    /**
     * Submit for review bypassing payment
     */
    async submitForReviewBypassPayment() {
        await super.submitForReviewBypassPayment();
    }
}
