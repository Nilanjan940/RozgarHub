-- =====================================================
-- ROZGARHUB DATABASE SCHEMA - CORRECTED VERSION
-- Run this entire file in VS Code MySQL extension
-- =====================================================

-- Drop database if exists (clean start)
DROP DATABASE IF EXISTS rozgarhub_db;

-- Create fresh database
CREATE DATABASE rozgarhub_db;
USE rozgarhub_db;

-- =====================================================
-- 1. DEPARTMENT TABLE
-- =====================================================
CREATE TABLE departments (
    dept_id VARCHAR(10) PRIMARY KEY,
    dept_name VARCHAR(50) UNIQUE NOT NULL,
    manager_id VARCHAR(10),
    created_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- 2. EMPLOYEE TABLE
-- =====================================================
CREATE TABLE employees (
    emp_id VARCHAR(10) PRIMARY KEY,
    first_name VARCHAR(30) NOT NULL,
    last_name VARCHAR(30) NOT NULL,
    full_name VARCHAR(61) GENERATED ALWAYS AS (CONCAT(first_name, ' ', last_name)) STORED,
    gender VARCHAR(10) CHECK (gender IN ('Male', 'Female', 'Other')),
    dob DATE NOT NULL,
    phone VARCHAR(10) UNIQUE NOT NULL,
    email VARCHAR(50) UNIQUE NOT NULL,
    address VARCHAR(150),
    hire_date DATE DEFAULT (CURRENT_DATE),
    job_title VARCHAR(50),
    basic_salary DECIMAL(10,2) CHECK (basic_salary > 0),
    employee_status VARCHAR(20) DEFAULT 'Active',
    dept_id VARCHAR(10),
    profile_pic VARCHAR(255),
    overtime_hours INT DEFAULT 0,
    pf_number VARCHAR(20),
    annual_bonus DECIMAL(10,2) DEFAULT 0,
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);

-- =====================================================
-- 3. ATTENDANCE TABLE
-- =====================================================
CREATE TABLE attendance (
    attendance_id VARCHAR(15) PRIMARY KEY,
    emp_id VARCHAR(10) NOT NULL,
    attendance_date DATE NOT NULL,
    status VARCHAR(10) CHECK (status IN ('Present', 'Absent', 'Half Day')),
    check_in_time VARCHAR(10),
    check_out_time VARCHAR(10),
    FOREIGN KEY (emp_id) REFERENCES employees(emp_id),
    UNIQUE KEY unique_attendance (emp_id, attendance_date)
);

-- =====================================================
-- 4. LEAVE RECORDS TABLE
-- =====================================================
CREATE TABLE leave_records (
    leave_id VARCHAR(15) PRIMARY KEY,
    emp_id VARCHAR(10) NOT NULL,
    leave_type VARCHAR(30) NOT NULL,
    from_date DATE NOT NULL,
    to_date DATE NOT NULL,
    reason TEXT,
    leave_status VARCHAR(20) DEFAULT 'Pending',
    FOREIGN KEY (emp_id) REFERENCES employees(emp_id)
);

-- =====================================================
-- 5. EXPENSE CLAIMS TABLE
-- =====================================================
CREATE TABLE expense_claims (
    expense_id VARCHAR(15) PRIMARY KEY,
    emp_id VARCHAR(10) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    category VARCHAR(30) NOT NULL,
    description TEXT,
    expense_date DATE DEFAULT (CURRENT_DATE),
    status VARCHAR(20) DEFAULT 'Pending',
    FOREIGN KEY (emp_id) REFERENCES employees(emp_id)
);

-- =====================================================
-- 6. PAYROLL TABLE
-- =====================================================
CREATE TABLE payroll (
    payroll_id VARCHAR(15) PRIMARY KEY,
    emp_id VARCHAR(10) NOT NULL,
    pay_month VARCHAR(15) NOT NULL,
    pay_year INT NOT NULL,
    basic_pay DECIMAL(10,2),
    hra DECIMAL(10,2),
    da DECIMAL(10,2),
    bonus DECIMAL(10,2),
    pf DECIMAL(10,2),
    tax DECIMAL(10,2),
    leave_deduction DECIMAL(10,2),
    net_salary DECIMAL(10,2),
    payment_date DATE,
    status VARCHAR(20) DEFAULT 'Generated',
    FOREIGN KEY (emp_id) REFERENCES employees(emp_id)
);

-- =====================================================
-- 7. AUDIT LOGS TABLE
-- =====================================================
CREATE TABLE audit_logs (
    audit_id VARCHAR(15) PRIMARY KEY,
    emp_id VARCHAR(10),
    action VARCHAR(100),
    details TEXT,
    user_role VARCHAR(20),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- 8. USERS TABLE (Authentication)
-- =====================================================
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(100),
    role VARCHAR(20) DEFAULT 'EMPLOYEE',
    emp_id VARCHAR(10),
    profile_pic VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (emp_id) REFERENCES employees(emp_id)
);

-- =====================================================
-- INSERT SAMPLE DATA
-- =====================================================

-- Insert Departments
INSERT INTO departments (dept_id, dept_name) VALUES 
('DEPT01', 'Information Technology'),
('DEPT02', 'Human Resources'),
('DEPT03', 'Finance'),
('DEPT04', 'Marketing'),
('DEPT05', 'Operations');

-- Insert Employees
INSERT INTO employees (emp_id, first_name, last_name, gender, dob, phone, email, address, hire_date, job_title, basic_salary, dept_id, pf_number, annual_bonus) VALUES 
('EMP001', 'Admin', 'User', 'Male', '1990-01-01', '9999999999', 'admin@rozgar.com', 'Corporate Office', '2020-01-01', 'System Administrator', 100000, 'DEPT01', 'PF001', 24000),
('EMP002', 'Priya', 'Sharma', 'Female', '1990-08-20', '9876543211', 'priya@rozgar.com', 'Mumbai', '2021-03-15', 'Senior Developer', 85000, 'DEPT01', 'PF002', 18000),
('EMP003', 'Rahul', 'Verma', 'Male', '1988-05-10', '9876543212', 'rahul@rozgar.com', 'Delhi', '2022-01-20', 'Finance Manager', 75000, 'DEPT03', 'PF003', 12000),
('EMP004', 'Neha', 'Gupta', 'Female', '1992-11-25', '9876543213', 'neha@rozgar.com', 'Bangalore', '2021-08-10', 'Marketing Lead', 65000, 'DEPT04', 'PF004', 20000),
('EMP005', 'Mike', 'Johnson', 'Male', '1987-07-30', '9876543214', 'mike@rozgar.com', 'Chennai', '2023-02-01', 'HR Manager', 70000, 'DEPT02', 'PF005', 15000);

-- Insert Users (Password: admin123 and emp123)
INSERT INTO users (username, password, email, name, role, emp_id) VALUES 
('admin@rozgar.com', 'admin123', 'admin@rozgar.com', 'Admin User', 'ADMIN', 'EMP001'),
('priya@rozgar.com', 'emp123', 'priya@rozgar.com', 'Priya Sharma', 'EMPLOYEE', 'EMP002'),
('rahul@rozgar.com', 'emp123', 'rahul@rozgar.com', 'Rahul Verma', 'EMPLOYEE', 'EMP003');

-- Insert Sample Attendance (using direct INSERT instead of procedure)
INSERT INTO attendance (attendance_id, emp_id, attendance_date, status, check_in_time, check_out_time) VALUES 
('ATT001', 'EMP001', CURDATE(), 'Present', '09:30', '18:00'),
('ATT002', 'EMP002', CURDATE(), 'Present', '09:30', '18:00'),
('ATT003', 'EMP003', CURDATE(), 'Absent', NULL, NULL),
('ATT004', 'EMP004', CURDATE(), 'Present', '09:30', '18:00'),
('ATT005', 'EMP005', CURDATE(), 'Present', '09:30', '18:00');

-- Insert attendance for last 10 days for EMP001
INSERT INTO attendance (attendance_id, emp_id, attendance_date, status, check_in_time, check_out_time) VALUES 
('ATT006', 'EMP001', DATE_SUB(CURDATE(), INTERVAL 1 DAY), 'Present', '09:30', '18:00'),
('ATT007', 'EMP001', DATE_SUB(CURDATE(), INTERVAL 2 DAY), 'Present', '09:30', '18:00'),
('ATT008', 'EMP001', DATE_SUB(CURDATE(), INTERVAL 3 DAY), 'Absent', NULL, NULL),
('ATT009', 'EMP001', DATE_SUB(CURDATE(), INTERVAL 4 DAY), 'Present', '09:30', '18:00'),
('ATT010', 'EMP001', DATE_SUB(CURDATE(), INTERVAL 5 DAY), 'Present', '09:30', '18:00');

-- Insert Sample Leave Records
INSERT INTO leave_records (leave_id, emp_id, leave_type, from_date, to_date, reason, leave_status) VALUES 
('LVE001', 'EMP002', 'Sick Leave', DATE_SUB(CURDATE(), INTERVAL 5 DAY), DATE_SUB(CURDATE(), INTERVAL 3 DAY), 'Fever and cold', 'Approved'),
('LVE002', 'EMP003', 'Casual Leave', DATE_ADD(CURDATE(), INTERVAL 2 DAY), DATE_ADD(CURDATE(), INTERVAL 4 DAY), 'Family function', 'Pending');

-- Insert Sample Expense Claims
INSERT INTO expense_claims (expense_id, emp_id, amount, category, description, expense_date, status) VALUES 
('EXP001', 'EMP002', 3500, 'Travel', 'Client meeting cab fare', DATE_SUB(CURDATE(), INTERVAL 10 DAY), 'Approved'),
('EXP002', 'EMP004', 1200, 'Meals', 'Team lunch meeting', DATE_SUB(CURDATE(), INTERVAL 5 DAY), 'Pending');

-- Insert Sample Payroll
INSERT INTO payroll (payroll_id, emp_id, pay_month, pay_year, basic_pay, hra, da, bonus, pf, tax, net_salary, payment_date, status) VALUES 
('PAY001', 'EMP001', 'May', 2025, 100000, 20000, 10000, 2000, 12000, 8000, 112000, CURDATE(), 'Generated'),
('PAY002', 'EMP002', 'May', 2025, 85000, 17000, 8500, 1500, 10200, 6800, 95000, CURDATE(), 'Generated'),
('PAY003', 'EMP003', 'May', 2025, 75000, 15000, 7500, 1000, 9000, 6000, 83500, CURDATE(), 'Generated'),
('PAY004', 'EMP004', 'May', 2025, 65000, 13000, 6500, 500, 7800, 5200, 72000, CURDATE(), 'Generated'),
('PAY005', 'EMP005', 'May', 2025, 70000, 14000, 7000, 800, 8400, 5600, 77400, CURDATE(), 'Generated');

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
SELECT '=========================================' as '';
SELECT 'DATABASE SETUP COMPLETE!' as Status;
SELECT '=========================================' as '';

-- Show counts
SELECT 'Tables Count' as Info, COUNT(*) as Count FROM information_schema.tables WHERE table_schema = 'rozgarhub_db';
SELECT 'Departments' as Table_Name, COUNT(*) as Records FROM departments
UNION ALL
SELECT 'Employees', COUNT(*) FROM employees
UNION ALL
SELECT 'Users', COUNT(*) FROM users
UNION ALL
SELECT 'Attendance', COUNT(*) FROM attendance
UNION ALL
SELECT 'Leave Records', COUNT(*) FROM leave_records
UNION ALL
SELECT 'Expense Claims', COUNT(*) FROM expense_claims
UNION ALL
SELECT 'Payroll', COUNT(*) FROM payroll;

-- Show sample data
SELECT '=========================================' as '';
SELECT 'Sample Employees:' as '';
SELECT emp_id, first_name, last_name, email, job_title, basic_salary FROM employees LIMIT 3;

SELECT 'Sample Users:' as '';
SELECT username, email, name, role FROM users;

SELECT 'Sample Attendance:' as '';
SELECT emp_id, attendance_date, status FROM attendance WHERE attendance_date = CURDATE();

-- Show all tables
SHOW TABLES;

-- =====================================================
-- END OF SCHEMA
-- =====================================================