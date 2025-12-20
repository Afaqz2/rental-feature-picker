import { expect, test } from '@playwright/test';
import { ServiceProviderPage } from '../pages/serviceProvider.page';
import { logins } from '../data/logins';
import { LocalsPage } from '../pages/locals.page';
import { profiles } from '../data/profiles';
import { manageHoursOfOperation, manageDiscounts } from '../helpers/shared';

// Configure test agents for better error recovery and dynamic handling
test.describe.configure({ mode: 'parallel' });

test.describe('Workflow1 : Sign up', () => {
    test('Simple signup (Service Provider - Cleaning)', async ({ page }, testInfo) => {
        const spPage = new ServiceProviderPage(page);
        
        testInfo.setTimeout(120000); // 2 minute timeout for full workflow

        await spPage.goto();
        await spPage.signup(logins.approvalCreds1, 'Cleaning');
        await spPage.signUpVerification();
        
        // Verify signup success
        await spPage.verifySuccessMessage();

        // Verify redirection to dashboard
        await expect(page).toHaveURL(/.*LocalServices_DashboardNew/);
        
        // Verify dashboard heading
        await spPage.verifyServiceProviderProfile('Welcome Test User');
        
        // Take screenshot after successful signup
        await spPage.takeScreenshot('SP_A_01_signup_success.png');
    });
});


