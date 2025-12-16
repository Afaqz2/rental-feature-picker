import { LocalsPage } from './locals.page';
import { RentalElements } from '../elements/Rental.elements';

export class RentalPage extends LocalsPage {
    constructor(page) {
        super(page);
        this.page = page;
    }

    /**
     * Fill business information for rental business
     */
    async fillRentalBusinessInfo(profileData) {
        await this.fillBusinessInfo(profileData);
    }

    /**
     * Fill public information and location for rental business
     */
    async fillRentalPublicInfo(profileData) {
        await this.fillPublicInfo(profileData);
    }

    /**
     * Fill rental-specific details (rental items, delivery options, etc.)
     */
    async fillRentalDetails() {
        await super.fillRentalDetails();
    }

    /**
     * Fill hours of operation randomly
     */
    async fillRentalHours() {
        await this.fillHoursRandomly();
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
