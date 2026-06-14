package com.rozgarhub.service;

import com.rozgarhub.entity.Employee;
import com.rozgarhub.entity.Payroll;
import com.rozgarhub.repository.EmployeeRepository;
import com.rozgarhub.repository.PayrollRepository;
import com.rozgarhub.utils.TaxCalculator;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class PayrollService {
    
    @Autowired
    private PayrollRepository payrollRepository;
    
    @Autowired
    private EmployeeRepository employeeRepository;
    
    public Payroll generatePayroll(String empId, String month, int year) {
        Employee emp = employeeRepository.findById(empId).orElseThrow();
        
        BigDecimal basicPay = emp.getBasicSalary();
        BigDecimal hra = basicPay.multiply(new BigDecimal("0.20"));
        BigDecimal da = basicPay.multiply(new BigDecimal("0.10"));
        BigDecimal bonus = emp.getAnnualBonus().divide(new BigDecimal("12"), 2, BigDecimal.ROUND_HALF_UP);
        BigDecimal pf = basicPay.multiply(new BigDecimal("0.12"));
        BigDecimal tax = TaxCalculator.calculateMonthlyTax(basicPay.multiply(new BigDecimal("12")));
        BigDecimal leaveDeduction = BigDecimal.ZERO;
        
        BigDecimal grossSalary = basicPay.add(hra).add(da).add(bonus);
        BigDecimal netSalary = grossSalary.subtract(pf).subtract(tax).subtract(leaveDeduction);
        
        Payroll payroll = new Payroll();
        payroll.setEmpId(empId);
        payroll.setPayMonth(month);
        payroll.setPayYear(year);
        payroll.setBasicPay(basicPay);
        payroll.setHra(hra);
        payroll.setDa(da);
        payroll.setBonus(bonus);
        payroll.setPf(pf);
        payroll.setTax(tax);
        payroll.setLeaveDeduction(leaveDeduction);
        payroll.setNetSalary(netSalary);
        payroll.setPaymentDate(LocalDate.now());
        payroll.setStatus("Generated");
        
        return payrollRepository.save(payroll);
    }
    
    public List<Payroll> generateMonthlyPayroll(String month, int year) {
        List<Employee> employees = employeeRepository.findAll();
        List<Payroll> payrolls = new ArrayList<>();
        for (Employee emp : employees) {
            payrolls.add(generatePayroll(emp.getEmpId(), month, year));
        }
        return payrolls;
    }
    
    public List<Payroll> getPayrollByEmployee(String empId) {
        return payrollRepository.findByEmpId(empId);
    }
}