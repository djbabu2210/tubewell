#!/bin/bash

# TubeWell Application Quick Start (with H2 database)
echo "🚰 TubeWell Customer Management Application - Quick Start 🚰"
echo "============================================================"

# Navigate to backend directory
cd "$(dirname "$0")"

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}Building the application...${NC}"
./gradlew clean build

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Build successful${NC}"
    
    echo -e "${BLUE}Starting TubeWell Application with H2 Database...${NC}"
    echo -e "${YELLOW}📊 Application will be available at: http://localhost:8080${NC}"
    echo -e "${YELLOW}🗃️  H2 Database Console: http://localhost:8080/h2-console${NC}"
    echo -e "${YELLOW}    JDBC URL: jdbc:h2:mem:testdb${NC}"
    echo -e "${YELLOW}    Username: sa${NC}"
    echo -e "${YELLOW}    Password: (leave empty)${NC}"
    echo ""
    echo -e "${YELLOW}📋 API Endpoints:${NC}"
    echo "    GET    /api/customers              - List all customers"
    echo "    POST   /api/customers              - Create new customer"
    echo "    GET    /api/customers/{id}         - Get customer details"
    echo "    PUT    /api/customers/{id}         - Update customer"
    echo "    DELETE /api/customers/{id}         - Delete customer"
    echo "    POST   /api/customers/{id}/time-entries - Add time entry"
    echo "    POST   /api/customers/{id}/payments     - Add payment"
    echo ""
    echo -e "${YELLOW}Press Ctrl+C to stop the application${NC}"
    echo ""
    
    # Start the application with H2 profile
    ./gradlew bootRun --args='--spring.profiles.active=h2'
else
    echo -e "${RED}❌ Build failed. Please check the error messages above.${NC}"
    exit 1
fi
