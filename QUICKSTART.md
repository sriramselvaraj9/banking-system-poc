# Banking System POC

## Project Overview
This is a Proof of Concept (POC) for a simplified banking system that demonstrates:
- Two-tier transaction processing (System 1 → System 2)
- Card range-based routing (only cards starting with '4')
- Secure PIN authentication using SHA-256 hashing
- Role-based web interface (Customer & Super Admin)

## Quick Start

### 1. Start System 2 (Core Bank) - Required First
```bash
cd system2-corebank
mvn spring-boot:run
```
**Runs on**: http://localhost:8082

### 2. Start System 1 (Gateway)
```bash
cd system1-gateway  
mvn spring-boot:run
```
**Runs on**: http://localhost:8081

### 3. Start React UI
```bash
cd banking-ui
npm install
npm run dev
```
**Runs on**: http://localhost:3000

## Demo Accounts
- **Customer**: username `cust1`, password `pass`
- **Admin**: username `admin`, password `admin`

## Testing
Use the provided curl examples in the main README.md or test through the web UI.

## Architecture
- **System 1**: Gateway API for transaction entry and validation
- **System 2**: Core banking system for processing and storage
- **Banking UI**: React frontend with Material-UI design

See the main README.md for detailed documentation.