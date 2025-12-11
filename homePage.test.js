const { By, until, Key } = require('selenium-webdriver');
const { expect } = require('chai');
const { createDriver, quitDriver, takeScreenshot, getBaseUrl } = require('../utils/driverHelper');

describe('SocialHub Home Page Tests', function() {
    let driver;
    const baseUrl = getBaseUrl();

    // Set up driver before tests
    before(async function() {
        this.timeout(30000);
        driver = await createDriver();
    });

    // Quit driver after tests
    after(async function() {
        await quitDriver(driver);
    });

    /**
     * Test Case 1: Verify Home Page Loads Successfully
     */
    it('TC01: Should load the home page successfully', async function() {
        this.timeout(20000);
        
        await driver.get(baseUrl);
        const title = await driver.getTitle();
        
        // Verify the page loaded
        expect(title).to.not.be.empty;
        
        // Take screenshot for documentation
        await takeScreenshot(driver, 'home_page_loaded');
        
        console.log('✓ Home page loaded successfully');
    });

    /**
     * Test Case 2: Verify Page Title and Heading
     */
    it('TC02: Should display correct page title and main heading', async function() {
        this.timeout(15000);
        
        await driver.get(baseUrl);
        
        // Check for main heading
        const heading = await driver.findElement(By.css('h1'));
        const headingText = await heading.getText();
        
        expect(headingText).to.include('Social Media Analytics');
        
        await takeScreenshot(driver, 'home_page_heading');
        console.log('✓ Page heading verified:', headingText);
    });

    /**
     * Test Case 3: Verify Login Button Exists and is Clickable
     */
    it('TC03: Should have a visible and clickable login button', async function() {
        this.timeout(15000);
        
        await driver.get(baseUrl);
        
        // Find login button
        const loginButton = await driver.findElement(By.css('button'));
        const isDisplayed = await loginButton.isDisplayed();
        const buttonText = await loginButton.getText();
        
        expect(isDisplayed).to.be.true;
        expect(buttonText).to.equal('Login');
        
        await takeScreenshot(driver, 'login_button_visible');
        console.log('✓ Login button is visible and has correct text');
    });

    /**
     * Test Case 4: Verify Page Description Text
     */
    it('TC04: Should display descriptive text about the application', async function() {
        this.timeout(15000);
        
        await driver.get(baseUrl);
        
        // Find description paragraph
        const description = await driver.findElement(By.css('p.text-gray-600'));
        const descText = await description.getText();
        
        expect(descText).to.include('Track, analyze');
        expect(descText.length).to.be.greaterThan(20);
        
        console.log('✓ Description text verified');
    });

    /**
     * Test Case 5: Verify Image Element Loads
     */
    it('TC05: Should load and display the analytics image', async function() {
        this.timeout(15000);
        
        await driver.get(baseUrl);
        
        // Find image element
        const image = await driver.findElement(By.css('img[alt="Social Media Analytics"]'));
        const isDisplayed = await image.isDisplayed();
        const imgSrc = await image.getAttribute('src');
        
        expect(isDisplayed).to.be.true;
        expect(imgSrc).to.not.be.empty;
        
        await takeScreenshot(driver, 'image_loaded');
        console.log('✓ Image element loaded successfully');
    });

    /**
     * Test Case 6: Verify Navigation to Login Page
     */
    it('TC06: Should navigate to login page when clicking login button', async function() {
        this.timeout(20000);
        
        await driver.get(baseUrl);
        
        // Click login button
        const loginButton = await driver.findElement(By.css('button'));
        await loginButton.click();
        
        // Wait for navigation
        await driver.wait(until.urlContains('/login'), 10000);
        
        const currentUrl = await driver.getCurrentUrl();
        expect(currentUrl).to.include('/login');
        
        await takeScreenshot(driver, 'navigated_to_login');
        console.log('✓ Successfully navigated to login page');
    });

    /**
     * Test Case 7: Verify Page Styling and Layout
     */
    it('TC07: Should have correct styling classes applied', async function() {
        this.timeout(15000);
        
        await driver.get(baseUrl);
        
        // Check main container has correct classes
        const mainDiv = await driver.findElement(By.css('div.min-h-screen'));
        const classes = await mainDiv.getAttribute('class');
        
        expect(classes).to.include('min-h-screen');
        expect(classes).to.include('flex');
        expect(classes).to.include('bg-gradient-to-b');
        
        console.log('✓ Styling classes verified');
    });

    /**
     * Test Case 8: Verify Responsive Design Elements
     */
    it('TC08: Should display responsive layout elements', async function() {
        this.timeout(15000);
        
        await driver.get(baseUrl);
        
        // Check for max-width container
        const contentContainer = await driver.findElement(By.css('.max-w-2xl'));
        const isDisplayed = await contentContainer.isDisplayed();
        
        expect(isDisplayed).to.be.true;
        
        console.log('✓ Responsive layout elements present');
    });

    /**
     * Test Case 9: Verify Link Element Has Correct Href
     */
    it('TC09: Should have correct link href for login navigation', async function() {
        this.timeout(15000);
        
        await driver.get(baseUrl);
        
        // Find the link element (Next.js Link component renders as <a>)
        const link = await driver.findElement(By.css('a[href="/login"]'));
        const href = await link.getAttribute('href');
        
        expect(href).to.include('/login');
        
        console.log('✓ Login link href verified');
    });

    /**
     * Test Case 10: Verify Page Load Performance
     */
    it('TC10: Should load home page within acceptable time', async function() {
        this.timeout(20000);
        
        const startTime = Date.now();
        await driver.get(baseUrl);
        
        // Wait for main heading to be visible
        await driver.wait(until.elementLocated(By.css('h1')), 10000);
        const endTime = Date.now();
        
        const loadTime = endTime - startTime;
        
        expect(loadTime).to.be.lessThan(10000); // Should load in less than 10 seconds
        
        console.log(`✓ Page loaded in ${loadTime}ms`);
    });
});