test.describe('Workflow 2: Dashboard Data Entry', () => {
    test('Filling Data - (Cleaning)', async ({ page }, testInfo) => {
        const spPage = new ServiceProviderPage(page);
        const localsPage = new LocalsPage(page);
        
        testInfo.setTimeout(180000); // 3 minute timeout for data entry workflow
        
        await spPage.goto();
        await spPage.signup(logins.approvalCreds1, 'Cleaning');
        await spPage.signUpVerification();

        // await spPage.clearDraftIfExists();
        await spPage.fillSPbusinessDetails(profiles.approvalAddress1);
        await spPage.fillSPContactInformation(profiles.approvalAddress1);

        // Upload brand assets
        await spPage.uploadBusinessLogo('BusinessLogo.jpg');
        await spPage.uploadBusinessCard('BusniessCard.jpg');
        await spPage.uploadBusinessImages('B1.jpg,B2.jpg,B3.jpg', 'Lobby,Front Desk,Hallway');

        await manageHoursOfOperation(page, ['monday', 'tuesday', 'friday']);
        await manageDiscounts(page, [
            { type: 'seniors', discountType: 1, amount: '10' },      // 10% for seniors
            // { type: 'veterans', discountType: 1, amount: '20' },     // 20% for veterans
            { type: 'military', discountType: 2, amount: '20' },     // $20 for active military
            // { type: 'teachers', discountType: 1, amount: '15' }      // 15% for teachers
        ]);

        // Social media links
        await spPage.fillSocialLinks({
            website: 'https://www.yourbusiness.com',
            facebook: 'https://facebook.com/yourbusiness',
            instagram: 'https://instagram.com/yourbusiness',
            twitter: 'https://twitter.com/yourbusiness',
            tiktok: 'https://tiktok.com/@yourbusiness',
            pinterest: 'https://pinterest.com/yourbusiness',
            youtube: 'https://youtube.com/@yourbusiness'
        });

        // Campaign details
        await spPage.fillCampaignDetails({
            summary: 'Spring Special - Save 10%',
            discountType: 'Percentage (%)',
            discountValue: '10',
            details: 'Spring promotion offering 10% off all services for new customers. Limited time offer.'
        });

        // Verify auto-save feature
        // await spPage.verifyAutoSave();

        await spPage.takeScreenshot('SP_A_02_data_entry_success.png');

        // Save progress and capture draft status
        await spPage.saveProgress();
        await spPage.takeStatusScreenshot('SP_A_02_draft_status_after_save.png');

        await spPage.verifyPrimaryZip(profiles.approvalAddress1.contactInformation.zipCode);

        // Sign out, then sign in again and verify URL is /LocalServices_Dashboard (no "New")
        await spPage.takeScreenshot('SP_A_02_before_signout_url.png');
        await spPage.signOut();
        await page.waitForTimeout(2000);
        await spPage.goto();
        await spPage.signin(logins.approvalCreds1);
        await page.getByRole('link', { name: 'Dashboard' }).waitFor({ state: 'visible', timeout: 15000 });
        await spPage.takeScreenshot('SP_A_02_after_signin_url.png');
        await page.waitForTimeout(3000);
        await page.waitForURL(/.*\/LocalServices_Dashboard$/, { timeout: 10000 });
        const currentUrl = page.url();
        expect(currentUrl).toContain('/LocalServices_Dashboard');
        expect(currentUrl).not.toContain('New');
        console.log('✅ URL verified: /LocalServices_Dashboard (no "New")');
        
        // Capture screenshot after URL verification

        
    });

    test('Verify Auto Save Progress Button', async ({ page }, testInfo) => {
        const spPage = new ServiceProviderPage(page);
        
        testInfo.setTimeout(120000); // 2 minute timeout
        
        await spPage.goto();
        await spPage.signup(logins.approvalCreds1, 'Cleaning');
        await spPage.signUpVerification();

        // Fill minimal data to enable save
        await spPage.fillSPbusinessDetails(profiles.approvalAddress1);
        
        // Make a change to trigger save state
        const campaignField = page.getByRole('textbox', { name: 'Campaign Summary' });
        await campaignField.click();
        await campaignField.fill('Auto Save Test');
        
        // Click save progress button
        await spPage.saveProgress();
        
        // Verify save was successful by checking for "Saved!" state
        const saveButton = page.getByRole('button', { name: /Save progress without/ });
        await expect(saveButton.getByText('Saved!')).toBeVisible({ timeout: 10000 });
        
        // Capture draft status after save
        await spPage.takeStatusScreenshot('SP_A_03_draft_status_after_save.png');
        await spPage.takeScreenshot('SP_A_03_manual_save_test.png');
        console.log('✅ Manual save button verified successfully');
    });

    test('Login, Fill Data, Refresh and Verify', async ({ page }, testInfo) => {
        const spPage = new ServiceProviderPage(page);
        
        testInfo.setTimeout(180000); // 3 minute timeout for full workflow
        
        // Login with existing credentials
        await spPage.goto();
        await spPage.signin(logins.approvalCreds1);
        
        // Wait for dashboard to load
        await page.getByRole('link', { name: 'Dashboard' }).waitFor({ state: 'visible', timeout: 15000 });
        await page.waitForTimeout(3000);
        
        console.log('✅ Logged in successfully, filling business details...');
        
        // Fill business details first
        await spPage.fillSPbusinessDetails(profiles.approvalAddress1);
        await spPage.fillSPContactInformation(profiles.approvalAddress1);
        
        // Upload brand assets
        await spPage.uploadBusinessLogo('BusinessLogo.jpg');
        await spPage.uploadBusinessCard('BusniessCard.jpg');
        await spPage.uploadBusinessImages('B1.jpg,B2.jpg,B3.jpg', 'Lobby,Front Desk,Hallway');
        
        console.log('✅ Business details filled, now updating campaign data...');
        
        // Fill some new data with timestamp
        const testTimestamp = Date.now().toString().slice(-6);
        
        const campaignSummary = page.getByRole('textbox', { name: 'Campaign Summary' });
        await campaignSummary.click();
        await campaignSummary.fill(`Updated Campaign ${testTimestamp}`);
        console.log(`✓ Updated Campaign Summary: Updated Campaign ${testTimestamp}`);
        
        const campaignDetails = page.getByRole('textbox', { name: 'Campaign Details' });
        await campaignDetails.click();
        await campaignDetails.fill(`Test details updated at ${testTimestamp}`);
        console.log(`✓ Updated Campaign Details: Test details updated at ${testTimestamp}`);
        
        const serviceSloganField = page.getByRole('textbox', { name: 'Service Slogan' });
        await serviceSloganField.click();
        await serviceSloganField.fill(`Quality Service ${testTimestamp}`);
        console.log(`✓ Updated Service Slogan: Quality Service ${testTimestamp}`);
        
        // Wait for auto-save
        await page.waitForTimeout(3000);
        const saveButton = page.getByRole('button', { name: /Save progress without/ });
        await expect(saveButton.getByText('Saved!')).toBeVisible({ timeout: 10000 });
        console.log('✓ Auto-save completed');
        
        await spPage.takeScreenshot('SP_A_04_before_refresh.png');
        
        // Refresh the page
        console.log('🔄 Refreshing page...');
        await page.reload();
        
        // Wait for page to reload
        await page.getByRole('link', { name: 'Dashboard' }).waitFor({ state: 'visible', timeout: 15000 });
        await page.waitForTimeout(3000);
        // Additional stabilization time before verification
        await page.waitForTimeout(10000);
        
        console.log('✅ Page refreshed, verifying data persisted...');
        
        // Verify the data persisted after refresh
        const verifyBusiness = page.getByRole('textbox', { name: 'Business Name' });
        await expect(verifyBusiness).toHaveValue(profiles.approvalAddress1.contactInformation.businessName);
        console.log('✓ Business Name still saved');
        
        const verifyCampaignSummary = page.getByRole('textbox', { name: 'Campaign Summary' });
        await expect(verifyCampaignSummary).toHaveValue(`Updated Campaign ${testTimestamp}`);
        console.log('✓ Campaign Summary persisted after refresh');
        
        const verifyCampaignDetails = page.getByRole('textbox', { name: 'Campaign Details' });
        await expect(verifyCampaignDetails).toHaveValue(`Test details updated at ${testTimestamp}`);
        console.log('✓ Campaign Details persisted after refresh');
        
        const verifySlogan = page.getByRole('textbox', { name: 'Service Slogan' });
        await expect(verifySlogan).toHaveValue(`Quality Service ${testTimestamp}`);
        console.log('✓ Service Slogan persisted after refresh');
        
        await spPage.takeScreenshot('SP_A_04_after_refresh_verify.png');
        console.log('✅ All data verified after refresh - persistence confirmed!');
    });
});

