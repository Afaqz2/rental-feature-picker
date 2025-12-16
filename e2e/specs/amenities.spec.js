import { test, expect } from '@playwright/test';
import { AmenitiesPage } from '../pages/amenities.page';
import { Homepage } from '../pages/homepage.page';
import { logins } from '../data/logins';
import { profiles } from '../data/profiles';

test.describe.configure({ mode: 'serial' });

test.describe('Workflow 3: Filling Amenities Profile', () => { 
    test.setTimeout(60000);
    test('Fill single amenity profile', async ({ page }) => {
        const homepage = new Homepage(page);
        const amenitiesPage = new AmenitiesPage(page);

        await homepage.goto();
        await amenitiesPage.locals.login(logins.amenity1);
        console.log('======Successfully Signed In ' + logins.amenity1.email);

        // Fill contact information
        await amenitiesPage.fillContactInformation(profiles.amenity1);
        
        // Fill amenity 1
        await amenitiesPage.fillAmenityDetails(profiles.amenity1, 1);
        
        await amenitiesPage.locals.fillHoursofDetails();
        await amenitiesPage.locals.saveProgress();
    });

    test('Fill multiple amenities profile', async ({ page }) => {
        const homepage = new Homepage(page);
        const amenitiesPage = new AmenitiesPage(page);

        await homepage.goto();
        await amenitiesPage.locals.login(logins.amenity1);
        console.log('======Successfully Signed In ' + logins.amenity1.email);

        // Fill contact information
        await amenitiesPage.fillContactInformation(profiles.amenity1);
        
        // Fill amenity 1
        const amenity1Data = { amenityDetails: profiles.amenity1.amenities[0] };
        await amenitiesPage.fillAmenityDetails(amenity1Data, 1);
        
        // Add and fill amenity 2
        await amenitiesPage.addMoreAmenity();
        const amenity2Data = { amenityDetails: profiles.amenity1.amenities[1] };
        await amenitiesPage.fillAmenityDetails(amenity2Data, 2);
        
        // Add and fill amenity 3
        await amenitiesPage.addMoreAmenity();
        const amenity3Data = { amenityDetails: profiles.amenity1.amenities[2] };
        await amenitiesPage.fillAmenityDetails(amenity3Data, 3);
        
        await amenitiesPage.locals.fillHoursofDetails();
        await amenitiesPage.locals.saveProgress();
    });
});
