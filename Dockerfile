# Frontend Dockerfile
FROM node:20-alpine AS frontend-build

WORKDIR /app
COPY frontend/tubewell-app/package*.json ./
RUN npm install

COPY frontend/tubewell-app/ ./
RUN npm run build

# Backend Dockerfile
FROM openjdk:17-jdk-slim AS backend-build

WORKDIR /app
COPY backend/ ./
RUN ./gradlew build -x test

# Final stage
FROM openjdk:17-jdk-slim

WORKDIR /app

# Copy backend jar
COPY --from=backend-build /app/build/libs/*.jar app.jar

# Copy frontend build
COPY --from=frontend-build /app/dist/tubewell-app /app/static

# Expose port
EXPOSE 8080

# Run the application
CMD ["java", "-jar", "app.jar"]
