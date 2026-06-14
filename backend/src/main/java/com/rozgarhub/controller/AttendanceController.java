package com.rozgarhub.controller;

import com.rozgarhub.entity.Attendance;
import com.rozgarhub.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "http://localhost:3000")
public class AttendanceController {
    
    @Autowired
    private AttendanceRepository attendanceRepository;
    
    @PostMapping("/mark")
    public ResponseEntity<Attendance> markAttendance(@RequestBody Map<String, Object> request) {
        String empId = (String) request.get("empId");
        String date = (String) request.get("date");
        String status = (String) request.get("status");
        
        Attendance attendance = new Attendance();
        attendance.setEmpId(empId);
        attendance.setAttendanceDate(LocalDate.parse(date));
        attendance.setStatus(status);
        attendance.setCheckInTime("09:30");
        attendance.setCheckOutTime("18:00");
        
        return ResponseEntity.ok(attendanceRepository.save(attendance));
    }
    
    @GetMapping("/employee/{empId}")
    public ResponseEntity<List<Attendance>> getEmployeeAttendance(@PathVariable String empId) {
        return ResponseEntity.ok(attendanceRepository.findByEmpId(empId));
    }
    
    @GetMapping("/date/{date}")
    public ResponseEntity<List<Attendance>> getAttendanceByDate(@PathVariable String date) {
        return ResponseEntity.ok(attendanceRepository.findByAttendanceDate(LocalDate.parse(date)));
    }
}