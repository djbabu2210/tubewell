<<<<<<< HEAD
# TubeWell Customer Management System 📱💰

**नलकूप ग्राहक प्रबंधन सिस्टम** - A comprehensive customer management application for tubewell operators to track customer usage, time, and payments.

## 🌟 Features

### Customer Management
- ✅ Add, edit, and delete customers
- ✅ Store customer photos, names, and mobile numbers
- ✅ View customer list with quick stats
- ✅ Complete customer profile management

### Time Tracking
- ⏰ Add daily time entries with date and time selection
- ⏰ Automatic hour calculation
- ⏰ Real-time billing calculation (₹40 per hour)
- ⏰ View complete time history

### Payment Management
- 💰 Record customer payments
- 💰 Automatic balance calculation
- 💰 Payment history tracking
- 💰 Outstanding balance display

### Billing System
- 📊 Automatic billing at ₹40 per hour
- 📊 Real-time pending balance calculation
- 📊 Total hours and amount tracking
- 📊 Complete financial overview

### User Interface
- 🇮🇳 Complete Hindi interface
- 📱 Mobile-responsive design
- 🎨 Modern and intuitive UI
- ⚡ Fast and efficient operations

## 🏗️ Technology Stack

### Backend (Java Spring Boot)
- **Framework**: Spring Boot 3.1.0
- **Database**: MySQL 8.0
- **Build Tool**: Gradle
- **ORM**: JPA/Hibernate
- **Architecture**: REST API

### Frontend (Angular)
- **Framework**: Angular 17
- **Language**: TypeScript
- **UI**: Standalone Components
- **Styling**: CSS3 with responsive design

### Database Schema
- **customers**: Customer information and balances
- **time_entries**: Time tracking records
- **payments**: Payment history

## 🚀 Quick Start

### Prerequisites
- Java 17 or higher
- Node.js 20.19 or higher
- MySQL 8.0
- Gradle 8.1.1

### Backend Setup

1. **Clone and navigate to backend**
   ```bash
   cd TubeWell/backend
   ```

2. **Configure MySQL Database**
   - Create database: `tubewell_db`
   - Update `src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

3. **Run the backend**
   ```bash
   ./gradlew bootRun
   ```
   Backend will start at `http://localhost:8080`

### Frontend Setup

1. **Navigate to frontend**
   ```bash
   cd TubeWell/frontend/tubewell-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the application**
   ```bash
   npm start
   ```
   Frontend will start at `http://localhost:4200`

## 📊 API Endpoints

### Customer APIs
- `GET /api/customers` - Get all customers
- `GET /api/customers/{id}` - Get customer by ID
- `POST /api/customers` - Create new customer
- `PUT /api/customers/{id}` - Update customer
- `DELETE /api/customers/{id}` - Delete customer

### Time Entry APIs
- `GET /api/time-entries/customer/{customerId}` - Get time entries for customer
- `POST /api/time-entries` - Create new time entry
- `DELETE /api/time-entries/{id}` - Delete time entry

### Payment APIs
- `GET /api/payments/customer/{customerId}` - Get payments for customer
- `POST /api/payments` - Create new payment
- `DELETE /api/payments/{id}` - Delete payment

## 💾 Database Schema

### customers Table
```sql
- id (PRIMARY KEY)
- name (VARCHAR)
- mobile_number (VARCHAR, UNIQUE)
- image (LONGTEXT) -- Base64 encoded
- pending_balance (DECIMAL)
```

### time_entries Table
```sql
- id (PRIMARY KEY)
- customer_id (FOREIGN KEY)
- date (DATE)
- from_time (TIME)
- to_time (TIME)
- hours (DECIMAL)
- amount (DECIMAL)
```

### payments Table
```sql
- id (PRIMARY KEY)
- customer_id (FOREIGN KEY)
- date (DATE)
- amount (DECIMAL)
```

## 🎯 Usage Guide

### Adding a New Customer
1. Click "नया ग्राहक जोड़ें" (Add New Customer)
2. Fill in name and mobile number
3. Optionally upload a photo
4. Click "सेव करें" (Save)

### Recording Time Usage
1. Click on customer card "विवरण देखें" (View Details)
2. Click "समय जोड़ें" (Add Time)
3. Select date, start time, and end time
4. System automatically calculates hours and amount
5. Click "सेव करें" (Save)

### Recording Payments
1. Go to customer details page
2. Click "भुगतान जोड़ें" (Add Payment)
3. Enter payment amount (date defaults to today)
4. Click "सेव करें" (Save)
5. Pending balance updates automatically

## 🛠️ Development

### Backend Development
- Main application: `src/main/java/com/tubewell/TubewellApplication.java`
- Models: `src/main/java/com/tubewell/model/`
- Controllers: `src/main/java/com/tubewell/controller/`
- Services: `src/main/java/com/tubewell/service/`
- Repositories: `src/main/java/com/tubewell/repository/`

### Frontend Development
- App component: `src/app/app.component.ts`
- Customer list: `src/app/components/customer-list/`
- Customer detail: `src/app/components/customer-detail/`
- Services: `src/app/services/`
- Models: `src/app/models/`

## 🔧 Configuration

### Application Properties
```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/tubewell_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=password

# Server
server.port=8080

# File Upload (Max 10MB)
spring.servlet.multipart.max-file-size=10MB
spring.servlet.multipart.max-request-size=10MB
```

## 📱 Screenshots & Features

- **Dashboard**: Customer grid with photos and stats
- **Customer Form**: Add/edit customer with photo upload
- **Time Entry**: Date and time picker with automatic calculation
- **Payment Form**: Simple payment recording
- **Customer Details**: Complete view with time and payment history

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team

## 🚧 Future Enhancements

- 📊 Advanced reporting and analytics
- 📧 SMS/Email notifications for pending payments
- 📱 Mobile app version
- 🔐 User authentication and multi-user support
- 💾 Data backup and restore
- 📈 Business insights and trends

---

**Made with ❤️ for Tubewell Operators**
