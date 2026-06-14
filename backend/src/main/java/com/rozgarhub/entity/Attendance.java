package com.rozgarhub.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "attendance")
@Data
public class Attendance {
    @Id
    @Column(name = "attendance_id")
    private String attendanceId;
    
    @Column(name = "emp_id", nullable = false)
    private String empId;
    
    @Column(name = "attendance_date")
    private LocalDate attendanceDate;
    
    private String status;
    
    @Column(name = "check_in_time")
    private String checkInTime;
    
    @Column(name = "check_out_time")
    private String checkOutTime;
    
    @PrePersist
    public void generateId() {
        if (attendanceId == null) {
            attendanceId = "ATT" + System.currentTimeMillis();
        }
    }
}