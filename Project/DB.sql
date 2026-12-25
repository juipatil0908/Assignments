CREATE DATABASE Sunbeam_course_management_system;
USE Sunbeam_course_management_system;

CREATE TABLE courses(
course_id INT PRIMARY KEY AUTO_INCREMENT,
course_name VARCHAR(150) NOT NULL,
description text,
start_date DATE NOT NULL,
end_date DATE NOT NULL,
total_planned_hours DECIMAL(8,2),
status enum('active' , 'completed' , 'upcoming') DEFAULT 'upcoming'
);

CREATE TABLE users(
user_id INT PRIMARY KEY AUTO_INCREMENT,
name VARCHAR(100) NOT NULL,
email VARCHAR(100) UNIQUE NOT NULL,
password VARCHAR(255) NOT NULL,
phone VARCHAR(15),
designation VARCHAR(100),
role enum('admin', 'staff') DEFAULT 'staff',
status enum('active', 'inactive') DEFAULT 'active'
);

CREATE TABLE modules(
module_id INT PRIMARY KEY AUTO_INCREMENT,
course_id INT NOT NULL,
module_name VARCHAR(150) NOT NULL,
description text,
planned_hours DECIMAL(8,2),
status enum('active' , 'completed' , 'upcoming') DEFAULT 'upcoming',

FOREIGN KEY (course_id) REFERENCES courses (course_id)
);

CREATE TABLE schedules(
schedule_id INT PRIMARY KEY AUTO_INCREMENT,
course_id INT NOT NULL,
module_id INT NOT NULL,
staff_id INT NOT NULL,
schedule_date DATE NOT NULL,
start_time TIME NOT NULL,
end_time TIME NOT NULL,
session_type enum('theory', 'practical', 'online'),
topic VARCHAR(255),
stutus enum('scheduled', 'completed', 'cancelled') DEFAULT 'scheduled',
created_by INT NOT NULL,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

FOREIGN KEY(course_id) REFERENCES courses(course_id),
FOREIGN KEY(module_id) REFERENCES modules(module_id),
FOREIGN KEY(staff_id) REFERENCES users(user_id),
FOREIGN KEY(created_by) REFERENCES users(user_id)
);

DESC schedules;

ALTER TABLE schedules
RENAME COLUMN stutus TO status;

CREATE TABLE teaching_logs(
log_id INT PRIMARY KEY AUTO_INCREMENT,
schedule_id INT NOT NULL,
staff_id INT NOT NULL,
topics_covered text,
actual_start_time TIME NOT NULL,
actual_end_time TIME NOT NULL,
hours_completed DECIMAL(8,2),
remarks text,
status enum('submitted', 'approved', 'rejected') DEFAULT 'submitted',
reviewed_by INT,
rejection_reason TEXT,
reviewed_at TIMESTAMP NULL,
submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

FOREIGN KEY(schedule_id) REFERENCES schedules(schedule_id),
FOREIGN KEY(staff_id) REFERENCES users(user_id),
FOREIGN KEY(reviewed_by) REFERENCES users(user_id)
);

SHOW TABLES;

INSERT INTO courses(course_name, description, start_date, end_date, total_planned_hours, status) 
VALUES
('Full Stack Development', 'Complete web development course', '2026-01-01', '2026-06-30', 120.00, 'active'),
('Java Programming', 'Core and Advanced Java', '2026-02-01', '2026-05-30', 90.00, 'active'),
('Database Management', 'SQL and Database concepts', '2026-03-01', '2026-07-30', 80.00, 'upcoming'),
('Python Programming', 'Python fundamentals and advanced concepts', '2025-06-01', '2025-12-30', 100.00, 'completed');

INSERT INTO users(name, email, password, phone, designation, role, status)
VALUES
('Rahul Patil', 'rahul@gmail.com', 'rahul123', '9876543210', 'Administrator', 'admin', 'active'),
('Priya Sharma', 'priya@gmail.com', 'priya123', '9876543211', 'Java Trainer', 'staff', 'active'),
('Amit Deshmukh', 'amit@gmail.com', 'amit123', '9876543212', 'Web Developer Trainer', 'staff', 'active'),
('Sneha Joshi', 'sneha@gmail.com', 'sneha123', '9876543213', 'Database Trainer', 'staff', 'active'),
('Neha Kulkarni', 'neha@gmail.com', 'neha123', '9876543214', 'Python Trainer', 'staff', 'inactive');

INSERT INTO modules(course_id, module_name, description, planned_hours, status)
VALUES
(1, 'HTML and CSS', 'Frontend development basics', 25.00, 'completed'),
(1, 'JavaScript', 'JavaScript programming concepts', 30.00, 'active'),
(2, 'Core Java', 'Java fundamentals and OOP concepts', 40.00, 'active'),
(2, 'Advanced Java', 'JDBC, Servlets and JSP', 50.00, 'upcoming'),
(3, 'SQL Basics', 'Introduction to SQL queries', 35.00, 'upcoming'),
(4, 'Python Basics', 'Python programming fundamentals', 40.00, 'completed');

INSERT INTO schedules(course_id, module_id, staff_id, schedule_date, start_time, end_time, session_type, topic, status, created_by)
VALUES
(1, 1, 3, '2026-12-20', '09:00:00', '11:00:00', 'theory', 'Introduction to HTML', 'completed', 1),
(1, 2, 3, '2026-12-21', '11:00:00', '13:00:00', 'practical', 'JavaScript Functions', 'completed', 1),
(2, 3, 2, '2026-12-22', '09:00:00', '12:00:00', 'theory', 'Object Oriented Programming', 'completed', 1),
(2, 4, 2, '2026-12-26', '10:00:00', '12:00:00', 'practical', 'JDBC Connectivity', 'scheduled', 1),
(3, 5, 4, '2026-12-27', '14:00:00', '16:00:00', 'theory', 'SQL Introduction', 'scheduled', 1);

INSERT INTO teaching_logs(schedule_id, staff_id, topics_covered, actual_start_time, actual_end_time, hours_completed, remarks, status, reviewed_by, rejection_reason, reviewed_at)
VALUES
(1, 3, 'HTML tags, elements and basic structure', '09:05:00', '11:00:00', 1.92, 'Session completed successfully', 'approved', 1, NULL, '2026-12-20 12:00:00'),
(2, 3, 'Functions, arrays and JavaScript basics', '11:00:00', '13:00:00', 2.00, 'Practical session completed', 'approved', 1, NULL, '2026-12-21 14:00:00'),
(3, 2, 'Classes, objects and inheritance', '09:10:00', '12:00:00', 2.83, 'Good student participation', 'submitted', NULL, NULL, NULL);