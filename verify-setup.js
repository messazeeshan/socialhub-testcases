#!/usr/bin/env node

/**
 * Verification Script for Selenium Test Suite
 * Checks if all required files and dependencies are present
 */

const fs = require('fs');
const path = require('path');

console.log('======================================');
console.log('  Test Suite Verification');
console.log('======================================\n');

let allChecksPass = true;

// Required files
const requiredFiles = [
    'package.json',
    '.env.example',
    'homePage.test.js',
    'loginPage.test.js',
    'navigation.test.js',
    'utils/driverHelper.js',
    'README.md',
    'QUICK_START.md',
    'TEST_SUMMARY.md',
    'run-tests.sh',
    'run-tests.bat',
    'run-tests.ps1',
    'Dockerfile',
    'Jenkinsfile',
    'ec2-setup.sh',
    '.gitignore'
];

// Check required files
console.log('Checking required files...');
requiredFiles.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (fs.existsSync(filePath)) {
        console.log(`  ✓ ${file}`);
    } else {
        console.log(`  ✗ ${file} - MISSING`);
        allChecksPass = false;
    }
});

console.log('\nChecking directories...');
const requiredDirs = ['utils'];
requiredDirs.forEach(dir => {
    const dirPath = path.join(__dirname, dir);
    if (fs.existsSync(dirPath)) {
        console.log(`  ✓ ${dir}/`);
    } else {
        console.log(`  ✗ ${dir}/ - MISSING`);
        allChecksPass = false;
    }
});

// Check if .env exists
console.log('\nChecking configuration...');
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
    console.log('  ✓ .env file exists');
} else {
    console.log('  ⚠ .env file not found (will be created from .env.example)');
}

// Count test cases
console.log('\nCounting test cases...');
let totalTests = 0;
const testFiles = ['homePage.test.js', 'loginPage.test.js', 'navigation.test.js'];

testFiles.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, 'utf8');
        const matches = content.match(/it\(/g);
        const count = matches ? matches.length : 0;
        totalTests += count;
        console.log(`  ${file}: ${count} tests`);
    }
});

console.log(`  Total: ${totalTests} test cases`);

// Check package.json
console.log('\nChecking package.json...');
const packagePath = path.join(__dirname, 'package.json');
if (fs.existsSync(packagePath)) {
    const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    const requiredDeps = ['selenium-webdriver', 'chromedriver', 'mocha', 'chai', 'dotenv'];
    
    requiredDeps.forEach(dep => {
        if (packageJson.dependencies && packageJson.dependencies[dep]) {
            console.log(`  ✓ ${dep}`);
        } else {
            console.log(`  ✗ ${dep} - MISSING`);
            allChecksPass = false;
        }
    });
}

console.log('\n======================================');
if (allChecksPass && totalTests >= 30) {
    console.log('  ✓ All checks passed!');
    console.log(`  ✓ ${totalTests} test cases found`);
    console.log('======================================\n');
    console.log('Next steps:');
    console.log('1. Run: npm install');
    console.log('2. Ensure your app is running at http://localhost:3000');
    console.log('3. Run: npm test');
    process.exit(0);
} else {
    console.log('  ✗ Some checks failed');
    console.log('======================================\n');
    console.log('Please ensure all required files are present');
    process.exit(1);
}
