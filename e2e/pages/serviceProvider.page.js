import { Urls } from '../../urls';
import { fillField } from '../helpers/shared';
import { LocalsElements } from '../elements/locals.elements';   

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
        await this.page.waitForTimeout(5000);
        
        console.log('✅ Registration completed and dashboard loaded');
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
        await this.page.waitForTimeout(1000);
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
                await this.page.getByRole('button', { name: 'Clear Draft' }).click();
                await this.page.getByRole('button', { name: 'Clear Draft' }).click();
                
                // Wait for page to refresh after clearing draft
                await this.page.waitForTimeout(3000);
                await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
                
                // Wait for Dashboard link to verify page is stable
                await this.page.getByRole('link', { name: 'Dashboard' }).waitFor({ state: 'visible', timeout: 10000 });
                await this.page.waitForTimeout(5000);
                
                console.log('✅ Draft cleared and page fully loaded');
            } else {
                console.log('✓ No draft found, proceeding...');
                await this.page.waitForTimeout(1000);
            }
        } catch (error) {
            console.log('⚠️ Error checking draft:', error.message);
            // await this.page.waitForTimeout(2000);
        }
    }
    async fillSPbusinessDetails(profileData) {

        const contantInformation = profileData.contactInformation;
        
        // Wait for Dashboard link to verify page is loaded
        await this.page.getByRole('link', { name: 'Dashboard' }).waitFor({ state: 'visible', timeout: 15000 }).catch(() => {});
        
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
        await fillField(this.page.getByRole('textbox', { name: 'Zip Code' }), contantInformation.zipCode, 'Zip Code');
        await fillField(this.page.getByRole('textbox', { name: 'Service Slogan' }), 'Sparkling Clean, Every Time," "We Clean, You Gleam," "Less Mess, More Peace," or "Your Clean Dream Team,', 'Service Slogan');

        await fillField(this.page.getByRole('textbox', { name: 'Phone Number *' }), contantInformation.phoneNumber, 'Phone Number');
        await fillField(this.page.getByRole('textbox', { name: 'Email Address *' }), contantInformation.emailAddress, 'Email Address');
        
        console.log('✅ Business details filled successfully');
    }
    async fillSPContactInformation(profileData) {
        const contantInformation = profileData.contactInformation;

        await fillField(LocalsElements.phoneNumberField, contantInformation.phoneNumber, 'Phone Number');
        await fillField(LocalsElements.emailAddressField, contantInformation.emailAddress, 'Email Address');
    }
}