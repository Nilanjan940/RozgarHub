package com.rozgarhub.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "payroll")
@Data
public class Payroll {
    @Id
    @Column(name = "payroll_id")
    private String payrollId;
    
    @Column(name = "emp_id", nullable = false)
    private String empId;
    
    @Column(name = "pay_month")
    private String payMonth;
    
    @Column(name = "pay_year")
    private Integer payYear;
    
    @Column(name = "basic_pay")
    private BigDecimal basicPay;
    
    private BigDecimal hra;
    private BigDecimal da;
    private BigDecimal bonus;
    private BigDecimal pf;
    private BigDecimal tax;
    
    @Column(name = "leave_deduction")
    private BigDecimal leaveDeduction;
    
    @Column(name = "net_salary")
    private BigDecimal netSalary;
    
    @Column(name = "payment_date")
    private LocalDate paymentDate;
    
    private String status = "Generated";
    
    @PrePersist
    public void generateId() {
        if (payrollId == null) {
            payrollId = "PAY" + System.currentTimeMillis();
        }
    }
}