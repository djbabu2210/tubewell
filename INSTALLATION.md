# TubeWell Management System - Installation & Usage Guide

## 🚀 Quick Installation

### Method 1: Automated Setup (Recommended)
```bash
# Clone or download the project
cd TubeWell

# Run the automated setup script
./setup.sh

# The script will:
# - Check system requirements
# - Install frontend dependencies
# - Build backend application
# - Provide next steps
```

### Method 2: Manual Setup

#### Prerequisites
- ☕ Java 17+ (OpenJDK recommended)
- 🟢 Node.js 20.19+ with npm
- 🐬 MySQL 8.0+
- 🔧 Git (for cloning)

#### Backend Setup
```bash
cd TubeWell/backend

# Make gradlew executable (Unix/Mac)
chmod +x gradlew

# Build the application
./gradlew build

# Run the application
./gradlew bootRun
```

#### Frontend Setup
```bash
cd TubeWell/frontend/tubewell-app

# Install dependencies
npm install

# Start development server
npm start
```

### Method 3: Docker Deployment
```bash
cd TubeWell

# Start the complete stack
docker-compose up -d

# This will start:
# - MySQL database (port 3306)
# - Backend API (port 8080)
# - Frontend app (port 4200)
```

## 🗄️ Database Configuration

### MySQL Setup
1. **Install MySQL 8.0+**
2. **Create Database**
   ```sql
   CREATE DATABASE tubewell_db;
   ```

3. **Update Configuration**
   Edit `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

4. **Schema Auto-Creation**
   - Tables are created automatically on first run
   - No manual SQL scripts needed

## 🎯 Application Access

### URLs
- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:8080
- **API Documentation**: http://localhost:8080/api (Swagger UI)

### Default Setup
- No initial login required
- Ready to use immediately
- Sample data can be added through UI

## 📱 User Guide

### 1. Adding Your First Customer

#### Step 1: Open Application
- Navigate to http://localhost:4200
- You'll see the main dashboard

#### Step 2: Add Customer
- Click "नया ग्राहक जोड़ें" (Add New Customer)
- Fill in required information:
  - **नाम (Name)**: Customer's full name
  - **मोबाइल नंबर (Mobile)**: 10-digit mobile number
  - **फोटो (Photo)**: Optional customer photo

#### Step 3: Save Customer
- Click "सेव करें" (Save)
- Customer appears in the main grid

### 2. Recording Time Usage

#### Step 1: Access Customer Details
- Click "विवरण देखें" (View Details) on any customer card
- This opens the detailed customer page

#### Step 2: Add Time Entry
- Click "समय जोड़ें" (Add Time)
- Select:
  - **दिनांक (Date)**: Usage date
  - **शुरुआत का समय (Start Time)**: When tubewell started
  - **अंत का समय (End Time)**: When tubewell stopped

#### Step 3: Automatic Calculation
- System automatically calculates:
  - Total hours used
  - Amount due (₹40 per hour)
- Click "सेव करें" (Save)

### 3. Recording Payments

#### Step 1: Access Payment Form
- From customer details page
- Click "भुगतान जोड़ें" (Add Payment)

#### Step 2: Enter Payment Details
- **राशि (Amount)**: Payment amount received
- **दिनांक (Date)**: Payment date (defaults to today)

#### Step 3: Save Payment
- Click "सेव करें" (Save)
- Pending balance updates automatically

### 4. Viewing Reports and History

#### Customer Dashboard
Each customer card shows:
- **कुल घंटे (Total Hours)**: All-time usage
- **कुल राशि (Total Amount)**: All-time billing
- **बकाया (Pending Balance)**: Outstanding amount

#### Detailed History
Customer detail page shows:
- **समय रिकॉर्ड (Time Records)**: Complete usage history
- **भुगतान रिकॉर्ड (Payment Records)**: All payments received

## 🛠️ Administrative Tasks

### Data Management

#### Backup Database
```bash
mysqldump -u username -p tubewell_db > backup_$(date +%Y%m%d).sql
```

#### Restore Database
```bash
mysql -u username -p tubewell_db < backup_file.sql
```

#### Export Customer Data
- Use the API endpoints to export data
- Future versions will include built-in export

### Application Updates

#### Backend Updates
```bash
cd TubeWell/backend
./gradlew clean build
./gradlew bootRun
```

#### Frontend Updates
```bash
cd TubeWell/frontend/tubewell-app
npm install
npm start
```

## 🔧 Troubleshooting

### Common Issues

#### 1. "Cannot connect to database"
**Solution:**
- Ensure MySQL is running
- Check database credentials in `application.properties`
- Verify database `tubewell_db` exists

#### 2. "Frontend cannot reach backend"
**Solution:**
- Ensure backend is running on port 8080
- Check CORS configuration
- Verify API URLs in frontend service

#### 3. "Node.js version error"
**Solution:**
- Update Node.js to version 20.19+
- Use nvm to manage Node.js versions:
  ```bash
  nvm install 20
  nvm use 20
  ```

#### 4. "Java version error"
**Solution:**
- Install Java 17+
- Set JAVA_HOME environment variable
- Verify with `java -version`

### Log Files

#### Backend Logs
- Console output shows Spring Boot logs
- Database connection status
- API request logs

#### Frontend Logs
- Browser console (F12 Developer Tools)
- Network tab for API calls
- Angular development server logs

### Performance Tips

#### Database Optimization
- Regular database cleanup
- Index optimization for large datasets
- Consider database connection pooling

#### Frontend Performance
- Build for production: `npm run build`
- Use CDN for static assets
- Enable gzip compression

## 📊 API Usage

### Customer Management
```bash
# Get all customers
curl http://localhost:8080/api/customers

# Create customer
curl -X POST http://localhost:8080/api/customers \
  -H "Content-Type: application/json" \
  -d '{"name":"राम शर्मा","mobileNumber":"9876543210"}'
```

### Time Tracking
```bash
# Add time entry
curl -X POST http://localhost:8080/api/time-entries \
  -H "Content-Type: application/json" \
  -d '{"customerId":1,"date":"2025-01-27","fromTime":"09:00","toTime":"12:00"}'
```

### Payment Recording
```bash
# Add payment
curl -X POST http://localhost:8080/api/payments \
  -H "Content-Type: application/json" \
  -d '{"customerId":1,"amount":500,"date":"2025-01-27"}'
```

## 🔒 Security Considerations

### Data Protection
- Customer images stored as Base64 (encrypted)
- No sensitive financial data stored
- Local database access only

### Access Control
- Current version: Single-user system
- Future: Multi-user with authentication
- Consider VPN for remote access

### Backup Strategy
- Regular database backups
- Image data backup (Base64 in database)
- Configuration file backup

## 🆘 Support & Contact

### Getting Help
1. **Documentation**: Read README.md and STRUCTURE.md
2. **Issues**: Create GitHub issues for bugs
3. **Features**: Request new features via GitHub
4. **Community**: Join project discussions

### Reporting Bugs
Include in bug reports:
- System information (OS, Java/Node versions)
- Steps to reproduce
- Error messages and logs
- Screenshots if applicable

### Feature Requests
Consider before requesting:
- Business value and use case
- Technical feasibility
- Impact on existing functionality
- User interface implications

---

**Happy TubeWell Management! 🚰💧**
