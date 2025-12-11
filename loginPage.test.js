const { By, until } = require('selenium-webdriver');
const { expect } = require('chai');
const { createDriver, quitDriver, takeScreenshot, getBaseUrl } = require('../utils/driverHelper');

describe('SocialHub Login Page Tests', function() {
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
     * Test Case 11: Verify Login Page Loads Successfully
     */
    it('TC11: Should load the login page successfully', async function() {
        this.timeout(20000);
        
        await driver.get(`${baseUrl}/login`);
        
        // Wait for page to load
        await driver.wait(until.elementLocated(By.css('h1')), 10000);
        
        const title = await driver.getTitle();
        expect(title).to.not.be.empty;
        
        await takeScreenshot(driver, 'login_page_loaded');
        console.log('✓ Login page loaded successfully');
    });

    /**
     * Test Case 12: Verify Login Page Heading
     */
    it('TC12: Should display "Welcome Back!" heading', async function() {
        this.timeout(15000);
        
        await driver.get(`${baseUrl}/login`);
        
        const heading = await driver.findElement(By.css('h1'));
        const headingText = await heading.getText();
        
        expect(headingText).to.equal('Welcome Back!');
        
        await takeScreenshot(driver, 'login_heading');
        console.log('✓ Login heading verified');
    });

    /**
     * Test Case 13: Verify Google Sign-In Button Exists
     */
    it('TC13: Should display Google sign-in button', async function() {
        this.timeout(15000);
        
        await driver.get(`${baseUrl}/login`);
        
        const signInButton = await driver.findElement(By.css('button'));
        const buttonText = await signInButton.getText();
        const isDisplayed = await signInButton.isDisplayed();
        
        expect(isDisplayed).to.be.true;
        expect(buttonText).to.include('Sign in with Google');
        
        await takeScreenshot(driver, 'google_signin_button');
        console.log('✓ Google sign-in button verified');
    });

    /**
     * Test Case 14: Verify Login Page Description
     */
    it('TC14: Should display login page description', async function() {
        this.timeout(15000);
        
        await driver.get(`${baseUrl}/login`);
        
        const description = await driver.findElement(By.css('p.text-gray-600'));
        const descText = await description.getText();
        
        expect(descText).to.include('Login to access your dashboard');
        
        console.log('✓ Login description verified');
    });

    /**
     * Test Case 15: Verify Login Page Layout
     */
    it('TC15: Should have two-column layout with image and form', async function() {
        this.timeout(15000);
        
        await driver.get(`${baseUrl}/login`);
        
        // Check for two-column layout
        const leftSection = await driver.findElement(By.css('div.md\\:w-1\\/2'));
        const isDisplayed = await leftSection.isDisplayed();
        
        expect(isDisplayed).to.be.true;
        
        console.log('✓ Two-column layout verified');
    });

    /**
     * Test Case 16: Verify Login Form Container Styling
     */
    it('TC16: Should have white container with shadow for login form', async function() {
        this.timeout(15000);
        
        await driver.get(`${baseUrl}/login`);
        
        const formContainer = await driver.findElement(By.css('div.bg-white.rounded-xl.shadow-xl'));
        const isDisplayed = await formContainer.isDisplayed();
        
        expect(isDisplayed).to.be.true;
        
        await takeScreenshot(driver, 'login_form_container');
        console.log('✓ Login form container styling verified');
    });

    /**
     * Test Case 17: Verify Background Image on Login Page
     */
    it('TC17: Should display background image on left side', async function() {
        this.timeout(15000);
        
        await driver.get(`${baseUrl}/login`);
        
        const imageSection = await driver.findElement(By.css('div.bg-cover.bg-center'));
        const backgroundImage = await imageSection.getCssValue('background-image');
        
        expect(backgroundImage).to.include('url');
        
        console.log('✓ Background image verified');
    });

    /**
     * Test Case 18: Verify Sign-In Button is Clickable
     */
    it('TC18: Should have clickable sign-in button', async function() {
        this.timeout(15000);
        
        await driver.get(`${baseUrl}/login`);
        
        const signInButton = await driver.findElement(By.css('button'));
        const isEnabled = await signInButton.isEnabled();
        
        expect(isEnabled).to.be.true;
        
        console.log('✓ Sign-in button is clickable');
    });

    /**
     * Test Case 19: Verify Login Page Responsive Classes
     */
    it('TC19: Should have responsive design classes', async function() {
        this.timeout(15000);
        
        await driver.get(`${baseUrl}/login`);
        
        const mainContainer = await driver.findElement(By.css('div.min-h-screen'));
        const classes = await mainContainer.getAttribute('class');
        
        expect(classes).to.include('flex-col');
        expect(classes).to.include('md:flex-row');
        
        console.log('✓ Responsive classes verified');
    });

    /**
     * Test Case 20: Verify Login Button Hover State
     */
    it('TC20: Should have hover state styling on login button', async function() {
        this.timeout(15000);
        
        await driver.get(`${baseUrl}/login`);
        
        const signInButton = await driver.findElement(By.css('button'));
        const classes = await signInButton.getAttribute('class');
        
        expect(classes).to.include('hover:bg-blue-700');
        
        console.log('✓ Login button hover state verified');
    });
});
