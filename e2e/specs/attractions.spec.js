import { test, expect } from '@playwright/test';
import { AttractionsPage } from '../pages/attractions.page';
import { Homepage } from '../pages/homepage.page';
import { logins } from '../data/logins';
import { profiles } from '../data/profiles';

test.describe('Workflow 4: Attractions Profile', () => { 
    test('Fill attraction profile', async ({ page }) => {
        const homepage = new Homepage(page);
        const attractionsPage = new AttractionsPage(page);
        test.slow();
        
        await homepage.goto();
        await attractionsPage.login(logins.attraction1);
        console.log('======Successfully Signed In ' + logins.attraction1.email);

        // Fill business information
        await attractionsPage.fillAttractionBusinessInfo(profiles.attraction1);
        
        // Fill public information & location
        await attractionsPage.fillAttractionPublicInfo(profiles.attraction1);
        
        // Fill attraction details
        await attractionsPage.fillAttractionDetails(profiles.attraction1);
        await attractionsPage.selectRandomAttractionType()
        // Fill pricing & admissions
        await attractionsPage.fillAttractionPricing(profiles.attraction1.pricing);

        // Fill discounts
        await attractionsPage.fillAttractionDiscounts(profiles.attraction1.discounts);
        
        // Fill overview & highlights
        await attractionsPage.fillAttractionOverview(profiles.attraction1.overview);
        
        await attractionsPage.selectThreeRandomActivities()
        // await attractionsPage.fillHoursofDetails();
        await attractionsPage.fillAttractionHours();
        await attractionsPage.saveProgress();
        await attractionsPage.submitForReviewBypassPayment();
    });

    test("Sign up and fill attraction details", async ({ page }) => {
        const attractionsPage = new AttractionsPage(page);
        test.slow();

        await attractionsPage.goto();
        await attractionsPage.signup(logins.attraction2, 'attractions');
        await attractionsPage.fillAttractionBusinessInfo(profiles.attraction2);
        await attractionsPage.fillAttractionPublicInfo(profiles.attraction2);
        await attractionsPage.fillAttractionDetails(profiles.attraction2);
        await attractionsPage.selectRandomAttractionType()
        await attractionsPage.selectRandomPrimaryCategory()
        await attractionsPage.selectRandomDuration()
        await attractionsPage.setRandomCapacity()
        await attractionsPage.fillAttractionPricing(profiles.attraction2.pricing);
        await attractionsPage.fillAttractionDiscounts(profiles.attraction2.discounts);
        await attractionsPage.fillAttractionOverview(profiles.attraction2.overview);
        await attractionsPage.selectThreeRandomActivities()
        await attractionsPage.fillAttractionHours();
        await attractionsPage.saveProgress();
        await attractionsPage.submitForReviewBypassPayment();
    })
});
