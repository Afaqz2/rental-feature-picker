import { test, expect } from '@playwright/test';
import { LocalsPage } from '../pages/locals.page';
import { Homepage } from '../pages/homepage.page';
import { logins } from '../data/logins';
import { profiles } from '../data/profiles';

// const localsPage = new LocalsPage(page);

test.describe('Workflow 1: Sign-Up', () => {
    test('Amenity Siging up', async ({ page }) => {
        const localsPage = new LocalsPage(page);
        
        await localsPage.goto();
        await localsPage.signup(logins.attraction1, 'attractions');
        
        const isSuccess = await localsPage.verifySuccessMessage();
        // expect(isSuccess).toBeTruthy();
    });

    test('Activity Siging up', async ({ page }) => {
        const localsPage = new LocalsPage(page);
        
        await localsPage.goto();
        await localsPage.signup(logins.activity1, 'activities');
        
        const isSuccess = await localsPage.verifySuccessMessage();
        // expect(isSuccess).toBeTruthy();
    });
});

test.describe('Workflow 2: Sign-In', () => {
    test('Login Amenity', async ({ page }) => {
        const homepage = new Homepage(page);
        const localsPage = new LocalsPage(page);

        
        await homepage.goto()

        await localsPage.login(logins.amenity1)
        console.log('======Sucessfuly Signed In ' + logins.amenity1.email);

        await localsPage.login(logins.activity1)
        console.log('======Sucessfuly Signed In ' + logins.activity1.email);
    })

    test('Login By Activitys', async ({ page }) => {
        const localsPage = new LocalsPage(page);
        await localsPage.login(logins.activity1)
        console.log('======Sucessfuly Signed In ' + logins.activity1.email);
    })

})

test.describe('Workflow 4: Restaurants Profile', () => { 
    test("Sign up and fill restaurant details", async ({ page }) => {
        const localsPage = new LocalsPage(page);

        await localsPage.goto();
        await localsPage.signup(logins.restaurant1, "restaurants");

        // BUSINESS INFO + PUBLIC INFO
        await localsPage.fillBusinessInfo(profiles.restaurant1);       
        await localsPage.fillRestaurantPublicDetails(profiles.restaurant1);

        // RESTAURANT DETAILS
        // await localsPage.fillRestaurantDetails("Restaurant Details Section");

        // PRIMARY CUISINE (From your flow)
        await localsPage.selectCuisine("Chinese");

        // PRICE POINT
        await localsPage.selectPricePoint("Fine Dining ($$$$)");

        // DINING EXPERIENCE
        await localsPage.selectDiningExperience("Romantic");

        // SERVICE MODEL
        await localsPage.selectServiceModel("Table Service");

        // AMENITIES
        await localsPage.selectRestaurantAmenities([
            "Wheelchair Accessible",
            "Accessible Restrooms",
            "Step-Free Entrance",
            "Kid-Friendly",
            "High Chairs Available",
            "Changing Table Available",
            "Live Music",
            "Good for Groups",
            "Romantic Atmosphere",
            "Quick Bites"
        ]);

        // OUTDOOR & PETS
        await localsPage.selectOutdoorAndPets([
            "Outdoor Seating",
            "Pet-Friendly Patio"
        ]);

        // PARKING & ARRIVAL
        await localsPage.selectParkingAndArrival([
            "Street Parking",
            "Valet Parking"
        ]);

        // SERVICE TYPE
        await localsPage.selectServiceType([
            "Takeout",
            "Delivery"
        ]);

        // MENU IMAGE UPLOAD
        // await localsPage.uploadMenuImages([
        //     "tests/data/menu1.jpg",
        //     "tests/data/menu2.jpg"
        // ]);

        // HOURS + SAVE + SUBMIT
        await localsPage.fillHoursRandomly();
        await localsPage.saveProgress();
        await localsPage.submitForReviewBypassPayment();
    });

})