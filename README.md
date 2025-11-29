# Banking System POC

A **Proof of Concept** banking system demonstrating two-tier transaction processing, secure PIN authentication, card range-based routing, and role-based web interfaces.

## 🏗️ Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│                 │    │                 │    │                 │
│   Banking UI    │◄──►│ System 1        │◄──►│ System 2        │
│   (React.js)    │    │ (Gateway)       │    │ (Core Bank)     │
│   Port: 3000    │    │ Port: 8081      │    │ Port: 8082      │
│                 │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Components

- **System 1 (Gateway)**: Transaction entry API with validation and routing
- **System 2 (Core Bank)**: Card validation, PIN authentication, and balance management  
- **Banking UI**: React frontend with customer and admin dashboards

## 🚀 Quick Start

### Prerequisites

- Java 17 or higher
- Node.js 18+ and npm
- Maven 3.6+

### 1. Start System 2 (Core Bank) - Port 8082

```bash
cd system2-corebank
mvn spring-boot:run
```

### 2. Start System 1 (Gateway) - Port 8081

```bash
cd system1-gateway
mvn spring-boot:run
```

### 3. Start React UI - Port 3000

```bash
cd banking-ui
npm install
npm run dev
```

## 🔐 Demo Accounts

### Customer Account
- **Username**: `cust1`
- **Password**: `pass`
- **Card**: `4123456789012345`
- **PIN**: `1234`
- **Initial Balance**: $1000.00

### Admin Account
- **Username**: `admin`
- **Password**: `admin`

## 📋 Features

### ✅ System 1 (Gateway) Features
- Transaction validation (card number, PIN, amount, type)
- Card range routing (only cards starting with '4')
- Forward requests to System 2
- Error handling and response formatting

### ✅ System 2 (Core Bank) Features
- Card validation and PIN authentication using SHA-256 hashing
- Balance checking and updates
- Transaction logging with timestamps
- In-memory H2 database storage
- REST APIs for balance and transaction history

### ✅ React UI Features
- **Login System**: Role-based authentication
- **Customer Dashboard**: 
  - View account balance
  - Transaction history
  - Top-up functionality
  - Modern Material-UI design
- **Admin Dashboard**:
  - System-wide transaction monitoring
  - Real-time statistics
  - Advanced data grid with filtering and sorting

## 🔧 API Documentation

### System 1 (Gateway) - http://localhost:8081

#### POST /transaction
Submit a transaction (withdrawal or top-up)

**Request:**
```json
{
  "cardNumber": "4123456789012345",
  "pin": "1234",
  "amount": 50.00,
  "type": "withdraw"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Transaction completed successfully",
  "transactionId": "123",
  "newBalance": 950.00
}
```

### System 2 (Core Bank) - http://localhost:8082

#### POST /process
Process transaction (internal API)

#### GET /transactions
Get all transactions (admin view)

#### GET /transactions/{cardNumber}  
Get transactions by card number

#### GET /balance/{cardNumber}
Get card balance and customer info

## 🧪 Testing with curl

### Successful Top-up
```bash
curl -X POST http://localhost:8081/transaction \
  -H "Content-Type: application/json" \
  -d '{
    "cardNumber": "4123456789012345",
    "pin": "1234",
    "amount": 100,
    "type": "topup"
  }'
```

### Successful Withdrawal
```bash
curl -X POST http://localhost:8081/transaction \
  -H "Content-Type: application/json" \
  -d '{
    "cardNumber": "4123456789012345",
    "pin": "1234", 
    "amount": 50,
    "type": "withdraw"
  }'
```

### Invalid Card Range (will fail)
```bash
curl -X POST http://localhost:8081/transaction \
  -H "Content-Type: application/json" \
  -d '{
    "cardNumber": "5123456789012345",
    "pin": "1234",
    "amount": 50,
    "type": "withdraw"
  }'
```

### Check Balance
```bash
curl http://localhost:8082/balance/4123456789012345
```

### View All Transactions (Admin)
```bash
curl http://localhost:8082/transactions
```

## 🛡️ Security Features

### PIN Hashing
- All PINs stored using SHA-256 cryptographic hashing
- Plain-text PINs never stored in database
- PIN validation through hash comparison

### Card Range Validation
- Only cards starting with '4' (simulating Visa) are accepted
- Invalid card ranges rejected at gateway level

### CORS Configuration
- Properly configured for frontend-backend communication
- Security headers in place

## 🗄️ Database Schema

### Card Entity
```sql
CREATE TABLE CARD (
    CARD_NUMBER VARCHAR(16) PRIMARY KEY,
    PIN_HASH VARCHAR(64) NOT NULL,
    BALANCE DECIMAL(10,2) NOT NULL,
    CUSTOMER_NAME VARCHAR(100) NOT NULL
);
```