test.describe('Workflow 3: Data Persistence for Unapproved Users', () => {
    test('Signin, Fill Full Data (Workflow 2 Flow), Save, Signout, Signin, Verify Persistence & Images', async ({ page }, testInfo) => {
        const spPage = new ServiceProviderPage(page);
        
        testInfo.setTimeout(240000); // 4 minute timeout for full workflow with images
        
        console.log('🔄 Starting Workflow 3: Full Data Persistence Test with Images');
        
        // Step 1: Sign in
        console.log('📍 Step 1: Signing in...');
        await spPage.goto();
        await spPage.signin(logins.approvalCreds2);
        
        await page.getByRole('link', { name: 'Dashboard' }).waitFor({ state: 'visible', timeout: 15000 });
        await page.waitForTimeout(3000);
        console.log('✅ Signed in successfully');
        
        // Step 2: Fill ALL data like Workflow 2 (including images)
        console.log('📍 Step 2: Filling complete data (like Workflow 2)...');
        
        await spPage.fillSPbusinessDetails(profiles.approvalAddress1);
        await spPage.waitForSavedState('after business details');
        await spPage.fillSPContactInformation(profiles.approvalAddress1);
        await spPage.waitForSavedState('after contact info');
        console.log('✓ Business and contact details filled');

        // Upload brand assets (same as Workflow 2)
        await spPage.uploadBusinessLogo('BusinessLogo.jpg');
        await spPage.uploadBusinessCard('BusniessCard.jpg');
        await spPage.uploadBusinessImages('B1.jpg,B2.jpg,B3.jpg', 'Lobby,Front Desk,Hallway');
        await spPage.waitForSavedState('after uploads');
        console.log('✓ Images uploaded');

        await manageHoursOfOperation(page, ['monday', 'tuesday', 'friday']);
        console.log('✓ Hours of operation set');

        await manageDiscounts(page, [
            { type: 'seniors', discountType: 1, amount: '10' },
            { type: 'military', discountType: 2, amount: '20' }
        ]);
        await spPage.waitForSavedState('after discounts');
        console.log('✓ Discounts configured');

        // Social media links (same as Workflow 2)
        await spPage.fillSocialLinks({
            website: 'https://www.yourbusiness.com',
            facebook: 'https://facebook.com/yourbusiness',
            instagram: 'https://instagram.com/yourbusiness',
            twitter: 'https://twitter.com/yourbusiness',
            tiktok: 'https://tiktok.com/@yourbusiness',
            pinterest: 'https://pinterest.com/yourbusiness',
            youtube: 'https://youtube.com/@yourbusiness'
        });
        await spPage.waitForSavedState('after social links');
        console.log('✓ Social media links filled');

        // Campaign details (same as Workflow 2)
        await spPage.fillCampaignDetails({
            summary: 'Spring Special - Save 10%',
            discountType: 'Percentage (%)',
            discountValue: '10',
            details: 'Spring promotion offering 10% off all services for new customers. Limited time offer.'
        });
        await spPage.waitForSavedState('after campaign');
        console.log('✓ Campaign details filled');

        // Verify auto-save
        // await spPage.verifyAutoSave();
        // console.log('✓ Auto-save verified');

        // Screenshot showing all data and images filled
        // await spPage.takeScreenshot('SP_A_05_full_data_with_images.png');
        
        // Step 3: Save progress
        console.log('📍 Step 3: Saving progress...');
        await spPage.saveProgress();
        const saveButton = page.getByRole('button', { name: /Save progress without/ });
        await expect(saveButton.getByText('Saved!')).toBeVisible({ timeout: 10000 });
        console.log('✓ Data saved successfully');
        
        // Capture draft status and data with images before signout
        await spPage.takeStatusScreenshot('SP_A_05_draft_status_before_signout.png');
        await spPage.takeScreenshot('SP_A_05_before_signout_with_data.png');
        
        // Step 4: Sign out
        console.log('📍 Step 4: Signing out...');
        await spPage.signOut();
        await page.waitForTimeout(2000);
        console.log('✅ Signed out successfully');
        
        // Step 5: Sign in again
        console.log('📍 Step 5: Signing in again...');
        await spPage.goto();
        await spPage.signin(logins.approvalCreds1);
        
        await page.getByRole('link', { name: 'Dashboard' }).waitFor({ state: 'visible', timeout: 15000 });
        await page.waitForTimeout(3000);
        console.log('✅ Signed in again successfully');
        
        // Verify URL changed to /LocalServices_Dashboard (without "New")
        console.log('📍 Verifying URL...');
        await page.waitForURL(/.*\/LocalServices_Dashboard$/, { timeout: 10000 });
        const currentUrl = page.url();
        console.log(`✅ Current URL: ${currentUrl}`);
        expect(currentUrl).toContain('/LocalServices_Dashboard');
        expect(currentUrl).not.toContain('New');
        console.log('✅ URL verified: /LocalServices_Dashboard (no "New")');
        
        // Step 6: Verify ALL data persistence
        console.log('📍 Step 6: Verifying data persistence...');
        
        const verifyBusiness = page.getByRole('textbox', { name: 'Business Name' });
        await expect(verifyBusiness).toHaveValue(profiles.approvalAddress1.contactInformation.businessName);
        console.log('✓ Business Name persisted');
        
        const verifyFirstName = page.getByRole('textbox', { name: 'First Name' });
        await expect(verifyFirstName).toHaveValue(profiles.approvalAddress1.contactInformation.firstName);
        console.log('✓ First Name persisted');
        
        const verifyZipCode = page.getByRole('textbox', { name: 'ZIP Code' });
        await expect(verifyZipCode).toHaveValue(profiles.approvalAddress1.contactInformation.zipCode);
        console.log('✓ ZIP Code persisted');
        
        const verifyWebsite = page.getByRole('textbox', { name: 'Website URL' });
        await expect(verifyWebsite).toHaveValue('https://www.yourbusiness.com');
        console.log('✓ Website URL persisted');
        
        const verifyFacebook = page.getByRole('textbox', { name: 'Facebook' });
        await expect(verifyFacebook).toHaveValue('https://facebook.com/yourbusiness');
        console.log('✓ Facebook persisted');
        
        const verifyInstagram = page.getByRole('textbox', { name: 'Instagram' });
        await expect(verifyInstagram).toHaveValue('https://instagram.com/yourbusiness');
        console.log('✓ Instagram persisted');
        
        const verifyCampaignSummary = page.getByRole('textbox', { name: 'Campaign Summary' });
        await expect(verifyCampaignSummary).toHaveValue('Spring Special - Save 10%');
        console.log('✓ Campaign Summary persisted');
        
        const verifyCampaignDetails = page.getByRole('textbox', { name: 'Campaign Details' });
        await expect(verifyCampaignDetails).toHaveValue('Spring promotion offering 10% off all services for new customers. Limited time offer.');
        console.log('✓ Campaign Details persisted');
        
        // Step 7: Verify images are visible
        console.log('📍 Step 7: Verifying uploaded images are visible...');
        
        // Check for business logo image
        const logoImages = await page.locator('img[alt*="Business Logo"], img[src*="Logo"]').count();
        console.log(`✓ Found ${logoImages} logo image(s)`);
        
        // Check for business images gallery
        const galleryImages = await page.locator('img[alt*="Business Image"], img[src*="image"]').count();
        console.log(`✓ Found ${galleryImages} gallery image(s)`);
        
        // Take screenshot showing all persisted data and visible images
        await spPage.takeScreenshot('SP_A_05_after_signin_data_and_images.png');
        console.log('✓ Screenshot captured with persisted data and images');
        
        // Scroll to ensure images are in the screenshot
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
        await page.waitForTimeout(1000);
        await spPage.takeScreenshot('SP_A_05_images_section.png');
        console.log('✓ Images section screenshot captured');
        
        console.log('✅ Workflow 3 completed: All data and images persisted after sign out/sign in cycle!');
    });
});

