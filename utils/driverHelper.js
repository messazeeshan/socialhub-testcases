const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
require('dotenv').config();

/**
 * Creates and configures a Chrome WebDriver instance
 * Supports both headless and headful modes
 * @returns {Promise<WebDriver>} Configured WebDriver instance
 */
async function createDriver() {
    const options = new chrome.Options();
    
    // Headless mode configuration for CI/CD environments
    const isHeadless = process.env.HEADLESS === 'true' || process.env.CI === 'true';
    
    if (isHeadless) {
        options.addArguments('--headless=new');
        console.log('Running in headless mode');
    }
    
    // Essential Chrome arguments for stability
    options.addArguments('--no-sandbox');
    options.addArguments('--disable-dev-shm-usage');
    options.addArguments('--disable-gpu');
    options.addArguments('--window-size=1920,1080');
    options.addArguments('--disable-extensions');
    options.addArguments('--disable-blink-features=AutomationControlled');
    options.addArguments('--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    
    // Ignore certificate errors
    options.addArguments('--ignore-certificate-errors');
    options.addArguments('--allow-insecure-localhost');
    
    // Build the driver
    const driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();
    
    // Set timeouts
    await driver.manage().setTimeouts({
        implicit: parseInt(process.env.IMPLICIT_WAIT) || 10000,
        pageLoad: parseInt(process.env.PAGE_LOAD_TIMEOUT) || 30000,
        script: 30000
    });
    
    return driver;
}

/**
 * Safely quits the driver instance
 * @param {WebDriver} driver - The WebDriver instance to quit
 */
async function quitDriver(driver) {
    if (driver) {
        try {
            await driver.quit();
        } catch (error) {
            console.error('Error quitting driver:', error.message);
        }
    }
}

/**
 * Takes a screenshot and saves it
 * @param {WebDriver} driver - The WebDriver instance
 * @param {string} filename - Name for the screenshot file
 */
async function takeScreenshot(driver, filename) {
    try {
        const fs = require('fs');
        const path = require('path');
        
        const screenshot = await driver.takeScreenshot();
        const screenshotDir = path.join(__dirname, '../screenshots');
        
        if (!fs.existsSync(screenshotDir)) {
            fs.mkdirSync(screenshotDir, { recursive: true });
        }
        
        const filepath = path.join(screenshotDir, `${filename}_${Date.now()}.png`);
        fs.writeFileSync(filepath, screenshot, 'base64');
        console.log(`Screenshot saved: ${filepath}`);
    } catch (error) {
        console.error('Error taking screenshot:', error.message);
    }
}

/**
 * Waits for an element to be visible
 * @param {WebDriver} driver - The WebDriver instance
 * @param {By} locator - The element locator
 * @param {number} timeout - Timeout in milliseconds
 */
async function waitForElement(driver, locator, timeout = 10000) {
    const { until } = require('selenium-webdriver');
    await driver.wait(until.elementLocated(locator), timeout);
    await driver.wait(until.elementIsVisible(driver.findElement(locator)), timeout);
}

/**
 * Gets the base URL from environment or default
 * @returns {string} Base URL for the application
 */
function getBaseUrl() {
    return process.env.BASE_URL || 'http://localhost:3000';
}

module.exports = {
    createDriver,
    quitDriver,
    takeScreenshot,
    waitForElement,
    getBaseUrl
};
