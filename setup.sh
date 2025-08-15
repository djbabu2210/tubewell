#!/bin/bash

echo "🚀 TubeWell Management System Setup"
echo "======================================"

# Check if Java is installed
if command -v java &> /dev/null; then
    JAVA_VERSION_OUTPUT=$(java -version 2>&1 | head -1)
    echo "✅ Java is installed: $JAVA_VERSION_OUTPUT"
    
    # Extract Java version number
    JAVA_VERSION=$(echo "$JAVA_VERSION_OUTPUT" | sed -n 's/.*version "\([^"]*\)".*/\1/p' | cut -d'.' -f1)
    if [[ "$JAVA_VERSION" =~ ^[0-9]+$ ]]; then
        if [ "$JAVA_VERSION" -ge 17 ] && [ "$JAVA_VERSION" -le 21 ]; then
            echo "✅ Java version $JAVA_VERSION is compatible"
        elif [ "$JAVA_VERSION" -gt 21 ]; then
            echo "⚠️  Warning: Java version $JAVA_VERSION may not be fully compatible. Java 17-21 is recommended."
        else
            echo "❌ Java version $JAVA_VERSION is too old. Please install Java 17 or higher."
            exit 1
        fi
    else
        echo "⚠️  Could not determine Java version. Proceeding with caution..."
    fi
else
    echo "❌ Java is not installed. Please install Java 17-21."
    exit 1
fi

# Check if Node.js is installed
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo "✅ Node.js is installed: $NODE_VERSION"
    
    # Check Node.js version (should be 20.19+)
    MAJOR_VERSION=$(echo $NODE_VERSION | cut -d'.' -f1 | sed 's/v//')
    if [ "$MAJOR_VERSION" -lt 20 ]; then
        echo "⚠️  Warning: Node.js version 20.19+ is recommended for Angular 17"
    fi
else
    echo "❌ Node.js is not installed. Please install Node.js 20.19 or higher."
    exit 1
fi

# Check if MySQL is installed
if command -v mysql &> /dev/null; then
    echo "✅ MySQL is available"
else
    echo "⚠️  MySQL not found. Please ensure MySQL 8.0+ is installed and running."
fi

echo ""
echo "📦 Installing frontend dependencies..."
cd frontend/tubewell-app
npm install
if [ $? -eq 0 ]; then
    echo "✅ Frontend dependencies installed successfully"
else
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi

echo ""
echo "🏗️  Building backend..."
cd ../../backend

# Clean up any existing Gradle cache that might have compatibility issues
echo "Cleaning Gradle cache..."
rm -rf .gradle
rm -rf build

# Make gradlew executable
chmod +x gradlew

echo "Building application..."
./gradlew clean build
if [ $? -eq 0 ]; then
    echo "✅ Backend built successfully"
    
    # Return to base directory
    cd "$(dirname "${BASH_SOURCE[0]}")"
else
    echo "❌ Failed to build backend"
    echo ""
    echo "🔍 Troubleshooting information:"
    echo "Java version:"
    java -version
    echo ""
    echo "Gradle wrapper version:"
    ./gradlew --version || echo "❌ Gradle wrapper issue detected"
    echo ""
    echo "💡 Common solutions:"
    echo "1. Try running the build again: ./gradlew clean build"
    echo "2. Clear Gradle cache: rm -rf ~/.gradle/caches"
    echo "3. Ensure Java 17-21 is installed and JAVA_HOME is set correctly"
    echo "4. Check if your Java version is compatible with the Gradle version"
    exit 1
fi

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Setup MySQL database:"
echo "   - Create database: tubewell_db"
echo "   - Update credentials in backend/src/main/resources/application.properties"
echo ""
echo "2. Start the application:"
echo "   Backend:  cd backend && ./gradlew bootRun"
echo "   Frontend: cd frontend/tubewell-app && npm start"
echo ""
echo "3. Access the application:"
echo "   🌐 Frontend: http://localhost:4200"
echo "   🔧 Backend API: http://localhost:8080"
echo ""
echo "📖 Read README.md for detailed instructions"

echo ""
echo "🧹 Cleaning up downloaded and generated files..."

# Store the script directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Clean up frontend dependencies
echo "  - Removing frontend node_modules..."
if [ -d "$SCRIPT_DIR/frontend/tubewell-app/node_modules" ]; then
    rm -rf "$SCRIPT_DIR/frontend/tubewell-app/node_modules"
fi
if [ -d "$SCRIPT_DIR/frontend/tubewell-app/dist" ]; then
    rm -rf "$SCRIPT_DIR/frontend/tubewell-app/dist"
fi

# Clean up backend build files
echo "  - Removing backend build files..."
if [ -d "$SCRIPT_DIR/backend/build" ]; then
    rm -rf "$SCRIPT_DIR/backend/build"
fi
if [ -d "$SCRIPT_DIR/backend/.gradle" ]; then
    rm -rf "$SCRIPT_DIR/backend/.gradle"
fi

# Return to base directory
cd "$SCRIPT_DIR"

echo "✅ Cleanup completed successfully!"
echo ""
echo "Note: To restore these dependencies, run 'npm install' in the frontend directory"
echo "      or './gradlew build' in the backend directory as needed."