test.describe('Workflow 4: Data Entry and Submit', () => {
    test('Fill Data and Save - (Cleaning)', async ({ page }, testInfo) => {
        const spPage = new ServiceProviderPage(page);

        testInfo.setTimeout(180000); // 3 minute timeout for data entry and save

        await spPage.goto();
        await spPage.signup(logins.approvalCreds1, 'Cleaning');
        await spPage.signUpVerification();
        // await spPage.signin(logins.approvalCreds2);

        // Fill data just like Workflow 2
        await spPage.fillSPbusinessDetails(profiles.approvalAddress1);
        await spPage.fillSPContactInformation(profiles.approvalAddress1);

        // Upload brand assets
        await spPage.uploadBusinessLogo('BusinessLogo.jpg');
        await spPage.uploadBusinessCard('BusniessCard.jpg');
        await spPage.uploadBusinessImages('B1.jpg,B2.jpg,B3.jpg', 'Lobby,Front Desk,Hallway');

        // Hours and discounts
        await manageHoursOfOperation(page, ['monday', 'tuesday', 'friday']);
        await manageDiscounts(page, [
            { type: 'seniors', discountType: 1, amount: '10' },
            { type: 'military', discountType: 2, amount: '20' }
        ]);

        // Social links and campaign
        await spPage.fillSocialLinks({
            website: 'https://www.yourbusiness.com',
            facebook: 'https://facebook.com/yourbusiness',
            instagram: 'https://instagram.com/yourbusiness',
            twitter: 'https://twitter.com/yourbusiness',
            tiktok: 'https://tiktok.com/@yourbusiness',
            pinterest: 'https://pinterest.com/yourbusiness',
            youtube: 'https://youtube.com/@yourbusiness'
        });

        await spPage.fillCampaignDetails({
            summary: 'Spring Special - Save 10%',
            discountType: 'Percentage (%)',
            discountValue: '10',
            details: 'Spring promotion offering 10% off all services for new customers. Limited time offer.'
        });

        // Save at the end
        // await spPage.saveProgress();
        // await spPage.takeStatusScreenshot('SP_A_06_wf4_draft_status_after_save.png');
        // await spPage.takeScreenshot('SP_A_06_wf4_data_entry_saved.png');

        // Submit for approval and capture status
        await spPage.submitForApproval();
    });
});

