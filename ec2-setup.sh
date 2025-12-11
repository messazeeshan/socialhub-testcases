#!/bin/bash

# EC2 Setup Script for SocialHub Selenium Tests
# This script prepares an AWS EC2 instance for running Selenium tests

echo "======================================"
echo "  EC2 Setup for Selenium Tests"
echo "======================================"
echo ""

# Update system
echo "Updating system packages..."
sudo apt-get update -y

# Install Node.js
echo "Installing Node.js..."
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify Node.js installation
echo "Node.js version:"
node --version
echo "npm version:"
npm --version

# Install Chrome
echo "Installing Google Chrome..."
wget https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
sudo apt install -y ./google-chrome-stable_current_amd64.deb
rm google-chrome-stable_current_amd64.deb

# Verify Chrome installation
echo "Chrome version:"
google-chrome --version

# Install Chrome dependencies
echo "Installing Chrome dependencies..."
sudo apt-get install -y \
    fonts-liberation \
    libasound2 \
    libatk-bridge2.0-0 \
    libatk1.0-0 \
    libatspi2.0-0 \
    libcups2 \
    libdbus-1-3 \
    libdrm2 \
    libgbm1 \
    libgtk-3-0 \
    libnspr4 \
    libnss3 \
    libwayland-client0 \
    libxcomposite1 \
    libxdamage1 \
    libxfixes3 \
    libxkbcommon0 \
    libxrandr2 \
    xdg-utils

# Install curl if not present
sudo apt-get install -y curl

# Install git if not present
sudo apt-get install -y git

echo ""
echo "======================================"
echo "  Setup Complete!"
echo "======================================"
echo ""
echo "Next steps:"
echo "1. Clone your repository"
echo "2. Navigate to the tests directory"
echo "3. Run: npm install"
echo "4. Run: npm test"
echo ""
