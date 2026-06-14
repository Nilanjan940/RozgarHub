package com.rozgarhub.controller;

import com.rozgarhub.entity.Payroll;
import com.rozgarhub.service.PayrollService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/payroll")
@CrossOrigin(origins = "http://localhost:3000")
public class PayrollController {
    
    @Autowired
    private PayrollService payrollService;
    
    @PostMapping("/generate/{empId}")
    public ResponseEntity<Payroll> generatePayroll(@PathVariable String empId, @RequestParam String month, @RequestParam int year) {
        return ResponseEntity.ok(payrollService.generatePayroll(empId, month, year));
    }
    
    @PostMapping("/generate-monthly")
    public ResponseEntity<List<Payroll>> generateMonthlyPayroll(@RequestParam String month, @RequestParam int year) {
        return ResponseEntity.ok(payrollService.generateMonthlyPayroll(month, year));
    }
    
    @GetMapping("/employee/{empId}")
    public ResponseEntity<List<Payroll>> getEmployeePayroll(@PathVariable String empId) {
        return ResponseEntity.ok(payrollService.getPayrollByEmployee(empId));
    }
}