# Deployment Guide for Banking System POC

## 🚀 Vercel Deployment (Recommended)

### Prerequisites
- GitHub account
- Vercel account (free tier available)
- Node.js 18+ (for local development)

### Deploy to Vercel
```bash
# 1. Push code to GitHub
git push origin main

# 2. Import project in Vercel
# - Go to vercel.com
# - Click "New Project" 
# - Import from GitHub
# - Select your banking-system-poc repository

# 3. Configure build settings (automatic with vercel.json)
# - Framework Preset: Vite
# - Root Directory: ./
# - Build Command: cd banking-ui && npm run build
# - Output Directory: banking-ui/dist
```

### 2. Cloud Platform Deployment

#### AWS Deployment
```bash
# Using AWS Elastic Beanstalk
eb init banking-system-poc
eb create production
eb deploy
```

#### Azure Deployment
```bash
# Using Azure App Service
az webapp create --resource-group myResourceGroup --plan myAppServicePlan --name banking-system-poc
az webapp deployment source config --name banking-system-poc --resource-group myResourceGroup --repo-url https://github.com/yourusername/banking-system-poc --branch main --manual-integration
```

#### Google Cloud Platform
```bash
# Using Google App Engine
gcloud app deploy
```

### 3. Traditional Server Deployment

#### System Requirements
- **OS**: Linux (Ubuntu 20.04+ recommended) / Windows Server
- **Java**: OpenJDK 17+
- **Memory**: 4GB RAM minimum
- **Storage**: 10GB available space
- **Ports**: 3000, 8081, 8082

#### Installation Steps
```bash
# 1. Install Java 17
sudo apt update
sudo apt install openjdk-17-jdk

# 2. Install Maven
sudo apt install maven

# 3. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 4. Clone and build
git clone <your-repo-url>
cd banking-system-poc

# 5. Build backend services
cd system2-corebank
mvn clean package -DskipTests
cd ../system1-gateway  
mvn clean package -DskipTests

# 6. Build frontend
cd ../banking-ui
npm install
npm run build

# 7. Run services (use screen or systemd for production)
screen -S core-bank
java -jar system2-corebank/target/system2-corebank-0.0.1-SNAPSHOT.jar
# Ctrl+A+D to detach

screen -S gateway
java -jar system1-gateway/target/system1-gateway-0.0.1-SNAPSHOT.jar
# Ctrl+A+D to detach

# 8. Serve frontend (use nginx in production)
cd banking-ui
npm run preview
```

### 4. Production Configuration

#### Environment Variables
```bash
# Backend
export JAVA_OPTS="-Xmx2g -Xms1g"
export SPRING_PROFILES_ACTIVE=production
export SERVER_PORT=8082

# Frontend
export VITE_API_BASE_URL=https://your-domain.com
export NODE_ENV=production
```

#### Nginx Configuration (Recommended)
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    # Frontend
    location / {
        root /var/www/banking-ui/dist;
        try_files $uri $uri/ /index.html;
    }
    
    # Backend APIs
    location /api/ {
        proxy_pass http://localhost:8082/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

#### Systemd Services
```ini
# /etc/systemd/system/banking-core.service
[Unit]
Description=Banking Core Service
After=network.target

[Service]
Type=simple
User=banking
WorkingDirectory=/opt/banking-system
ExecStart=/usr/bin/java -jar system2-corebank-0.0.1-SNAPSHOT.jar
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

### 5. Monitoring and Logging

#### Health Check Endpoints
- Core Banking: `http://localhost:8082/actuator/health`
- Gateway: `http://localhost:8081/actuator/health`

#### Log Configuration
```yaml
# application.yml
logging:
  level:
    com.bank.poc: INFO
    org.springframework: WARN
  pattern:
    console: "%d{yyyy-MM-dd HH:mm:ss} - %msg%n"
  file:
    name: /var/log/banking-system/application.log
```

## 🔒 Security Considerations for Production

1. **Database Security**
   - Use PostgreSQL/MySQL instead of H2
   - Configure SSL connections
   - Implement database encryption

2. **API Security**
   - Enable HTTPS (SSL/TLS)
   - Implement JWT authentication
   - Add rate limiting
   - Configure proper CORS policies

3. **Infrastructure Security**
   - Use firewalls
   - VPN access for admin functions
   - Regular security updates
   - Backup strategies

## 📊 Performance Optimization

1. **JVM Tuning**
   ```bash
   -Xmx4g -Xms2g -XX:+UseG1GC -XX:MaxGCPauseMillis=200
   ```

2. **Database Optimization**
   - Connection pooling
   - Query optimization
   - Indexing strategies

3. **Frontend Optimization**
   - Bundle optimization
   - CDN integration
   - Caching strategies

## 🔄 CI/CD Pipeline

#### GitHub Actions Example
```yaml
name: Deploy Banking System
on:
  push:
    branches: [ main ]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Setup Java
      uses: actions/setup-java@v2
      with:
        java-version: '17'
    - name: Build Backend
      run: |
        cd system2-corebank && mvn clean package
        cd ../system1-gateway && mvn clean package
    - name: Build Frontend  
      run: |
        cd banking-ui && npm install && npm run build
    - name: Deploy to Server
      # Add your deployment steps here
```

## 🆘 Troubleshooting

### Common Issues
1. **Port conflicts**: Change ports in application.properties
2. **Java version**: Ensure Java 17+ is installed
3. **Memory issues**: Increase JVM heap size
4. **CORS errors**: Check frontend API URLs

### Health Checks
```bash
# Check if services are running
curl http://localhost:8082/balance/4123456789012345
curl http://localhost:3000

# Check logs
tail -f /var/log/banking-system/application.log
```