import { LocalsPage } from './locals.page';
import { AttractionsElements } from '../elements/Attractions.elements';

export class AttractionsPage extends LocalsPage {
    constructor(page) {
        super(page);
        this.page = page;
    }

    /**
     * Fill business information section for attractions
     */
    async fillAttractionBusinessInfo(profileData) {
        await this.fillBusinessInfo(profileData);
    }

    /**
     * Fill public information and location for attractions
     */
    async fillAttractionPublicInfo(profileData) {
        await this.fillPublicInfo(profileData);
    }

    /**
     * Fill attraction details (name and tagline)
     */
    async fillAttractionDetails(profileData) {
        // Use the known section container selector from elements (more stable than data-test-id)
        try {
            await this.page.locator(AttractionsElements.attractionDetailsDiv).first().waitFor({ state: 'visible', timeout: 15000 });
            await this.page.locator(AttractionsElements.attractionDetailsDiv).first().scrollIntoViewIfNeeded();
        } catch (e) {
            // non-fatal; continue and try filling fields directly
        }
        
        const details = profileData.attractionDetails;
        
        // Attraction Name
        if (details.attractionName) {
            await this.fillField(AttractionsElements.attractionNameField, details.attractionName);
        }
        
        // Short Tagline
        if (details.shortTagline) {
            await this.fillField(AttractionsElements.shortTaglineField, details.shortTagline);
        }
    }

    /**
     * Fill pricing and admissions for attractions
     */
    async fillAttractionPricing(pricingData) {
        await this.page.waitForTimeout(500);
        
        // Adult Admission
        if (pricingData.adultAdmission) {
            await this.fillField(AttractionsElements.adultAdmissionField, pricingData.adultAdmission);
        }
        
        // Child Admission (0-5)
        if (pricingData.childAdmission) {
            await this.fillField(AttractionsElements.childAdmissionField, pricingData.childAdmission);
        }
        
        // Senior Admission
        if (pricingData.seniorAdmission) {
            await this.fillField(AttractionsElements.seniorAdmissionField, pricingData.seniorAdmission);
        }
        
        // Kids 6-12 Admission
        if (pricingData.kids6to12Admission) {
            await this.fillField(AttractionsElements.kids6to12AdmissionField, pricingData.kids6to12Admission);
        }
        
        // Kids under 5 free checkbox
        if (pricingData.kidsUnder5Free) {
            await this.page.getByRole(AttractionsElements.kidsUnder5FreeCheckbox.role, { name: AttractionsElements.kidsUnder5FreeCheckbox.name }).click();
            await this.page.waitForTimeout(500);
        }
        
        // Express Pass
        if (pricingData.expressPass) {
            await this.fillField(AttractionsElements.expressPassField, pricingData.expressPass);
        }
        
        // VIP Basic Package
        if (pricingData.vipBasicPackage) {
            await this.fillField(AttractionsElements.vipBasicPackageField, pricingData.vipBasicPackage);
        }
    }

    /**
     * Fill attraction discounts
     */
    async fillAttractionDiscounts(discountsData) {
        await super.fillDiscounts(discountsData);
    }

    /**
     * Fill attraction overview and highlights
     */
    async fillAttractionOverview(overviewData) {
        await super.fillAttractionOverview(overviewData);
    }

    /**
     * Select three random activities for the attraction
     */
    async selectThreeRandomActivities() {
        await super.selectThreeRandomActivities();
    }

    /**
     * Select a random attraction type
     */
    async selectRandomAttractionType() {
        await super.selectRandomAttractionType();
    }

    /**
     * Select a random primary category
     */
    async selectRandomPrimaryCategory() {
        await super.selectRandomPrimaryCategory();
    }

    /**
     * Select a random duration for the attraction
     */
    async selectRandomDuration() {
        await super.selectRandomDuration();
    }

    /**
     * Set a random participant capacity
     */
    async setRandomCapacity() {
        await super.setRandomCapacity();
    }

    /**
     * Fill attraction hours randomly (alias for fillHoursRandomly)
     */
    async fillAttractionHours() {
        await super.fillHoursRandomly();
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
