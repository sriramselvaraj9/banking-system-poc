# Core Banking Service Dockerfile
FROM openjdk:17-jdk-alpine AS builder

WORKDIR /app
COPY pom.xml .
COPY src ./src

# Install Maven
RUN apk add --no-cache maven

# Build the application
RUN mvn clean package -DskipTests

# Production stage
FROM openjdk:17-jre-alpine

WORKDIR /app
COPY --from=builder /app/target/system2-corebank-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 8082

ENTRYPOINT ["java", "-jar", "app.jar"]