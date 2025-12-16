import { test, expect } from '@playwright/test';
import { ActivitiesPage } from '../pages/activities.page';
import { logins } from '../data/logins';
import { profiles } from '../data/profiles';

// Increase timeout for this spec because it performs many UI interactions and waits
test.setTimeout(120000);


test.describe('Workflow 8: Activities Profile', () => {
    test('Sign up and fill activities details', async ({ page }) => {
        const activitiesPage = new ActivitiesPage(page);

        await activitiesPage.goto();
    await activitiesPage.signup(logins.activity1, 'activities');
    // human-like pause after signup
    await page.waitForTimeout(1200);
        await activitiesPage.fillBusinessInfo(profiles.activity1);
    // small pause after filling business info
    await page.waitForTimeout(900);
        await activitiesPage.fillAddressFields(profiles.activity1);
    // allow UI to settle after address fields
    await page.waitForTimeout(900);

        // Data for this activity flow — pass option strings here
        const activityData = {
            title: 'Sunset Kayak Adventure',
            activityType: 'Outdoor Adventure', // dropdown option passed as argument
            primaryCategory: 'Kayak Tour', // dropdown option passed as argument
            describePrimaryCategory: 'Guided sunset kayaking tours',
            publicPhone: '555-0101',
            publicEmail: 'ahsan+activity@example.com',
            shortDescription: 'Experience the magic of the coast',
            detailedDescription: 'Full activity description goes here.',
            highlights: ['Scenic views', 'Expert guides', 'Small groups'],
            amenities: [
                'Reservations Allowed',
                'Kayak Tour',
                'Boat Cruise',
                'Surfing Lessons',
                'Arcade/Game Center',
                'Equipment',
                'Snacks',
                'Transportation During Activity',
                'Guide',
                'Meal'
            ]
        };

    // Fill activity details using the reusable page-object function
    await activitiesPage.fillActivityDetails(activityData);
    // Ensure public-facing contact/location details are filled (address, public phone/email)
    await activitiesPage.fillPublicDetails(activityData);
    // brief pause after filling activity details
    await page.waitForTimeout(1000);

    // Audience selections
    await activitiesPage.selectAudienceFamilies();
    await page.waitForTimeout(400);
    await activitiesPage.selectAudienceCouples();
    await page.waitForTimeout(400);
    await activitiesPage.selectAudienceSoloTravelers();
    await page.waitForTimeout(400);
    await activitiesPage.toggleCheckboxByLabel('Adults-Only');
    await page.waitForTimeout(300);
    await activitiesPage.toggleCheckboxByLabel('Corporate/Team-Building');
    await page.waitForTimeout(400);

    // Add a campaign (no files by default)
    await activitiesPage.addCampaign({ name: 'Summer Promo', statusOption: 'Active', headline: 'Book now and save!' });
    // wait for campaign UI to settle
    await page.waitForTimeout(900);

    // Save and submit
    await page.waitForTimeout(700);
    await activitiesPage.saveProgress();
    // small pause to allow save to finish
    await page.waitForTimeout(1200);
    await activitiesPage.submitForReviewBypassPayment();
    });
});