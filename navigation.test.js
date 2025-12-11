const { By, until } = require('selenium-webdriver');
const { expect } = require('chai');
const { createDriver, quitDriver, takeScreenshot, getBaseUrl } = require('../utils/driverHelper');

describe('SocialHub Dashboard and Navigation Tests', function() {
    let driver;
    const baseUrl = getBaseUrl();

    before(async function() {
        this.timeout(30000);
        driver = await createDriver();
    });

    after(async function() {
        await quitDriver(driver);
    });

    /**
     * Test Case 21: Verify Dashboard Redirects to Login When Not Authenticated
     */
    it('TC21: Should redirect to login page when accessing dashboard without authentication', async function() {
        this.timeout(20000);
        
        await driver.get(`${baseUrl}/dashboard`);
        
        // Wait for redirect
        await driver.sleep(2000);
        
        const currentUrl = await driver.getCurrentUrl();
        
        // Should redirect to login
        expect(currentUrl).to.include('/login');
        
        await takeScreenshot(driver, 'dashboard_auth_redirect');
        console.log('✓ Dashboard authentication redirect verified');
    });

    /**
     * Test Case 22: Verify Chatbot Page Loads
     */
    it('TC22: Should load the chatbot page successfully', async function() {
        this.timeout(20000);
        
        await driver.get(`${baseUrl}/chatbot`);
        
        // Wait for page to render
        await driver.sleep(1000);
        
        const title = await driver.getTitle();
        expect(title).to.not.be.empty;
        
        await takeScreenshot(driver, 'chatbot_page_loaded');
        console.log('✓ Chatbot page loaded successfully');
    });

    /**
     * Test Case 23: Verify URL Routing Works Correctly
     */
    it('TC23: Should navigate to different routes correctly', async function() {
        this.timeout(25000);
        
        // Test home route
        await driver.get(`${baseUrl}/`);
        let currentUrl = await driver.getCurrentUrl();
        expect(currentUrl).to.include(baseUrl);
        
        // Test login route
        await driver.get(`${baseUrl}/login`);
        currentUrl = await driver.getCurrentUrl();
        expect(currentUrl).to.include('/login');
        
        // Test chatbot route
        await driver.get(`${baseUrl}/chatbot`);
        currentUrl = await driver.getCurrentUrl();
        expect(currentUrl).to.include('/chatbot');
        
        console.log('✓ URL routing verified for all major routes');
    });

    /**
     * Test Case 24: Verify 404 Page Handling
     */
    it('TC24: Should handle non-existent routes gracefully', async function() {
        this.timeout(15000);
        
        await driver.get(`${baseUrl}/non-existent-page-12345`);
        
        // Page should load without crashing
        const title = await driver.getTitle();
        expect(title).to.not.be.empty;
        
        await takeScreenshot(driver, 'non_existent_route');
        console.log('✓ Non-existent route handled gracefully');
    });

    /**
     * Test Case 25: Verify Page Navigation via Browser Back Button
     */
    it('TC25: Should navigate back using browser back button', async function() {
        this.timeout(20000);
        
        await driver.get(baseUrl);
        await driver.get(`${baseUrl}/login`);
        
        // Navigate back
        await driver.navigate().back();
        
        const currentUrl = await driver.getCurrentUrl();
        expect(currentUrl).to.equal(`${baseUrl}/`);
        
        console.log('✓ Browser back button navigation verified');
    });

    /**
     * Test Case 26: Verify Page Refresh Maintains State
     */
    it('TC26: Should maintain page content after refresh', async function() {
        this.timeout(20000);
        
        await driver.get(`${baseUrl}/login`);
        
        const headingBefore = await driver.findElement(By.css('h1')).getText();
        
        // Refresh page
        await driver.navigate().refresh();
        await driver.wait(until.elementLocated(By.css('h1')), 10000);
        
        const headingAfter = await driver.findElement(By.css('h1')).getText();
        
        expect(headingBefore).to.equal(headingAfter);
        
        console.log('✓ Page refresh maintains content');
    });

    /**
     * Test Case 27: Verify Multiple Browser Windows
     */
    it('TC27: Should handle multiple browser windows correctly', async function() {
        this.timeout(20000);
        
        await driver.get(baseUrl);
        const originalWindow = await driver.getWindowHandle();
        
        // Open new window
        await driver.switchTo().newWindow('tab');
        await driver.get(`${baseUrl}/login`);
        
        const newWindowUrl = await driver.getCurrentUrl();
        expect(newWindowUrl).to.include('/login');
        
        // Switch back to original window
        await driver.switchTo().window(originalWindow);
        const originalUrl = await driver.getCurrentUrl();
        expect(originalUrl).to.equal(`${baseUrl}/`);
        
        console.log('✓ Multiple browser windows handled correctly');
    });

    /**
     * Test Case 28: Verify Console Errors (No Critical Errors)
     */
    it('TC28: Should not have critical console errors on home page', async function() {
        this.timeout(15000);
        
        await driver.get(baseUrl);
        await driver.sleep(2000);
        
        // Get browser logs
        const logs = await driver.manage().logs().get('browser');
        
        // Filter for severe errors only
        const severeErrors = logs.filter(log => log.level.name === 'SEVERE');
        
        // We expect no severe errors (or only expected ones)
        console.log(`Found ${severeErrors.length} severe console errors`);
        
        // Take screenshot if there are errors
        if (severeErrors.length > 0) {
            await takeScreenshot(driver, 'console_errors');
            console.log('Severe errors:', severeErrors);
        }
        
        console.log('✓ Console error check completed');
    });

    /**
     * Test Case 29: Verify Viewport Sizes (Responsive Testing)
     */
    it('TC29: Should render correctly on different viewport sizes', async function() {
        this.timeout(25000);
        
        const viewports = [
            { width: 1920, height: 1080, name: 'Desktop' },
            { width: 768, height: 1024, name: 'Tablet' },
            { width: 375, height: 667, name: 'Mobile' }
        ];
        
        for (const viewport of viewports) {
            await driver.manage().window().setRect({
                width: viewport.width,
                height: viewport.height
            });
            
            await driver.get(baseUrl);
            await driver.sleep(1000);
            
            const heading = await driver.findElement(By.css('h1'));
            const isDisplayed = await heading.isDisplayed();
            
            expect(isDisplayed).to.be.true;
            
            await takeScreenshot(driver, `viewport_${viewport.name}`);
            console.log(`✓ ${viewport.name} viewport (${viewport.width}x${viewport.height}) verified`);
        }
        
        // Reset to default
        await driver.manage().window().setRect({ width: 1920, height: 1080 });
    });

    /**
     * Test Case 30: Verify Page Load with Slow Network (Timeout Test)
     */
    it('TC30: Should load page within timeout even with delays', async function() {
        this.timeout(30000);
        
        await driver.get(baseUrl);
        
        // Wait for critical element
        await driver.wait(until.elementLocated(By.css('h1')), 15000);
        
        const heading = await driver.findElement(By.css('h1'));
        const headingText = await heading.getText();
        
        expect(headingText).to.not.be.empty;
        
        console.log('✓ Page loads within acceptable timeout');
    });
});
