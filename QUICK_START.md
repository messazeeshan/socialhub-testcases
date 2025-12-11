# 🚀 Quick Start Guide - Selenium Tests for SocialHub

## ⚡ Fast Setup (5 minutes)

### Step 1: Start Your Application
```bash
# In your main project directory
npm install
npm run dev
```

Your application should now be running at `http://localhost:3000`

### Step 2: Open a New Terminal and Navigate to Tests
```bash
cd tests
```

### Step 3: Install Test Dependencies
```bash
npm install
```

### Step 4: Run Tests

**On Windows (PowerShell):**
```powershell
.\run-tests.ps1
```

**On Windows (Command Prompt):**
```cmd
run-tests.bat
```

**On Linux/Mac:**
```bash
chmod +x run-tests.sh
./run-tests.sh
```

**Or directly with npm:**
```bash
npm test
```

## 📊 What Gets Tested?

✅ **30 Automated Test Cases** covering:
- Home page loading and elements
- Login page components
- Dashboard authentication
- Navigation and routing
- Responsive design (Desktop/Tablet/Mobile)
- Performance and error handling

## 🎯 Test Results

After running tests, you'll see:
- ✓ Passed test cases in green
- ✗ Failed test cases in red
- Screenshots in `tests/screenshots/` folder
- Execution time for each test

## 📸 Screenshots

All test executions automatically capture screenshots saved in:
```
tests/screenshots/
```

## 🔧 Troubleshooting

### Application not running?
Start your Next.js app first:
```bash
npm run dev
```

### Port already in use?
Change the port in `.env` file:
```
BASE_URL=http://localhost:3001
```

### Chrome driver issues?
Update chromedriver:
```bash
cd tests
npm install chromedriver@latest
```

## 📝 Test Configuration

Edit `tests/.env` to customize:
```env
BASE_URL=http://localhost:3000
HEADLESS=true
IMPLICIT_WAIT=10000
PAGE_LOAD_TIMEOUT=30000
```

## 🐳 Docker Testing

Build and run in Docker:
```bash
cd tests
docker build -t socialhub-tests .
docker run --network host socialhub-tests
```

## ☁️ CI/CD Integration

### Jenkins
Use the provided `Jenkinsfile` in the tests directory.

### GitHub Actions
Add to `.github/workflows/test.yml`:
```yaml
name: Selenium Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npm start &
      - run: cd tests && npm install
      - run: cd tests && npm test
```

## 📞 Need Help?

Check the full documentation: `tests/README.md`

---

**Total Test Cases**: 30  
**Test Coverage**: Home, Login, Dashboard, Navigation  
**Headless Chrome**: ✅ Enabled  
**CI/CD Ready**: ✅ Yes  
**AWS EC2 Ready**: ✅ Yes
