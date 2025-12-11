#!/bin/bash

# SocialHub Selenium Test Execution Script
# This script runs the Selenium test suite for the SocialHub application

echo "======================================"
echo "  SocialHub Selenium Test Suite"
echo "======================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}Error: Node.js is not installed${NC}"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✓ Node.js version: $(node --version)${NC}"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}Error: npm is not installed${NC}"
    exit 1
fi

echo -e "${GREEN}✓ npm version: $(npm --version)${NC}"
echo ""

# Navigate to tests directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Check if package.json exists
if [ ! -f "package.json" ]; then
    echo -e "${RED}Error: package.json not found${NC}"
    echo "Please ensure you're running this script from the tests directory"
    exit 1
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing dependencies...${NC}"
    npm install
    if [ $? -ne 0 ]; then
        echo -e "${RED}Error: Failed to install dependencies${NC}"
        exit 1
    fi
    echo -e "${GREEN}✓ Dependencies installed${NC}"
    echo ""
else
    echo -e "${GREEN}✓ Dependencies already installed${NC}"
    echo ""
fi

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}Warning: .env file not found${NC}"
    echo "Creating .env from .env.example..."
    cp .env.example .env
    echo -e "${GREEN}✓ .env file created${NC}"
    echo ""
fi

# Check if the application is running
echo -e "${YELLOW}Checking if application is running...${NC}"
BASE_URL=$(grep BASE_URL .env | cut -d '=' -f2)

if [ -z "$BASE_URL" ]; then
    BASE_URL="http://localhost:3000"
fi

if curl -s --head --request GET "$BASE_URL" | grep "200\|301\|302" > /dev/null; then
    echo -e "${GREEN}✓ Application is running at $BASE_URL${NC}"
else
    echo -e "${RED}Warning: Application might not be running at $BASE_URL${NC}"
    echo -e "${YELLOW}Please ensure your application is running before tests${NC}"
    echo ""
    read -p "Do you want to continue anyway? (y/n) " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

echo ""
echo "======================================"
echo "  Starting Test Execution"
echo "======================================"
echo ""

# Create screenshots directory if it doesn't exist
mkdir -p screenshots

# Run tests
export HEADLESS=true
npm test

# Capture exit code
TEST_EXIT_CODE=$?

echo ""
echo "======================================"
echo "  Test Execution Complete"
echo "======================================"
echo ""

# Display results
if [ $TEST_EXIT_CODE -eq 0 ]; then
    echo -e "${GREEN}✓ All tests passed successfully!${NC}"
    
    # Count screenshots
    if [ -d "screenshots" ]; then
        SCREENSHOT_COUNT=$(ls -1 screenshots/*.png 2>/dev/null | wc -l)
        if [ $SCREENSHOT_COUNT -gt 0 ]; then
            echo -e "${GREEN}✓ $SCREENSHOT_COUNT screenshot(s) captured${NC}"
            echo "Screenshots location: $SCRIPT_DIR/screenshots/"
        fi
    fi
else
    echo -e "${RED}✗ Some tests failed${NC}"
    echo "Please check the output above for details"
fi

echo ""
exit $TEST_EXIT_CODE
