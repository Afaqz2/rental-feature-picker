import { test, expect } from '@playwright/test';
import { TravelPage } from '../pages/travel.page';
import { logins } from '../data/logins';
import { profiles } from '../data/profiles';

test.describe('Workflow 5: Travel Profile', () => { 
    test('Fill travel profile', async ({ page }) => {
        const travelPage = new TravelPage(page);
        test.slow();

        await travelPage.goto();
        await travelPage.login(logins.travel1);
        console.log('======Successfully Signed In ' + logins.travel1.email);

        await travelPage.fillTravelBusinessInfo(profiles.tour1);
        await travelPage.fillTravelPublicInfo(profiles.tour1);

        await travelPage.fillTravelHours();
        await travelPage.fillTravelDiscounts(profiles.attraction1.discounts);
        
        await travelPage.saveProgress();
        await travelPage.submitForReviewBypassPayment();
    });
});