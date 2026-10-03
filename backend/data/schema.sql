-- SmartFeedbackDB Database Schema
CREATE DATABASE IF NOT EXISTS SmartFeedbackDB;
USE SmartFeedbackDB;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('Admin', 'Student', 'Faculty') NOT NULL DEFAULT 'Student',
    department VARCHAR(100) DEFAULT 'Computer Science',
    status ENUM('Active', 'Inactive') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Feedback Table
CREATE TABLE IF NOT EXISTS feedback (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    name VARCHAR(100) DEFAULT 'Anonymous',
    department VARCHAR(100) NOT NULL,
    feedback_text TEXT NOT NULL,
    rating INT DEFAULT 5,
    sentiment ENUM('Positive', 'Neutral', 'Negative') NOT NULL,
    sentiment_score FLOAT DEFAULT 0.0,
    category ENUM('Faculty', 'Infrastructure', 'Academics', 'Facilities', 'Campus Services', 'Others') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Seed Initial Users
-- Password for all: admin123, student123, faculty123
INSERT INTO users (name, email, password_hash, role, department, status) VALUES
('Dr. Sarthak Chaudhari', 'admin@college.edu', 'scrypt:32768:8:1$5T9kAAswKMPCiHVu$b8c6a3a2d43018bd6c659a6ce11a3342fe71ba099ad8ca15155e4b2ecfd659e866edfd58f47bdf6923d892a4487f74323dc1b9e6cb30b7cceb0d420780f66974', 'Admin', 'Administration', 'Active'),
('Rohit', 'student@college.edu', 'scrypt:32768:8:1$f59TMzQ4MQ9gVypw$ebf66cb7d763bfc234d885737a4dd326708b9c15293b242d0e84d999ff036867b24b1b05458fd97e3f730058c480976d5d1fac4d9e2f784a63d19df123e67b56', 'Student', 'Computer Science', 'Active'),
('Prof. Angela Ray', 'faculty@college.edu', 'scrypt:32768:8:1$cn7XXDmaAUx0qnIv$d36820953840753ec1ee4bdfc19e381f27ff94a2b71b3b05d9a8d940fd74905d71a5b9db216b4ce3549c5f30a3c4773446c6499db403ee282b04c1d47e18ed88', 'Faculty', 'Computer Science', 'Active')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- Seed Initial Feedback records
INSERT INTO feedback (name, department, feedback_text, rating, sentiment, sentiment_score, category, created_at) VALUES
('Rahul Paul', 'Computer Science', 'Faculty is very supportive and interactive during coding lab sessions.', 5, 'Positive', 0.88, 'Faculty', NOW() - INTERVAL 1 DAY),
('Sneha Sinha', 'IT', 'Poor infrastructure in lab 3. Several computer systems fail to boot or have broken keyboards.', 2, 'Negative', -0.72, 'Infrastructure', NOW() - INTERVAL 2 DAY),
('Anant Deshmukh', 'Mechanical', 'Good teaching and social rewards. The curriculum aligns well with modern industry standards.', 4, 'Positive', 0.65, 'Academics', NOW() - INTERVAL 3 DAY),
('Pooja Sharma', 'Civil', 'Shortage of reference books in library. Need more copies of structural analysis.', 2, 'Negative', -0.58, 'Facilities', NOW() - INTERVAL 4 DAY),
('Rohit Andrew', 'Electrical', 'Mess food quality can be improved. Hygiene in dining area needs attention.', 3, 'Neutral', 0.05, 'Campus Services', NOW() - INTERVAL 5 DAY),
('Aarav Mehta', 'Computer Science', 'The artificial intelligence elective lecture series was deeply engaging and hands-on.', 5, 'Positive', 0.91, 'Academics', NOW() - INTERVAL 6 DAY),
('Kavita Iyer', 'IT', 'Wi-Fi connection drops repeatedly in block B classrooms during online exams.', 1, 'Negative', -0.82, 'Infrastructure', NOW() - INTERVAL 7 DAY),
('Vikram Joshi', 'Business', 'Career counseling and internship placement drive support was exceptionally helpful.', 5, 'Positive', 0.85, 'Campus Services', NOW() - INTERVAL 8 DAY),
('Neha Verma', 'Mechanical', 'Classroom projectors are dim and require maintenance before presentations.', 2, 'Negative', -0.61, 'Facilities', NOW() - INTERVAL 9 DAY),
('Aditya Nair', 'Civil', 'Faculty gives prompt clarifications and constructive feedback on design submissions.', 4, 'Positive', 0.74, 'Faculty', NOW() - INTERVAL 10 DAY);
