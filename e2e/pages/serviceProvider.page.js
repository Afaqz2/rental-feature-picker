import { Urls } from '../../urls';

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

    async signUpVerification(credentials, serviceProviderType, verificationCode = '123456') {
        // Wait for verification UI to appear
        await this.page.getByRole('textbox').first().waitFor({ state: 'visible', timeout: 30000 });
        
        // Fill Verification Code
        const verificationInput = this.page.getByRole('textbox').first();
        await verificationInput.click();
        await verificationInput.fill(verificationCode);
        
        // Click Verify Code button
        await this.page.getByRole('button', { name: 'Verify Code' }).click();
        
        // Wait for notifications to process (first "Verification email sent!", then success/failure)
        await this.page.waitForTimeout(5000);
        
        // Get the notification region and text
        const notificationRegion = this.page.getByRole('region', { name: 'Notifications alt+T' });
        const notificationItem = notificationRegion.getByRole('listitem');
        
        // Get the final notification text
        const notificationText = await notificationItem.textContent();
        
        // Check for verification result
        try {
            const result = notificationText.includes('Email verified successfully!') ? 'success' : 
                          notificationText.includes('Invalid verification code') ? 'failure' : 'unknown';
            
            if (result === 'failure') {
                // Take screenshot on verification failure
                await this.takeScreenshot('SP_verification_failed.png');
                throw new Error('❌ Email verification failed: Invalid verification code');
            }
            
            if (result === 'unknown') {
                // If neither expected notification appears, take screenshot and fail
                await this.takeScreenshot('SP_verification_unknown.png');
                throw new Error(`❌ Verification failed: Unexpected notification - "${notificationText}"`);
            }
            
            console.log('✅ Email verified successfully!');
            
        } catch (error) {
            if (error.message.includes('Email verification failed') || error.message.includes('Unexpected notification')) {
                throw error; // Re-throw our custom errors
            }
            // If notification region doesn't appear, take screenshot and fail
            await this.takeScreenshot('SP_verification_no_popup.png');
            throw new Error('❌ Verification failed: No notification popup appeared');
        }
        
        // Continue with registration if verification succeeded
        // Wait until verification modal disappears or terms container becomes visible
        const termsContainer = '.overflow-y-auto';
        await this.page.locator(termsContainer).first().waitFor({ state: 'visible', timeout: 20000 });
        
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
        
        // Wait for registration to complete
        await Promise.race([
            this.page.getByRole('button', { name: 'Sign Out' }).waitFor({ state: 'visible', timeout: 20000 }),
            // this.page.getByRole('region', { name: 'Notifications alt+T' }).waitFor({ state: 'visible', timeout: 20000 })
        ]).catch(() => {});

        await this.page.waitForTimeout(2000);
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
}