### Transaction Entity  
```sql
CREATE TABLE TRANSACTION (
    ID BIGINT AUTO_INCREMENT PRIMARY KEY,
    CARD_NUMBER VARCHAR(16) NOT NULL,
    TYPE VARCHAR(10) NOT NULL,
    AMOUNT DECIMAL(10,2) NOT NULL,
    TIMESTAMP TIMESTAMP NOT NULL,
    STATUS VARCHAR(10) NOT NULL,
    REASON VARCHAR(200)
);
```

## 📁 Project Structure

```
banking-system-poc/
├── system1-gateway/              # Spring Boot Gateway API
│   ├── src/main/java/com/bank/poc/gateway/
│   │   ├── controller/TransactionController.java
│   │   ├── dto/TransactionRequest.java
│   │   ├── dto/TransactionResponse.java
│   │   ├── config/AppConfig.java
│   │   └── GatewayApplication.java
│   └── pom.xml
├── system2-corebank/             # Spring Boot Core Banking
│   ├── src/main/java/com/bank/poc/core/
│   │   ├── entity/Card.java
│   │   ├── entity/Transaction.java
│   │   ├── repository/CardRepository.java
│   │   ├── repository/TransactionRepository.java
│   │   ├── controller/ProcessingController.java
│   │   ├── service/CardService.java
│   │   ├── config/SecurityConfig.java
│   │   ├── config/DataInitializer.java
│   │   └── CoreBankApplication.java
│   └── pom.xml
└── banking-ui/                   # React Frontend
    ├── src/
    │   ├── components/Login.tsx
    │   ├── pages/CustomerDashboard.tsx
    │   ├── pages/AdminDashboard.tsx
    │   ├── contexts/AuthContext.tsx
    │   ├── services/api.ts
    │   └── App.tsx
    ├── package.json
    └── vite.config.ts
```

## 🧪 Test Cases

### ✅ Successful Scenarios
- [x] Valid card (starts with 4) + correct PIN + sufficient balance
- [x] Top-up with valid card and PIN
- [x] Customer dashboard shows correct balance and history
- [x] Admin dashboard displays all transactions
- [x] Real-time balance updates after transactions

### ❌ Error Scenarios  
- [x] Invalid card number (doesn't start with 4) → "Card range not supported"
- [x] Wrong PIN → "Invalid PIN"
- [x] Insufficient balance for withdrawal → "Insufficient balance"
- [x] Invalid transaction type → "Invalid transaction type"
- [x] Missing required fields → Validation errors

## 🎨 UI Features

### Modern Design Elements
- **Gradient Backgrounds**: Professional banking aesthetics
- **Material-UI Components**: Consistent, responsive design
- **Real-time Updates**: Automatic data refresh
- **Interactive Data Grid**: Advanced filtering and sorting for admin
- **Responsive Layout**: Works on desktop and mobile
- **Loading States**: User feedback during API calls
- **Error Handling**: Graceful error messages and recovery

### Dashboard Highlights
- **Customer**: Clean interface focused on account management
- **Admin**: Comprehensive transaction monitoring with statistics
- **Navigation**: Intuitive routing and logout functionality
- **Accessibility**: WCAG compliant with proper ARIA labels

## 🔍 Development Tools

### H2 Console (Development Only)
Access the in-memory database console at:
- URL: http://localhost:8082/h2-console
- Driver: `org.h2.Driver`
- JDBC URL: `jdbc:h2:mem:corebank`
- Username: `sa`
- Password: (empty)

### Build Commands

**Maven (Backend):**
```bash
mvn clean compile
mvn spring-boot:run
mvn package
```

**npm (Frontend):**
```bash
npm install
npm run dev
npm run build
npm run preview
```

## 🚀 Deployment Notes

### Production Considerations
1. **Database**: Replace H2 with PostgreSQL/MySQL
2. **Security**: Add JWT authentication, HTTPS, rate limiting
3. **Environment Variables**: Externalize configuration
4. **Logging**: Implement structured logging with correlation IDs
5. **Monitoring**: Add health checks and metrics
6. **Docker**: Containerize all services

### Docker Deployment (Future Enhancement)
```bash
# Backend services
docker build -t system1-gateway ./system1-gateway
docker build -t system2-corebank ./system2-corebank

# Frontend
docker build -t banking-ui ./banking-ui

# Run with docker-compose
docker-compose up -d
```

## 📞 Support

For issues or questions:
1. Check the H2 console for database state
2. Review application logs in the terminal
3. Verify all services are running on correct ports
4. Test APIs individually with curl before using the UI

---

**Built with ❤️ for PayTabs Global Assignment**

*This POC demonstrates modern full-stack development practices with Spring Boot, React, and secure authentication patterns.*