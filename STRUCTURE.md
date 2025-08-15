# Project Structure

```
TubeWell/
├── README.md                           # Main project documentation
├── package.json                        # Root package.json with scripts
├── setup.sh                           # Automated setup script
├── Dockerfile                          # Multi-stage Docker build
├── docker-compose.yml                 # Complete application stack
│
├── backend/                            # Java Spring Boot Backend
│   ├── build.gradle                   # Gradle build configuration
│   ├── gradlew                        # Gradle wrapper (Unix)
│   ├── gradlew.bat                    # Gradle wrapper (Windows)
│   ├── gradle/
│   │   └── wrapper/
│   │       └── gradle-wrapper.properties
│   │
│   └── src/
│       ├── main/
│       │   ├── java/com/tubewell/
│       │   │   ├── TubewellApplication.java    # Main Spring Boot application
│       │   │   │
│       │   │   ├── config/
│       │   │   │   └── CorsConfig.java         # CORS configuration
│       │   │   │
│       │   │   ├── model/                      # JPA Entity models
│       │   │   │   ├── Customer.java          # Customer entity
│       │   │   │   ├── TimeEntry.java         # Time entry entity
│       │   │   │   └── Payment.java           # Payment entity
│       │   │   │
│       │   │   ├── dto/                        # Data Transfer Objects
│       │   │   │   ├── CustomerDTO.java       # Customer DTO
│       │   │   │   ├── TimeEntryDTO.java      # Time entry DTO
│       │   │   │   └── PaymentDTO.java        # Payment DTO
│       │   │   │
│       │   │   ├── repository/                 # JPA Repositories
│       │   │   │   ├── CustomerRepository.java
│       │   │   │   ├── TimeEntryRepository.java
│       │   │   │   └── PaymentRepository.java
│       │   │   │
│       │   │   ├── service/                    # Business Logic Services
│       │   │   │   ├── CustomerService.java   # Customer operations
│       │   │   │   ├── TimeEntryService.java  # Time tracking logic
│       │   │   │   └── PaymentService.java    # Payment processing
│       │   │   │
│       │   │   └── controller/                 # REST Controllers
│       │   │       ├── CustomerController.java # Customer API endpoints
│       │   │       ├── TimeEntryController.java # Time entry endpoints
│       │   │       └── PaymentController.java  # Payment endpoints
│       │   │
│       │   └── resources/
│       │       └── application.properties      # Spring Boot configuration
│       │
│       └── test/                              # Test files (to be implemented)
│
└── frontend/                                  # Angular Frontend
    └── tubewell-app/
        ├── package.json                       # Angular dependencies
        ├── angular.json                       # Angular CLI configuration
        ├── tsconfig.json                      # TypeScript configuration
        ├── tsconfig.app.json                  # App-specific TypeScript config
        ├── Dockerfile.frontend                # Frontend Docker build
        ├── nginx.conf                         # Nginx configuration
        │
        └── src/
            ├── index.html                     # Main HTML file (Hindi)
            ├── main.ts                        # Angular bootstrap
            ├── styles.css                     # Global styles
            │
            └── app/
                ├── app.component.ts           # Root component
                ├── app.routes.ts              # Application routing
                │
                ├── models/
                │   └── models.ts              # TypeScript interfaces
                │
                ├── services/
                │   └── api.service.ts         # HTTP client service
                │
                └── components/
                    ├── customer-list/
                    │   └── customer-list.component.ts    # Customer list page
                    │
                    └── customer-detail/
                        └── customer-detail.component.ts  # Customer detail page
```

## Key Features by Directory

### Backend (`/backend`)

#### Models (`/model`)
- **Customer**: Stores customer information, image (Base64), and pending balance
- **TimeEntry**: Records time usage with automatic hour/amount calculation
- **Payment**: Tracks customer payments with date

#### Services (`/service`)
- **CustomerService**: Customer CRUD operations with balance management
- **TimeEntryService**: Time tracking with automatic billing calculation
- **PaymentService**: Payment processing with balance updates

#### Controllers (`/controller`)
- RESTful API endpoints for all operations
- CORS enabled for frontend communication
- Error handling and validation

#### Configuration
- **application.properties**: Database, server, and CORS settings
- **CorsConfig.java**: Cross-origin resource sharing configuration

### Frontend (`/frontend/tubewell-app`)

#### Components
- **app.component**: Main application shell with Hindi header/footer
- **customer-list.component**: Grid view of customers with add/edit/delete
- **customer-detail.component**: Detailed view with time and payment management

#### Services
- **api.service**: HTTP client for backend communication
- Centralized API endpoint management

#### Models
- TypeScript interfaces matching backend DTOs
- Type safety for data transfer

#### Routing
- `/customers`: Customer list page
- `/customer/:id`: Customer detail page
- Default redirect to customer list

## Database Schema

### Tables
1. **customers**
   - Primary key: `id`
   - Unique constraint: `mobile_number`
   - Stores Base64 encoded images

2. **time_entries**
   - Foreign key: `customer_id`
   - Automatic calculation: `hours`, `amount`
   - Billing rate: ₹40/hour

3. **payments**
   - Foreign key: `customer_id`
   - Auto-updates customer pending balance

## Deployment Options

### Development
- **Backend**: `./gradlew bootRun` (Port 8080)
- **Frontend**: `npm start` (Port 4200)

### Production
- **Docker**: `docker-compose up` (Full stack)
- **Manual**: Build and deploy separately

## Configuration Files

### Backend Configuration
- **build.gradle**: Dependencies, plugins, build settings
- **application.properties**: Database, server, file upload settings

### Frontend Configuration
- **package.json**: Angular dependencies and scripts
- **angular.json**: Build configurations and assets
- **tsconfig.json**: TypeScript compiler options

## Key Features

### Hindi Language Support
- Complete UI in Hindi (Devanagari script)
- Indian currency formatting (₹)
- Date formatting in Hindi locale

### Responsive Design
- Mobile-first approach
- Grid layouts that adapt to screen size
- Touch-friendly interface

### Business Logic
- Automatic time calculation
- Real-time balance updates
- Billing rate management (₹40/hour)

### Data Management
- Image upload and Base64 storage
- Soft validation and error handling
- Automatic database schema creation
