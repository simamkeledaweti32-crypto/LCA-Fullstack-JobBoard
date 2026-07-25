CREATE DATABASE jobboard_za;
USE jobboard_za;

CREATE TABLE jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO jobs (title, company, location, description) VALUES
('Frontend Developer', 'TechVibe ZA', 'Cape Town', 'Build Vue 3 applications'),
('Backend Developer', 'CodeWave', 'Johannesburg', 'Node.js + Express + MySQL');
