package com.rozgarhub.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "audit_logs")
@Data
public class AuditLog {
    @Id
    @Column(name = "audit_id")
    private String auditId;
    
    @Column(name = "emp_id")
    private String empId;
    
    private String action;
    private String details;
    
    @Column(name = "user_role")
    private String userRole;
    
    private LocalDateTime timestamp;
    
    @PrePersist
    public void generateId() {
        if (auditId == null) {
            auditId = "AUD" + System.currentTimeMillis();
        }
        if (timestamp == null) timestamp = LocalDateTime.now();
    }
}