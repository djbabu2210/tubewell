#!/bin/bash

# TubeWell Application Setup Script
echo "🚰 TubeWell Customer Management Application Setup 🚰"
echo "=================================================="

# Navigate to backend directory
cd "$(dirname "$0")"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}Step 1: Checking MySQL Connection...${NC}"

# Try to connect to MySQL
if mysql -u root -p -e "SELECT 1;" > /dev/null 2>&1; then
    echo -e "${GREEN}✅ MySQL connection successful${NC}"
    
    echo -e "${BLUE}Step 2: Setting up TubeWell Database...${NC}"
    mysql -u root -p < setup-database.sql
    echo -e "${GREEN}✅ Database setup completed${NC}"
else
    echo -e "${YELLOW}⚠️  MySQL connection failed. Please ensure:${NC}"
    echo "   1. MySQL server is running"
    echo "   2. You have the correct root password"
    echo "   3. Try running: mysql -u root -p"
    echo ""
    echo -e "${YELLOW}To setup the database manually, run:${NC}"
    echo "   mysql -u root -p < setup-database.sql"
    echo ""
    echo -e "${YELLOW}Proceeding with application startup...${NC}"
fi

echo -e "${BLUE}Step 3: Building the application...${NC}"
./gradlew clean build

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Build successful${NC}"
    
    echo -e "${BLUE}Step 4: Starting TubeWell Application...${NC}"
    echo -e "${YELLOW}The application will be available at: http://localhost:8080${NC}"
    echo -e "${YELLOW}Press Ctrl+C to stop the application${NC}"
    echo ""
    
    # Start the application
    ./gradlew bootRun
else
    echo -e "${RED}❌ Build failed. Please check the error messages above.${NC}"
    exit 1
fi
