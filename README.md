# SocialHub Selenium Test Suite

Comprehensive automated testing suite for the SocialHub application using Selenium WebDriver with headless Chrome support for CI/CD integration.

## 📋 Overview

This test suite contains **30 automated test cases** covering:
- Home page functionality and UI elements
- Login page components and authentication flow
- Dashboard access control and authorization
- Navigation and routing
- Responsive design testing
- Performance validation
- Error handling

## 🚀 Features

- ✅ Headless Chrome support for CI/CD pipelines
- ✅ Automated screenshot capture on test execution
- ✅ Responsive design testing across multiple viewports
- ✅ Comprehensive error logging
- ✅ Jenkins-ready configuration
- ✅ AWS EC2 compatible

## 📦 Prerequisites

- Node.js (v14 or higher)
- Chrome browser (for local testing)
- ChromeDriver (automatically managed by the package)
- Running SocialHub application on `http://localhost:3000`

## 🛠️ Installation

1. Navigate to the tests directory:
```bash
cd tests
```

2. Install dependencies:
```bash
npm install
```

3. Copy environment configuration:
```bash
cp .env.example .env
```

4. Configure your environment variables in `.env`:
```env
BASE_URL=http://localhost:3000
HEADLESS=true
IMPLICIT_WAIT=10000
PAGE_LOAD_TIMEOUT=30000
```

## 🧪 Running Tests

### Run all tests (headless mode):
```bash
npm test
```

### Run all tests (with browser visible):
```bash
HEADLESS=false npm test
```

### Run specific test file:
```bash
npm run test:single tests/homePage.test.js
```

### Run in headless mode (CI/CD):
```bash
npm run test:headless
```

## 📊 Test Cases

### Home Page Tests (TC01-TC10)
- ✅ TC01: Home page loads successfully
- ✅ TC02: Display correct page title and heading
- ✅ TC03: Login button visibility and functionality
- ✅ TC04: Page description text verification
- ✅ TC05: Image element loading
- ✅ TC06: Navigation to login page
- ✅ TC07: Page styling verification
- ✅ TC08: Responsive design elements
- ✅ TC09: Link href validation
- ✅ TC10: Page load performance

### Login Page Tests (TC11-TC20)
- ✅ TC11: Login page loads successfully
- ✅ TC12: Welcome heading display
- ✅ TC13: Google sign-in button exists
- ✅ TC14: Login page description
- ✅ TC15: Two-column layout verification
- ✅ TC16: Form container styling
- ✅ TC17: Background image display
- ✅ TC18: Sign-in button clickability
- ✅ TC19: Responsive design classes
- ✅ TC20: Button hover state styling

### Navigation & Dashboard Tests (TC21-TC30)
- ✅ TC21: Dashboard authentication redirect
- ✅ TC22: Chatbot page loading
- ✅ TC23: URL routing functionality
- ✅ TC24: 404 page handling
- ✅ TC25: Browser back button navigation
- ✅ TC26: Page refresh state maintenance
- ✅ TC27: Multiple browser windows handling
- ✅ TC28: Console error checking
- ✅ TC29: Responsive viewport testing (Desktop/Tablet/Mobile)
- ✅ TC30: Page load timeout handling

## 📁 Project Structure

```
tests/
├── package.json              # Test dependencies and scripts
├── .env                      # Environment configuration
├── .env.example             # Example environment file
├── README.md                # This file
├── homePage.test.js         # Home page test cases (TC01-TC10)
├── loginPage.test.js        # Login page test cases (TC11-TC20)
├── navigation.test.js       # Navigation tests (TC21-TC30)
├── utils/
│   └── driverHelper.js      # WebDriver utility functions
├── screenshots/             # Auto-generated screenshots
└── reports/                 # Test execution reports
```

## 🐳 Running in Docker

Create a `Dockerfile` in the tests directory:

```dockerfile
FROM node:18-slim

# Install Chrome dependencies
RUN apt-get update && apt-get install -y \
    chromium \
    chromium-driver \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app/tests

COPY package*.json ./
RUN npm install

COPY . .

ENV HEADLESS=true
ENV BASE_URL=http://host.docker.internal:3000

CMD ["npm", "test"]
```

Build and run:
```bash
docker build -t socialhub-tests .
docker run --network host socialhub-tests
```

## ☁️ AWS EC2 Setup

For running on AWS EC2 (Ubuntu/Amazon Linux):

```bash
# Install Chrome
wget https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
sudo apt install ./google-chrome-stable_current_amd64.deb

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone and setup
cd tests
npm install

# Run tests
export HEADLESS=true
npm test
```

## 🔄 Jenkins Integration

### Jenkinsfile Example

```groovy
pipeline {
    agent any
    
    environment {
        HEADLESS = 'true'
        BASE_URL = 'http://localhost:3000'
    }
    
    stages {
        stage('Install Dependencies') {
            steps {
                dir('tests') {
                    sh 'npm install'
                }
            }
        }
        
        stage('Run Tests') {
            steps {
                dir('tests') {
                    sh 'npm test'
                }
            }
        }
        
        stage('Archive Results') {
            steps {
                archiveArtifacts artifacts: 'tests/screenshots/*.png', allowEmptyArchive: true
            }
        }
    }
    
    post {
        always {
            junit 'tests/reports/*.xml'
        }
    }
}
```

## 📸 Screenshots

Screenshots are automatically captured during test execution and saved to `tests/screenshots/` directory with timestamps.

## 🔍 Troubleshooting

### Chrome Driver Issues
```bash
# Update chromedriver
npm install chromedriver@latest --save-dev
```

### Port Already in Use
```bash
# Change BASE_URL in .env file
BASE_URL=http://localhost:3001
```

### Headless Mode Failures
```bash
# Run with visible browser for debugging
HEADLESS=false npm test
```

### Memory Issues on EC2
```bash
# Increase swap space
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
```

## 📝 Adding New Tests

To add new test cases:

1. Create a new test file or add to existing:
```javascript
it('TC31: Should test new feature', async function() {
    this.timeout(15000);
    
    await driver.get(`${baseUrl}/new-feature`);
    
    // Your test logic here
    const element = await driver.findElement(By.css('.selector'));
    expect(element).to.exist;
    
    console.log('✓ New test passed');
});
```

2. Run the specific test:
```bash
npm run test:single tests/yourNewTest.test.js
```

## 🤝 Contributing

1. Write descriptive test case names
2. Include console.log statements for tracking
3. Capture screenshots for visual verification
4. Update this README with new test cases
5. Ensure tests pass in headless mode

## 📄 License

This test suite is part of the SocialHub project.

## 🆘 Support

For issues or questions:
- Check the troubleshooting section
- Review test logs in console output
- Examine screenshots in `tests/screenshots/`
- Check ChromeDriver compatibility with your Chrome version

---

**Last Updated**: December 2025
**Test Suite Version**: 1.0.0
**Supported Chrome Version**: 120+
