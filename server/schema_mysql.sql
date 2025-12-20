CREATE DATABASE IF NOT EXISTS stardroid_db;
USE stardroid_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    logo_url TEXT,
    cover_url TEXT,
    gallery_images JSON, -- Check if your MySQL version supports JSON, otherwise use TEXT
    source_code_url TEXT,
    link TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional: Initial Admin (password: admin123)
-- You might need to use the /api/setup-admin route to create a hashed password properly,
-- but this is a placeholder if you want to manually insert.
-- INSERT INTO users (email, password_hash) VALUES ('admin@stardroid.com', '$2b$10$YourHashedPasswordHere');
