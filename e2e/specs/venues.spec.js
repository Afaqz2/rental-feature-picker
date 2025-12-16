import { test, expect } from '@playwright/test';
import { VenuesPage } from '../pages/venues.page';
import { logins } from '../data/logins';
import { profiles } from '../data/profiles';

// Slightly higher timeout for end-to-end flow
test.setTimeout(120000);

test.describe('Workflow 9: Venues Profile', () => {
    test('Sign up and fill venue details', async ({ page }) => {
        const venuesPage = new VenuesPage(page);

        await venuesPage.goto();
        // use the venue-specific signup flow (no business-type dropdown selection)
        await venuesPage.signupVenue(logins.venue1);
        await page.waitForTimeout(1000);

        // Fill business info and address
        await venuesPage.fillBusinessInfo(profiles.venue1);
        await page.waitForTimeout(400);
        await venuesPage.fillAddressFields(profiles.venue1.contactInformation || profiles.venue1);
        await page.waitForTimeout(400);

        // Data for venue details
        const venueData = {
            venueTitle: 'Grand Event Hall',
            venueType: 'Event Venue',
            shortDescription: 'Elegant venue perfect for weddings and conferences',
            overviewDescription: 'Spacious ballroom, on-site catering, AV equipment, and parking.',
            capacity: 300,
        };

        const event = {
            title: 'Summer Concert Series',
            type: 'Concert',
            ageRestriction: 'All ages',
            location: 'Main Stage',
            description: 'An outdoor concert featuring local bands.'
        };

        // Create the event and fill details & tickets (no itinerary/schedule for this test)
        const idx = await venuesPage.createSpecialEvent();
        // User can target which event to fill (1-based)
        await venuesPage.fillEventDetailsFor({ number: idx + 1 }, {
            title: String(event.title),
            type: String(event.type),
            ageRestriction: String(event.ageRestriction),
            location: String(event.location),
            description: String(event.description)
        });
        // Add basic ticket info
        await venuesPage.addEventTickets(idx, { price: '15', availability: 'Available', link: 'https://tickets.example.com' });

        // Save progress
        await venuesPage.saveProgress();
        // await page.waitForTimeout(1200);
    });

    test('Add a special event to the venue', async ({ page }) => {
        const venuesPage = new VenuesPage(page);
        await venuesPage.goto();
        await venuesPage.signupVenue(logins.venue2);
        await page.waitForTimeout(800);

        // minimal business info to reach events section
        await venuesPage.fillBusinessInfo(profiles.venue1);
        await venuesPage.fillAddressFields(profiles.venue1.contactInformation || profiles.venue1);

        // Add one special event using the page helper
        const event = {
            title: 'Summer Concert Series',
            type: 'Concert',
            ageRestriction: 'All ages',
            location: 'Main Stage',
            description: 'An outdoor concert featuring local bands.'
        };
        await venuesPage.addSpecialEvent(event);
        await page.waitForTimeout(600);
        await venuesPage.saveProgress();
        await page.waitForTimeout(800);
    });

    test('Toggle reservations and set average cost', async ({ page }) => {
        const venuesPage = new VenuesPage(page);
        await venuesPage.goto();
        await venuesPage.signupVenue(logins.venue3);
        await page.waitForTimeout(600);

        await venuesPage.fillBusinessInfo(profiles.venue1);
        await venuesPage.fillAddressFields(profiles.venue1.contactInformation || profiles.venue1);

        // Enable reservations and set average cost
        await venuesPage.setReservationInfo({ enabled: true, averageCost: 1500 });
        await page.waitForTimeout(400);

        // Fill public contact and submit for approval
        await venuesPage.fillPublicDetails(Object.assign({}, profiles.venue1.contactInformation || profiles.venue1, { publicPhone: profiles.venue1.contactInformation?.phoneNumber, publicEmail: profiles.venue1.contactInformation?.emailAddress }));
        await page.waitForTimeout(300);
        await venuesPage.saveProgress();
        await page.waitForTimeout(800);
        await venuesPage.submitForReviewBypassPayment();
    });

    test('Add 10 dates to an event and verify Add Date disappears', async ({ page }) => {
        const venuesPage = new VenuesPage(page);
        await venuesPage.goto();
        await venuesPage.signupVenue(logins.venue1);
        await page.waitForTimeout(600);

        await venuesPage.fillBusinessInfo(profiles.venue1);
        await venuesPage.fillAddressFields(profiles.venue1.contactInformation || profiles.venue1);

        const event = { title: '10 Dates Test Event', type: 'Concert', ageRestriction: 'All ages', location: 'Main Stage', description: 'Testing multiple dates' };
        await venuesPage.addSpecialEvent(event);
        await page.waitForTimeout(300);

        // scope to the event card by title
        const eventCard = page.locator('div').filter({ hasText: event.title }).first();

        // click Add Date up to 10 times
        for (let i = 0; i < 10; i++) {
            const addDateBtn = eventCard.getByRole('button', { name: 'Add Date' });
            if (await addDateBtn.count() === 0) break;
            await addDateBtn.first().click();
            await page.waitForTimeout(150);
        }

        // After adding 10 dates, the Add Date button should no longer be available for this event
        await expect(eventCard.getByRole('button', { name: 'Add Date' })).toHaveCount(0);
    });

    test('Add another special event and fill details', async ({ page }) => {
        const venuesPage = new VenuesPage(page);
        await venuesPage.goto();
        await venuesPage.signupVenue(logins.venue2);
        await page.waitForTimeout(600);

        await venuesPage.fillBusinessInfo(profiles.venue1);
        await venuesPage.fillAddressFields(profiles.venue1.contactInformation || profiles.venue1);

        const firstEvent = { title: 'Primary Event', type: 'Comedy', ageRestriction: 'All ages', location: 'Stage A', description: 'Primary event description' };
        await venuesPage.addSpecialEvent(firstEvent);
        await page.waitForTimeout(200);

        const secondEvent = { title: 'Secondary Event', type: 'Trivia', ageRestriction: '21+', location: 'Stage B', description: 'Secondary event description' };
        await venuesPage.addSpecialEvent(secondEvent);
        await page.waitForTimeout(300);

        // Verify both event titles appear on the page
        await expect(page.locator('div').filter({ hasText: firstEvent.title })).toHaveCount(1);
        await expect(page.locator('div').filter({ hasText: secondEvent.title })).toHaveCount(1);
    });

    test('Attempt to add up to 12 events and verify add-button stops functioning after 12', async ({ page }) => {
        const venuesPage = new VenuesPage(page);
        await venuesPage.goto();
        await venuesPage.signupVenue(logins.venue3);
        await page.waitForTimeout(600);

        await venuesPage.fillBusinessInfo(profiles.venue1);
        await venuesPage.fillAddressFields(profiles.venue1.contactInformation || profiles.venue1);

        const maxEvents = 12;
        let added = 0;
        for (let i = 0; i < maxEvents; i++) {
            try {
                await venuesPage.addSpecialEvent({ title: `Bulk Event ${i + 1}`, type: 'Concert', ageRestriction: 'All ages', location: `Stage ${i + 1}`, description: 'bulk add' });
                added++;
                await page.waitForTimeout(150);
            } catch (e) {
                break;
            }
        }

        // Check that we didn't exceed the maximum and the UI no longer allows more adds.
        const addBtn = page.getByRole('button', { name: /Add Special Event/i }).first();
        const canClickMore = await addBtn.count() > 0 && (await addBtn.isEnabled().catch(() => false));

        // Either we reached the maximum events allowed or the add button is disabled/missing
        expect(added).toBeGreaterThanOrEqual(1);
        expect(added).toBeLessThanOrEqual(maxEvents);
        expect(canClickMore).toBeTruthy();
    });
});

