-- Database Initialization
CREATE DATABASE IF NOT EXISTS smart_campus;
USE smart_campus;

-- Users Table
CREATE TABLE IF NOT EXISTS Users (
    id CHAR(36) NOT NULL,
    username VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('Student', 'Lecturer', 'FacilitiesStaff') NOT NULL DEFAULT 'Student',
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
);

-- Reports Table
CREATE TABLE IF NOT EXISTS Reports (
    id CHAR(36) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    image_url VARCHAR(255) DEFAULT NULL,
    status ENUM('Reported', 'In Progress', 'Resolved', 'Pending') NOT NULL DEFAULT 'Reported',
    reporter_id CHAR(36) DEFAULT NULL,
    createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_reporter FOREIGN KEY (reporter_id) REFERENCES Users(id) ON DELETE SET NULL ON UPDATE CASCADE
);
