import { AmenitiesElements } from '../elements/Amenities.elements';
import { LocalsPage } from './locals.page';
import { safeFill, closeBlockingOverlays } from '../helpers/shared';

export class AmenitiesPage {
    constructor(page) {
        this.page = page;
        // reuse LocalsPage for shared flows and helpers
        this.locals = new LocalsPage(page);
    }

    async goto() {
        // Navigate to the Local Business sign-up/login area
        await this.locals.goto();
    }

    async fillContactInformation(profileData) {
        // Delegates to LocalsPage implementation which already handles the contact/address flow
        await this.locals.fillContactInformation(profileData);
    }

    async fillAmenityDetails(profileData, amenityNumber = 1) {
        await this.locals.fillAmenityDetails(profileData, amenityNumber);
    }

    async addMoreAmenity() {
        await this.locals.addMoreAmenity();
    }

    async fillHoursRandomly() {
        await this.locals.fillHoursRandomly();
    }

    async uploadImages(filePaths = []) {
        // Attempts to click upload and set files if an <input type="file"> exists.
        try {
            await this.page.getByRole(AmenitiesElements.uploadImagesButton.role, { name: AmenitiesElements.uploadImagesButton.name }).click();
            await this.page.waitForTimeout(500);
        } catch (e) {
            // button may be non-interactive depending on UI; try dismissing overlays and retry
            await closeBlockingOverlays(this.page);
            try {
                await this.page.getByRole(AmenitiesElements.uploadImagesButton.role, { name: AmenitiesElements.uploadImagesButton.name }).click();
            } catch (e2) {
                // no-op
            }
        }

        // If a file input appears, set files
        try {
            const input = this.page.locator('input[type="file"]');
            if (await input.count() > 0 && filePaths.length > 0) {
                await input.setInputFiles(filePaths);
                await this.page.waitForTimeout(500);
            }
        } catch (e) {
            // ignore file input errors
        }
    }

    async saveProgress() {
        await this.locals.saveProgress();
    }

    async submitForReview() {
        await this.locals.submitForReview();
    }
}