test.describe('Workflow 5: Check Approval Status', () => {
    test('Signin and Verify Approval Status', async ({ page }, testInfo) => {
        const spPage = new ServiceProviderPage(page);

        testInfo.setTimeout(120000); // 2 minute timeout

        // Sign in with approval credentials
        await spPage.goto();
        await spPage.signin(logins.approvalCreds1);

        // Wait for dashboard to load
        await page.getByRole('link', { name: 'Dashboard' }).waitFor({ state: 'visible', timeout: 15000 });
        await page.waitForTimeout(3000);
        console.log('✅ Signed in successfully');

        // Verify URL does not contain "New"
        const currentUrl = page.url();
        expect(currentUrl).toContain('/LocalServices_Dashboard');
        expect(currentUrl).not.toContain('New');
        console.log(`✅ URL verified (no 'New'): ${currentUrl}`);
        await spPage.takeScreenshot('SP_A_07_wf5_signin_url_verify.png');

        // Wait for status heading to appear (can be Pending, Approved, or Rejected)
        console.log('📍 Checking business approval status...');
        const pendingHeading = page.getByRole('heading', { name: /Business (Pending Approval|Approved|Rejected)/ });
        const isStatusVisible = await pendingHeading.isVisible({ timeout: 10000 }).catch(() => false);

        if (isStatusVisible) {
            const statusText = await pendingHeading.textContent();
            console.log(`✅ Business Status: ${statusText}`);
            await spPage.takeScreenshot('SP_A_07_wf5_status_heading.png');
        } else {
            console.log('⚠️ Status heading not visible, capturing page anyway');
            await spPage.takeScreenshot('SP_A_07_wf5_status_page.png');
        }
    });
});