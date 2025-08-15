# Deploying TubeWell Backend to Railway

## Prerequisites
1. Create a free account at https://railway.app
2. Install Railway CLI: `npm install -g @railway/cli`

## Steps:

### 1. Login to Railway
```bash
railway login
```

### 2. Initialize Railway project
```bash
cd backend
railway init
```

### 3. Create railway.json
```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "nixpacks"
  },
  "deploy": {
    "startCommand": "java -jar build/libs/backend-0.0.1-SNAPSHOT.jar",
    "healthcheckPath": "/actuator/health"
  }
}
```

### 4. Add environment variables
```bash
railway variables set SPRING_PROFILES_ACTIVE=prod
railway variables set SERVER_PORT=8080
```

### 5. Deploy
```bash
railway up
```

## Alternative: Heroku (Free tier discontinued, but still popular)
1. Install Heroku CLI
2. Create Procfile: `web: java -jar build/libs/backend-0.0.1-SNAPSHOT.jar`
3. Deploy: `heroku create your-app-name && git push heroku main`

## Alternative: Render.com
1. Connect GitHub repository
2. Set build command: `./gradlew build`
3. Set start command: `java -jar build/libs/backend-0.0.1-SNAPSHOT.jar`
