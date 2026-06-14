package com.rozgarhub.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "expense_claims")
@Data
public class ExpenseClaim {
    @Id
    @Column(name = "expense_id")
    private String expenseId;
    
    @Column(name = "emp_id", nullable = false)
    private String empId;
    
    private BigDecimal amount;
    private String category;
    private String description;
    
    @Column(name = "expense_date")
    private LocalDate expenseDate;
    
    private String status = "Pending";
    
    @PrePersist
    public void generateId() {
        if (expenseId == null) {
            expenseId = "EXP" + System.currentTimeMillis();
        }
        if (expenseDate == null) expenseDate = LocalDate.now();
    }
}