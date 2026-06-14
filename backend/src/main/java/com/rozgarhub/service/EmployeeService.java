package com.rozgarhub.service;

import com.rozgarhub.entity.Employee;
import com.rozgarhub.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService {
    
    @Autowired
    private EmployeeRepository employeeRepository;
    
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }
    
    public Optional<Employee> getEmployeeById(String id) {
        return employeeRepository.findById(id);
    }
    
    public Employee createEmployee(Employee employee) {
        employee.generateEmpId();
        return employeeRepository.save(employee);
    }
    
    public Employee updateEmployee(String id, Employee employeeDetails) {
        Employee employee = employeeRepository.findById(id).orElseThrow();
        employee.setFirstName(employeeDetails.getFirstName());
        employee.setLastName(employeeDetails.getLastName());
        employee.setEmail(employeeDetails.getEmail());
        employee.setPhone(employeeDetails.getPhone());
        employee.setBasicSalary(employeeDetails.getBasicSalary());
        employee.setJobTitle(employeeDetails.getJobTitle());
        employee.setDeptId(employeeDetails.getDeptId());
        return employeeRepository.save(employee);
    }
    
    public void deleteEmployee(String id) {
        employeeRepository.deleteById(id);
    }
    
    public List<Employee> saveAll(List<Employee> employees) {
        employees.forEach(Employee::generateEmpId);
        return employeeRepository.saveAll(employees);
    }
}