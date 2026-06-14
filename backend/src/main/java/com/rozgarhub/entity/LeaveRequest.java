package com.rozgarhub.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "leave_records")
@Data
public class LeaveRequest {
    @Id
    @Column(name = "leave_id")
    private String leaveId;
    
    @Column(name = "emp_id", nullable = false)
    private String empId;
    
    @Column(name = "leave_type")
    private String leaveType;
    
    @Column(name = "from_date")
    private LocalDate fromDate;
    
    @Column(name = "to_date")
    private LocalDate toDate;
    
    private String reason;
    
    @Column(name = "leave_status")
    private String leaveStatus = "Pending";
    
    @PrePersist
    public void generateId() {
        if (leaveId == null) {
            leaveId = "LVE" + System.currentTimeMillis();
        }
    }
}