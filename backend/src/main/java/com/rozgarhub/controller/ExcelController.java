package com.rozgarhub.controller;

import com.rozgarhub.entity.Employee;
import com.rozgarhub.service.EmployeeService;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/excel")
@CrossOrigin(origins = "http://localhost:3000")
public class ExcelController {
    
    @Autowired
    private EmployeeService employeeService;
    
    @PostMapping("/import")
    public ResponseEntity<?> importEmployees(@RequestParam("file") MultipartFile file) {
        try {
            List<Employee> employees = parseExcelFile(file.getInputStream());
            List<Employee> saved = employeeService.saveAll(employees);
            return ResponseEntity.ok(Map.of("message", "Imported " + saved.size() + " employees", "count", saved.size()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping("/template")
    public ResponseEntity<byte[]> downloadTemplate() {
        try {
            Workbook workbook = new XSSFWorkbook();
            Sheet sheet = workbook.createSheet("Employees");
            
            Row header = sheet.createRow(0);
            String[] columns = {"First Name", "Last Name", "Email", "Phone", "Gender", "DOB (YYYY-MM-DD)", 
                               "Address", "Job Title", "Basic Salary", "Department ID"};
            for (int i = 0; i < columns.length; i++) {
                Cell cell = header.createCell(i);
                cell.setCellValue(columns[i]);
                CellStyle style = workbook.createCellStyle();
                Font font = workbook.createFont();
                font.setBold(true);
                style.setFont(font);
                cell.setCellStyle(style);
            }
            
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            workbook.write(out);
            workbook.close();
            
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=employee_template.xlsx")
                    .body(out.toByteArray());
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    private List<Employee> parseExcelFile(InputStream inputStream) throws Exception {
        List<Employee> employees = new ArrayList<>();
        Workbook workbook = new XSSFWorkbook(inputStream);
        Sheet sheet = workbook.getSheetAt(0);
        
        for (int i = 1; i <= sheet.getLastRowNum(); i++) {
            Row row = sheet.getRow(i);
            if (row == null) continue;
            
            Employee emp = new Employee();
            emp.setFirstName(getCellValue(row.getCell(0)));
            emp.setLastName(getCellValue(row.getCell(1)));
            emp.setEmail(getCellValue(row.getCell(2)));
            emp.setPhone(getCellValue(row.getCell(3)));
            emp.setGender(getCellValue(row.getCell(4)));
            emp.setDob(LocalDate.parse(getCellValue(row.getCell(5))));
            emp.setAddress(getCellValue(row.getCell(6)));
            emp.setJobTitle(getCellValue(row.getCell(7)));
            emp.setBasicSalary(new BigDecimal(getCellValue(row.getCell(8))));
            emp.setDeptId(getCellValue(row.getCell(9)));
            emp.setHireDate(LocalDate.now());
            emp.setEmployeeStatus("Active");
            
            employees.add(emp);
        }
        workbook.close();
        return employees;
    }
    
    private String getCellValue(Cell cell) {
        if (cell == null) return null;
        switch (cell.getCellType()) {
            case STRING: return cell.getStringCellValue();
            case NUMERIC: return String.valueOf((long) cell.getNumericCellValue());
            default: return null;
        }
    }
}