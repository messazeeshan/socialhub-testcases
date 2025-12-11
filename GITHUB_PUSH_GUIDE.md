# 🚀 GitHub Push Guide - Selenium Tests

## 📋 Pre-Push Checklist

Before pushing to GitHub, ensure:
- ✅ All test files are created
- ✅ Tests run successfully locally
- ✅ Documentation is complete
- ✅ .gitignore is configured properly

## 🔍 Verify Setup

Run the verification script:
```bash
cd tests
node verify-setup.js
```

This will check:
- All required files exist
- Dependencies are listed
- Test count is correct (30+ tests)

## 📝 Files to Push

### Test Files (Will be pushed)
```
tests/
├── package.json
├── .env.example
├── .gitignore
├── README.md
├── QUICK_START.md
├── TEST_SUMMARY.md
├── GITHUB_PUSH_GUIDE.md
├── verify-setup.js
├── homePage.test.js
├── loginPage.test.js
├── navigation.test.js
├── Dockerfile
├── Jenkinsfile
├── ec2-setup.sh
├── run-tests.sh
├── run-tests.bat
├── run-tests.ps1
└── utils/
    └── driverHelper.js
```

### Files NOT to Push (in .gitignore)
```
node_modules/
screenshots/
reports/
.env
*.log
```

## 🎯 Step-by-Step Push Instructions

### Option 1: Push Entire Project

If you want to push the entire SocialHub project with tests:

```bash
# Navigate to project root
cd "c:\Users\LENOVO\Desktop\SEM 7\DevOps\SocialHub-main\SocialHub-main"

# Initialize git (if not already)
git init

# Add all files
git add .

# Commit changes
git commit -m "Add Selenium test suite with 30 automated test cases

- Implemented 30 comprehensive test cases
- Added headless Chrome support for CI/CD
- Included Jenkins pipeline configuration
- Added Docker support
- Created AWS EC2 setup scripts
- Full documentation and quick start guides"

# Add your GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/SocialHub.git

# Push to GitHub
git push -u origin master
```

### Option 2: Push Only Tests to Separate Repo

If you want to push tests to a separate repository:

```bash
# Navigate to tests directory
cd tests

# Initialize new git repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Selenium test suite for SocialHub

Features:
- 30 automated test cases
- Headless Chrome support
- Jenkins pipeline
- Docker configuration
- AWS EC2 ready
- Comprehensive documentation"

# Add remote
git remote add origin https://github.com/YOUR_USERNAME/SocialHub-Tests.git

# Push
git push -u origin master
```

### Option 3: Add Tests to Existing Repo

If your SocialHub repo already exists on GitHub:

```bash
# Navigate to project root
cd "c:\Users\LENOVO\Desktop\SEM 7\DevOps\SocialHub-main\SocialHub-main"

# Pull latest changes
git pull origin master

# Add test files
git add tests/

# Also add GitHub Actions workflow
git add .github/workflows/selenium-tests.yml

# Commit
git commit -m "Add Selenium automated test suite

Added 30 comprehensive test cases covering:
- Home page functionality
- Login page components  
- Navigation and routing
- Responsive design testing
- Authentication flow

Features:
- Headless Chrome for CI/CD
- Jenkins pipeline included
- Docker support
- AWS EC2 deployment scripts
- GitHub Actions workflow"

# Push to GitHub
git push origin master
```

## 🔐 Setting Up GitHub Repository

### Create New Repository on GitHub

1. Go to https://github.com/new
2. Repository name: `SocialHub` or `SocialHub-Tests`
3. Description: `Social media analytics platform with automated Selenium tests`
4. Choose Public or Private
5. **DO NOT** initialize with README (we already have one)
6. Click "Create repository"

### Add Collaborators (Optional)

1. Go to repository Settings
2. Click "Collaborators"
3. Add team members

## 🔄 After Pushing

### Verify GitHub Actions

After pushing, GitHub Actions should automatically:
1. Detect `.github/workflows/selenium-tests.yml`
2. Run on every push/PR
3. Execute all 30 test cases
4. Archive screenshots

