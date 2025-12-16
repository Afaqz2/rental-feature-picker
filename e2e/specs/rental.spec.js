import { test, expect } from '@playwright/test';
import { RentalPage } from '../pages/rental.page';
import { Homepage } from '../pages/homepage.page';
import { logins } from '../data/logins';
import { profiles } from '../data/profiles';

test.describe('Workflow 6: Rental Profile', () => { 
    test('Fill Rental profile', async ({ page }) => {
        const rentalPage = new RentalPage(page);
        test.slow();
        
        await rentalPage.goto();
        await rentalPage.signup(logins.rental1, "rentals");
        console.log('======Successfully Signed In ' + logins.rental1.email);

        await rentalPage.fillRentalBusinessInfo(profiles.tour1);
        await rentalPage.fillRentalPublicInfo(profiles.tour1);
        await rentalPage.fillRentalDetails();
        await rentalPage.fillRentalHours();

        await rentalPage.saveProgress();
        await rentalPage.submitForReviewBypassPayment();
    });

    test('Fill rentals profile (via amenity flow)', async ({ page }) => {
        const rentalPage = new RentalPage(page);
        const homepage = new Homepage(page);

        await homepage.goto();
        await rentalPage.login(logins.rental1);
        console.log('======Successfully Signed In ' + logins.rental1.email);
        
        await rentalPage.fillRentalBusinessInfo(profiles.rental1);
        await rentalPage.fillAmenityDetails(profiles.rental1, 1);
        await rentalPage.fillHoursofDetails(1);
        await rentalPage.saveProgress();
    });
});