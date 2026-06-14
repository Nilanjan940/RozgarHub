package com.rozgarhub.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "employees")
@Data
public class Employee {
    @Id
    @Column(name = "emp_id")
    private String empId;
    
    @Column(name = "first_name", nullable = false)
    private String firstName;
    
    @Column(name = "last_name", nullable = false)
    private String lastName;
    
    private String gender;
    private LocalDate dob;
    private String phone;
    private String email;
    private String address;
    
    @Column(name = "hire_date")
    private LocalDate hireDate;
    
    @Column(name = "job_title")
    private String jobTitle;
    
    @Column(name = "basic_salary")
    private BigDecimal basicSalary;
    
    @Column(name = "employee_status")
    private String employeeStatus = "Active";
    
    @Column(name = "dept_id")
    private String deptId;
    
    @Column(name = "profile_pic")
    private String profilePic;
    
    @Column(name = "overtime_hours")
    private Integer overtimeHours = 0;
    
    @Column(name = "pf_number")
    private String pfNumber;
    
    @Column(name = "annual_bonus")
    private BigDecimal annualBonus = BigDecimal.ZERO;
    
    @Column(name = "full_name", insertable = false, updatable = false)
    private String fullName;
    
    @PrePersist
    public void generateEmpId() {
        if (empId == null) {
            long count = 1;
            this.empId = String.format("EMP%03d", (long)(Math.random() * 1000) + 100);
        }
        if (hireDate == null) hireDate = LocalDate.now();
    }
}