Check: `https://github.com/YOUR_USERNAME/SocialHub/actions`

### Set Up Branch Protection (Recommended)

1. Go to Settings → Branches
2. Add rule for `master` or `main`
3. Enable: "Require status checks to pass"
4. Select: "Selenium Tests"
5. Save changes

Now PRs must pass all tests before merging!

## 📦 Clone Instructions for Others

Add this to your repository README:

```markdown
## 🧪 Running Tests

### Clone Repository
```bash
git clone https://github.com/YOUR_USERNAME/SocialHub.git
cd SocialHub
```

### Install Dependencies
```bash
npm install
cd tests
npm install
```

### Run Tests
```bash
# Start application
npm run dev

# In another terminal
cd tests
npm test
```

### Quick Start
See [tests/QUICK_START.md](tests/QUICK_START.md) for detailed instructions.
```

## 🏷️ Tagging Release

After successful push, create a release tag:

```bash
git tag -a v1.0.0 -m "Selenium Test Suite v1.0.0 - 30 automated test cases"
git push origin v1.0.0
```

## 📊 Repository Structure on GitHub

After pushing, your repo should look like:

```
SocialHub/
├── .github/
│   └── workflows/
│       └── selenium-tests.yml
├── components/
├── lib/
├── models/
├── public/
├── scripts/
├── src/
├── tests/                    ← Your new test suite
│   ├── utils/
│   ├── homePage.test.js
│   ├── loginPage.test.js
│   ├── navigation.test.js
│   ├── package.json
│   ├── README.md
│   ├── QUICK_START.md
│   └── ... (all test files)
├── package.json
└── README.md
```

## 🎉 Success Indicators

After pushing, you should see:
- ✅ All test files in GitHub repository
- ✅ GitHub Actions workflow running
- ✅ README.md properly formatted
- ✅ Tests badge (optional, add to README):

```markdown
![Tests](https://github.com/YOUR_USERNAME/SocialHub/actions/workflows/selenium-tests.yml/badge.svg)
```

## 🔧 Troubleshooting

### Large files error
```bash
# Check file sizes
find tests/ -type f -size +100M

# Remove large files from git
git rm --cached large-file.zip
```

### Push rejected
```bash
# Pull and merge first
git pull origin master --rebase
git push origin master
```

### Workflow not running
- Check `.github/workflows/selenium-tests.yml` exists
- Verify YAML syntax
- Check Actions tab is enabled in repo settings

## 📞 Support

If you encounter issues:
1. Check `.gitignore` - ensure `node_modules/` is ignored
2. Verify all test files are added: `git status`
3. Check GitHub Actions logs for CI/CD issues
4. Review test logs: `npm test`

## ✅ Final Checklist Before Push

- [ ] All tests pass locally: `npm test`
- [ ] Verification script passes: `node verify-setup.js`
- [ ] .env is NOT in git: `git status` (should show .env.example only)
- [ ] node_modules/ is NOT in git
- [ ] Documentation is complete
- [ ] GitHub remote is added
- [ ] Commit message is descriptive
- [ ] Ready to push!

---

## 🎓 What to Share with Instructor

After pushing, provide:

1. **GitHub Repository URL**
   ```
   https://github.com/YOUR_USERNAME/SocialHub
   ```

2. **Tests Directory Path**
   ```
   https://github.com/YOUR_USERNAME/SocialHub/tree/master/tests
   ```

3. **Test Summary**
   - 30 automated test cases
   - Selenium WebDriver with headless Chrome
   - Jenkins pipeline configured
   - Docker support included
   - AWS EC2 deployment ready

4. **GitHub Actions URL** (if enabled)
   ```
   https://github.com/YOUR_USERNAME/SocialHub/actions
   ```

5. **Documentation Links**
   - [README](tests/README.md)
   - [Quick Start](tests/QUICK_START.md)
   - [Test Summary](tests/TEST_SUMMARY.md)

---

**Good luck with your submission! 🚀**
