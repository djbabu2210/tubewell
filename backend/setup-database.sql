-- TubeWell Database Setup Script

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS tubewell_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Use the database
USE tubewell_db;

-- Create user for the application (optional - can use root)
-- CREATE USER IF NOT EXISTS 'tubewell_user'@'localhost' IDENTIFIED BY 'tubewell_password';
-- GRANT ALL PRIVILEGES ON tubewell_db.* TO 'tubewell_user'@'localhost';
-- FLUSH PRIVILEGES;

-- The following tables will be auto-created by Spring Boot JPA
-- This script is just for database creation

-- Display success message
SELECT 'TubeWell database setup completed successfully!' AS message;
