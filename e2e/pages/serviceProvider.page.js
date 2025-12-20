import path from 'path';
import { fileURLToPath } from 'url';
import { Urls } from '../../urls';
import { fillField } from '../helpers/shared';
import { LocalsElements } from '../elements/locals.elements';   

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class ServiceProviderPage {
    constructor(page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto(Urls.homepage);
        await this.page.waitForTimeout(3000);
        await this.page.getByRole('link', { name: 'Service Provider' }).click();
        await this.page.waitForTimeout(1000);
    }

    /**
     * Sign up as a Service Provider
     * @param {object} credentials - User credentials {name, email, password}
     * @param {string} serviceProviderType - The type of service provider to select from dropdown
     * @param {string} verificationCode - Verification code (default: '123456')
     */
    async signup(credentials, serviceProviderType, verificationCode = '123456') {

        await this.page.getByRole('tab', { name: 'Sign Up' }).click();
        // Fill Full Name
        await this.page.getByRole('textbox', { name: 'Full Name *' }).click();
        await this.page.waitForTimeout(500);
        await this.page.getByRole('textbox', { name: 'Full Name *' }).fill(credentials.name || 'Test User');
        await this.page.waitForTimeout(500);
        
        // Fill Email
        await this.page.getByRole('textbox', { name: 'Email Address *' }).click();
        await this.page.waitForTimeout(500);
        await this.page.getByRole('textbox', { name: 'Email Address *' }).fill(credentials.email);
        await this.page.waitForTimeout(500);
        
        // Select Service Provider Type using selectOption
        await this.page.getByRole('combobox', { name: 'Service Provider Type *' }).click();
        await this.page.waitForTimeout(500);
        // await this.page.getByRole('option', { name: serviceProviderType, exact: true }).click();
        // await this.page.waitForTimeout(500);
        await this.page.getByRole('option', { name: serviceProviderType, exact: true }).click();

        // Fill Password
        await this.page.waitForTimeout(500);
        await this.page.getByRole('textbox', { name: 'Password *', exact: true }).click();
        await this.page.waitForTimeout(500);
        await this.page.getByRole('textbox', { name: 'Password *', exact: true }).fill(credentials.password);
        await this.page.waitForTimeout(300);
        
        // Fill Confirm Password
        await this.page.getByRole('textbox', { name: 'Confirm Password *' }).click();
        await this.page.waitForTimeout(500);
        await this.page.getByRole('textbox', { name: 'Confirm Password *' }).fill(credentials.password);
        
        // Click Verify Email Button
        await this.page.getByRole('button', { name: 'Verify Email Address' }).click();
        
        // Wait for verification UI to appear
        await this.page.getByRole('textbox').first().waitFor({ state: 'visible', timeout: 30000 });
        
        // Fill Verification Code
        // const verificationInput = this.page.getByRole('textbox').first();
        // await verificationInput.click();
        // await verificationInput.fill(verificationCode);
        
        // // Click Verify Code button
        // await this.page.getByRole('button', { name: 'Verify Code' }).click();
        
        // Wait until verification modal disappears or terms container becomes visible
        // const termsContainer = '.overflow-y-auto';
        // await this.page.locator(termsContainer).first().waitFor({ state: 'visible', timeout: 20000 });
        
        // // Scroll to bottom of terms and conditions to enable checkbox
        // await this.page.locator(termsContainer).evaluate(el => {
        //     el.scrollTop = el.scrollHeight;
        // });
        // await this.page.waitForTimeout(1000);
        
        // // Click Terms and Conditions checkbox
        // await this.page.getByRole('checkbox', { name: 'I have read and agree to the' }).click();
        // await this.page.waitForTimeout(500);
        
        // // Click Complete Registration button
        // await this.page.getByRole('button', { name: 'Complete Registration' }).click();
        
        // // Wait for registration to complete
        // await Promise.race([
        //     this.page.getByRole('button', { name: 'Sign Out' }).waitFor({ state: 'visible', timeout: 20000 }),
        //     this.page.getByRole('region', { name: 'Notifications alt+T' }).waitFor({ state: 'visible', timeout: 20000 })
        // ]).catch(() => {});
    }

    async signUpVerification(verificationCode = '123456') {
        // Wait for verification UI to appear
        await this.page.getByRole('textbox').first().waitFor({ state: 'visible', timeout: 30000 });
        
        // Fill Verification Code
        const verificationInput = this.page.getByRole('textbox').first();
        await verificationInput.click();
        await verificationInput.fill(verificationCode);
        
        // Click Verify Code button
        await this.page.getByRole('button', { name: 'Verify Code' }).click();
        
        // Wait for either success (Terms and Conditions) or failure (Invalid verification code notification)
        await this.page.waitForTimeout(3000);
        
        // Check for failure notification first
        const notificationRegion = this.page.getByRole('region', { name: 'Notifications alt+T' });
        const failureNotification = notificationRegion.getByText('Invalid verification code');
        
        try {
            // Check if failure notification appears
            const isFailure = await failureNotification.isVisible({ timeout: 2000 }).catch(() => false);
            
            if (isFailure) {
                // Take screenshot on verification failure
                await this.takeScreenshot('SP_verification_failed.png');
                throw new Error('❌ Email verification failed: Invalid verification code');
            }
            
            // If no failure notification, wait for Terms and Conditions to confirm success
            const termsHeading = this.page.getByRole('heading', { name: 'Terms and Conditions', exact: true });
            const isSuccess = await termsHeading.isVisible({ timeout: 10000 }).catch(() => false);
            
            if (!isSuccess) {
                // Neither success nor failure detected
                await this.takeScreenshot('SP_verification_unknown.png');
                throw new Error('❌ Verification failed: Neither Terms and Conditions nor failure notification appeared');
            }
            
            console.log('✅ Email verified successfully! Terms and Conditions displayed.');
            
        } catch (error) {
            if (error.message.includes('Email verification failed') || error.message.includes('Verification failed')) {
                throw error; // Re-throw our custom errors
            }
            // Unexpected error
            await this.takeScreenshot('SP_verification_error.png');
            throw new Error(`❌ Verification error: ${error.message}`);
        }
        
        // Continue with registration if verification succeeded
        // Wait until terms container becomes visible
        const termsContainer = '.overflow-y-auto';
        await this.page.locator(termsContainer).first().waitFor({ state: 'visible', timeout: 10000 });
        
        // Scroll to bottom of terms and conditions to enable checkbox
        await this.page.locator(termsContainer).evaluate(el => {
            el.scrollTop = el.scrollHeight;
        });
        await this.page.waitForTimeout(1000);
        
        // Click Terms and Conditions checkbox
        await this.page.getByRole('checkbox', { name: 'I have read and agree to the' }).click();
        await this.page.waitForTimeout(500);
        
        // Click Complete Registration button
        await this.page.getByRole('button', { name: 'Complete Registration' }).click();
        
        // Wait for dashboard to load - check for specific Welcome heading with user name
        await this.page.getByRole('heading', { name: 'Welcome Test User', level: 1 }).waitFor({ state: 'visible', timeout: 30000 });
        
        // Wait 5 seconds for page to fully load after registration
        // await this.page.waitForTimeout(5000);
        
        console.log('✅ Registration completed and dashboard loaded');
    }

    /**
     * Simple sign in - assumes already on Service Provider page
     * @param {object} credentials - User credentials {email, password}
     */
    async signin(credentials) {
        await this.page.getByRole('tab', { name: 'Sign In' }).click();
        await this.page.waitForTimeout(500);
        
        await this.page.getByRole('textbox', { name: 'Email' }).click();
        await this.page.getByRole('textbox', { name: 'Email' }).fill(credentials.email);
        await this.page.waitForTimeout(300);
        
        await this.page.getByRole('textbox', { name: 'Password' }).click();
        await this.page.getByRole('textbox', { name: 'Password' }).fill(credentials.password);
        await this.page.waitForTimeout(300);
        
        await this.page.getByRole('button', { name: 'Sign In' }).click();
        await this.page.waitForTimeout(2000);
        
        console.log('✅ Signed in successfully');
    }

    /**
     * Login as a Service Provider
     * @param {object} credentials - User credentials {email, password}
     */
    async login(credentials) {
        await this.page.waitForTimeout(1000);
        
        // Check if user is already signed in
        const check = await this.VerifyIfUserIsSignedIn();
        if (check) {
            await this.signOut();
            await this.page.waitForTimeout(2000);
            await this.page.reload();
        }
        
        await this.page.getByRole('link', { name: 'Service Provider' }).click();
        await this.page.waitForTimeout(1000);
        await this.page.getByRole('tab', { name: 'Sign In' }).click();
        await this.page.waitForTimeout(1000);
        
        // Fill Email
        await this.page.getByRole('textbox', { name: 'Email' }).click();
        await this.page.waitForTimeout(300);
        await this.page.getByRole('textbox', { name: 'Email' }).fill(credentials.email);
        await this.page.waitForTimeout(1000);
        
        // Fill Password
        await this.page.getByRole('textbox', { name: 'Password' }).click();
        await this.page.waitForTimeout(300);
        await this.page.getByRole('textbox', { name: 'Password' }).fill(credentials.password);
        await this.page.waitForTimeout(1000);
        
        // Click Sign In button
        await this.page.getByRole('button', { name: 'Sign In' }).click();
        await this.page.waitForTimeout(2000);
    }

    async VerifyIfUserIsSignedIn() {
        try {
            const verify = this.page.getByRole('button', { name: 'Sign Out' });
            return await verify.isVisible({ timeout: 3000 });
        } catch (error) {
            return false;
        }
    }

    async signOut() {
        await this.page.waitForTimeout(400);
        await this.page.getByRole('button', { name: 'Sign Out' }).click();
        await this.page.waitForTimeout(2000);
        
        // Verify redirect to /ServiceProviders after sign out
        // await this.page.waitForURL(/.*\/ServiceProviders/, { timeout: 10000 });
        // console.log('✅ Signed out successfully, redirected to /ServiceProviders');
    }

    async verifySuccessMessage() {
        const notification = this.page.getByRole('region', { name: 'Notifications alt+T' });
        return await notification.isVisible();
    }

    /**
     * Verify service provider dashboard by checking the heading
     * @param {string} dashboardName - The name of the dashboard heading
     * @returns {Promise<boolean>} - Returns true if heading is visible
     */
    async verifyServiceProviderProfile(dashboardName) {
        
        const heading = this.page.getByRole('heading', { name: dashboardName });
        await heading.waitFor({ state: 'visible', timeout: 10000 });
        return await heading.isVisible();
    }

    /**
     * Take a screenshot and save with custom filename
     * @param {string} filename - Screenshot filename
     * @param {object} options - Optional screenshot options
     */
    async takeScreenshot(filename, options = {}) {
        const screenshotPath = `screenshots/${filename}`;
        await this.page.screenshot({ 
            path: screenshotPath,
            fullPage: options.fullPage || false,
            ...options
        });
        console.log(`📸 Screenshot saved: ${screenshotPath}`);
    }
    async clearDraftIfExists() {

        try {
            const isDraftVisible = await this.page.getByRole('button', { name: 'Clear Draft' }).isVisible({ timeout: 2000 }).catch(() => false);
            if (isDraftVisible) {
                console.log('🗑️ Found draft, clearing...');
                
                // Click Clear Draft only once and wait for navigation
                const navigationPromise = this.page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 15000 }).catch(() => {});
                await this.page.getByRole('button', { name: 'Clear Draft' }).click();
                await navigationPromise;
                
                // Wait for page to fully load after navigation
                await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
                await this.page.waitForTimeout(3000);
                
                // Wait for Dashboard link to verify page is stable
                await this.page.getByRole('link', { name: 'Dashboard' }).waitFor({ state: 'visible', timeout: 15000 });
                await this.page.waitForTimeout(5000);
                
                console.log('✅ Draft cleared and page fully loaded');
            } else {
                console.log('✓ No draft found, proceeding...');
                await this.page.waitForTimeout(1000);
            }
        } catch (error) {
            console.log('⚠️ Error checking draft:', error.message);
            await this.page.waitForTimeout(3000);
        }
    }
    async fillSPbusinessDetails(profileData) {

        const contantInformation = profileData.contactInformation;
        
        try {
            // Wait for Dashboard link to verify page is loaded
            await this.page.getByRole('link', { name: 'Dashboard' }).waitFor({ state: 'visible', timeout: 15000 });
            
            // Wait 5 seconds for the page to fully load all content
            await this.page.waitForTimeout(5000);
            
            // Scroll to top to ensure we're at the business info section
            await this.page.evaluate(() => window.scrollTo(0, 0));
            await this.page.waitForTimeout(500);
            
            console.log('📝 Starting to fill business details...');
            
            await fillField(this.page.getByRole('textbox', { name: 'Business Name' }), contantInformation.businessName, 'Business Name');
            await fillField(this.page.getByRole('textbox', { name: 'First Name' }), contantInformation.firstName, 'First Name');
            await fillField(this.page.getByRole('textbox', { name: 'Last Name' }), contantInformation.lastName, 'Last Name');

            await fillField(this.page.getByRole('textbox', { name: 'Street Address' }), contantInformation.streetAddress, 'Street Address');
            await fillField(this.page.getByRole('textbox', { name: 'City' }), contantInformation.city, 'City');
            await fillField(this.page.getByRole('textbox', { name: 'State' }), contantInformation.state, 'State');
            
            // Use more specific selector for Zip Code to avoid strict mode violation
            await fillField(this.page.getByRole('textbox', { name: 'ZIP Code *' }), contantInformation.zipCode, 'Zip Code');
            
            await fillField(this.page.getByRole('textbox', { name: 'Service Slogan' }), 'Sparkling Clean, Every Time," "We Clean, You Gleam," "Less Mess, More Peace," or "Your Clean Dream Team,', 'Service Slogan');

            await fillField(this.page.getByRole('textbox', { name: 'Phone Number *' }), contantInformation.phoneNumber, 'Phone Number');
            await fillField(this.page.getByRole('textbox', { name: 'Email Address *' }), contantInformation.emailAddress, 'Email Address');
            
            console.log('✅ Business details filled successfully');
        } catch (error) {
            console.error('❌ Error in fillSPbusinessDetails:', error.message);
            await this.takeScreenshot('fillSPbusinessDetails_error.png');
            throw error;
        }
    }

    // Upload company logo from Static/img
    async uploadBusinessLogo(fileName = 'BusinessLogo.jpg') {
        await this.#uploadFilesByText('Click to upload company logo', [fileName]);
    }

    // Upload business card from Static/img
    async uploadBusinessCard(fileName = 'BusniessCard.jpg') {
        await this.#uploadFilesByText('Click to upload business card', [fileName]);
    }

    // Upload multiple business images from Static/img; accepts images + optional captions (string or array)
    async uploadBusinessImages(files, captions = []) {
        const fileList = typeof files === 'string'
            ? files.split(',').map(f => f.trim()).filter(Boolean)
            : Array.isArray(files) ? files : [];
        if (fileList.length === 0) {
            console.warn('No images provided to uploadBusinessImages');
            return;
        }

        const captionList = typeof captions === 'string'
            ? captions.split(',').map(c => c.trim()).filter(Boolean)
            : Array.isArray(captions) ? captions : [];

        await this.#uploadFilesByText('Click to upload business images', fileList);

        // Fill image captions up to the number of provided captions
        const captionInputs = this.page.getByRole('textbox', { name: 'Image Caption' });
        const totalCaptions = Math.min(captionList.length, fileList.length);
        for (let i = 0; i < totalCaptions; i += 1) {
            const value = captionList[i];
            if (!value) continue;
            const input = i === 0 ? captionInputs.first() : captionInputs.nth(i);
            await fillField(input, value, `Image Caption ${i + 1}`);
        }
    }

    // Internal helper for file uploads using visible trigger text
    async #uploadFilesByText(triggerText, fileNames) {
        const files = fileNames.map(name => path.join(__dirname, '..', '..', 'Static', 'img', name));
        const [fileChooser] = await Promise.all([
            this.page.waitForEvent('filechooser', { timeout: 10000 }),
            this.page.getByText(triggerText).click()
        ]);
        await fileChooser.setFiles(files);
        await this.page.waitForTimeout(1000);
        console.log(`📁 Uploaded files for ${triggerText}: ${fileNames.join(', ')}`);
    }
    async fillSPContactInformation(profileData) {
        const contantInformation = profileData.contactInformation;

        await fillField(LocalsElements.phoneNumberField, contantInformation.phoneNumber, 'Phone Number');
        await fillField(LocalsElements.emailAddressField, contantInformation.emailAddress, 'Email Address');
    }

    async verifyPrimaryZip(zipCode){
        await this.page.getByText(zipCode + ' Primary').isVisible();
    }

    async fillSocialLinks(links) {
        const entries = [
            ['Website URL', links.website],
            ['Facebook', links.facebook],
            ['Instagram', links.instagram],
            ['Twitter', links.twitter],
            ['TikTok', links.tiktok],
            ['Pinterest', links.pinterest],
            ['YouTube', links.youtube]
        ];

        for (const [label, value] of entries) {
            if (!value) continue;
            await fillField(this.page.getByRole('textbox', { name: label }), value, label);
        }
    }

    async fillCampaignDetails(campaign) {
        if (!campaign) return;

        const {
            summary = '',
            discountType = 'Percentage (%)',
            discountValue = '0',
            details = ''
        } = campaign;

        await fillField(this.page.getByRole('textbox', { name: 'Campaign Summary' }), summary, 'Campaign Summary');

        const discountCombo = this.page.getByRole('combobox').filter({ hasText: 'Select discount type' });
        await discountCombo.click();
        await this.page.getByRole('option', { name: discountType }).click();

        const discountField = discountType.includes('%')
            ? this.page.getByRole('spinbutton', { name: 'Discount Value (%)' })
            : this.page.getByRole('spinbutton', { name: 'Discount Value ($)' });
        await fillField(discountField, discountValue, 'Campaign Discount Value');

        await fillField(this.page.getByRole('textbox', { name: 'Campaign Details' }), details, 'Campaign Details');
    }

    async verifyAutoSave() {
        console.log('🔍 Testing auto-save feature...');
        
        // Make a small edit to trigger auto-save
        const testField = this.page.getByRole('textbox', { name: 'Campaign Summary' });
        await testField.click();
        await testField.fill('Auto-save test ' + Date.now());
        
        // Wait for "Saving..." indicator to appear
        const savingIndicator = this.page.locator('div').filter({ hasText: /^Saving\.\.\.$/ });
        await savingIndicator.waitFor({ state: 'visible', timeout: 5000 });
        console.log('⏳ Auto-save triggered: Saving...');
        
        // Wait for "Saved!" to appear in the save button
        const saveButton = this.page.getByRole('button', { name: /Save progress without/ });
        await saveButton.getByText('Saved!').waitFor({ state: 'visible', timeout: 10000 });
        console.log('✅ Auto-save completed: Saved!');
        
        await this.page.waitForTimeout(1000);
        return true;
    }

    async saveProgress() {
        console.log('💾 Clicking Save Progress button...');
        await this.page.getByRole('button', { name: /Save progress without/ }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Save Progress clicked');
    }

    async takeStatusScreenshot(filename = 'draft-status.png') {
        console.log('📸 Capturing Draft Status...');
        const statusElement = this.page.getByRole('status');
        
        try {
            await statusElement.waitFor({ state: 'visible', timeout: 5000 });
            const statusText = await statusElement.textContent();
            console.log(`📊 Draft Status: ${statusText}`);
            
            await this.takeScreenshot(filename);
            console.log(`✓ Status screenshot saved: ${filename}`);
        } catch (error) {
            console.log(`⚠️ Could not capture status: ${error.message}`);
            // Still capture full page screenshot even if status not visible
            await this.takeScreenshot(filename);
        }
    }

    async waitForSavedState(contextLabel = '') {
        const saveButton = this.page.getByRole('button', { name: /Save progress without/ });
        await saveButton.getByText('Saved!').waitFor({ state: 'visible', timeout: 15000 });
        await this.page.waitForTimeout(500);
        if (contextLabel) {
            console.log(`✓ Saved! state observed (${contextLabel})`);
        }
    }

    async submitForApproval() {
        console.log('🚀 Submitting for approval (bypass)...');

        // Ensure save shows "Saved!" before submitting
        await this.waitForSavedState('before submit');
        await this.page.waitForTimeout(3000); // wait 3 sec after Saved! is visible

        // Click Submit for Approval (Bypass)
        const submitButton = this.page.getByRole('button', { name: 'Submit for Approval (Bypass' });
        await submitButton.click();

        // Wait for status update and capture screenshot
        const statusElement = this.page.getByRole('status');
        let statusText = '';

        try {
            await statusElement.waitFor({ state: 'visible', timeout: 10000 });
            statusText = (await statusElement.textContent() || '').trim();
            console.log(`📊 Submission status: ${statusText}`);
        } catch (error) {
            console.log(`⚠️ Status element not visible after submit: ${error.message}`);
        }

        const isFailure = /Submission Error/i.test(statusText);
        const filename = isFailure ? 'SP_submit_failed.png' : 'SP_submit_status.png';

        await this.takeScreenshot(filename);

        if (isFailure) {
            console.log('❌ Submission error detected, screenshot captured.');
        } else {
            console.log('✅ Submission completed, status screenshot captured.');
        }

        // Verify submission notification "Submitted for Review"
        let notificationSeen = false;
        try {
            const notificationRegion = this.page.getByRole('region', { name: 'Notifications alt+T' });
            const submittedNotif = notificationRegion.getByText('Submitted for Review');
            await submittedNotif.waitFor({ state: 'visible', timeout: 10000 });
            notificationSeen = true;
            console.log('🔔 Notification observed: Submitted for Review');
            await this.takeScreenshot('SP_submit_notification.png');
        } catch (error) {
            console.log(`⚠️ Submission notification not observed: ${error.message}`);
        }

        // Verify redirect to /LocalServices_Dashboard
        let urlVerified = false;
        try {
            await this.page.waitForURL(/.*\/LocalServices_Dashboard$/, { timeout: 10000 });
            const currentUrl = this.page.url();
            if (currentUrl.includes('/LocalServices_Dashboard')) {
                urlVerified = true;
                console.log(`🌐 Redirect verified: ${currentUrl}`);
                await this.takeScreenshot('SP_submit_redirect_dashboard.png');
            }
        } catch (error) {
            console.log(`⚠️ Redirect to /LocalServices_Dashboard not verified: ${error.message}`);
        }

        // Verify business pending heading
        let pendingHeadingSeen = false;
        try {
            const pendingHeading = this.page.getByRole('heading', { name: 'Business Pending Approval' });
            pendingHeadingSeen = await pendingHeading.isVisible({ timeout: 10000 }).catch(() => false);
            if (pendingHeadingSeen) {
                console.log('🕒 Business Pending Approval heading visible');
                await this.takeScreenshot('SP_pending_heading.png');
            } else {
                console.log('⚠️ Business Pending Approval heading not visible');
            }
        } catch (error) {
            console.log(`⚠️ Error verifying pending heading: ${error.message}`);
        }

        return { statusText, isFailure, notificationSeen, urlVerified, pendingHeadingSeen };
    }
}