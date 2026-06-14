package com.rozgarhub.utils;

import java.math.BigDecimal;
import java.math.RoundingMode;

public class TaxCalculator {
    
    private static final BigDecimal STANDARD_DEDUCTION = new BigDecimal("50000");
    
    public static BigDecimal calculateMonthlyTax(BigDecimal annualSalary) {
        BigDecimal taxable = annualSalary.subtract(STANDARD_DEDUCTION).max(BigDecimal.ZERO);
        BigDecimal tax = BigDecimal.ZERO;
        
        if (taxable.compareTo(new BigDecimal("300000")) > 0) {
            BigDecimal slab = taxable.min(new BigDecimal("700000")).subtract(new BigDecimal("300000"));
            if (slab.compareTo(BigDecimal.ZERO) > 0) tax = tax.add(slab.multiply(new BigDecimal("0.05")));
        }
        if (taxable.compareTo(new BigDecimal("700000")) > 0) {
            BigDecimal slab = taxable.min(new BigDecimal("1000000")).subtract(new BigDecimal("700000"));
            if (slab.compareTo(BigDecimal.ZERO) > 0) tax = tax.add(slab.multiply(new BigDecimal("0.10")));
        }
        if (taxable.compareTo(new BigDecimal("1000000")) > 0) {
            BigDecimal slab = taxable.min(new BigDecimal("1200000")).subtract(new BigDecimal("1000000"));
            if (slab.compareTo(BigDecimal.ZERO) > 0) tax = tax.add(slab.multiply(new BigDecimal("0.15")));
        }
        if (taxable.compareTo(new BigDecimal("1200000")) > 0) {
            BigDecimal slab = taxable.min(new BigDecimal("1500000")).subtract(new BigDecimal("1200000"));
            if (slab.compareTo(BigDecimal.ZERO) > 0) tax = tax.add(slab.multiply(new BigDecimal("0.20")));
        }
        if (taxable.compareTo(new BigDecimal("1500000")) > 0) {
            BigDecimal slab = taxable.subtract(new BigDecimal("1500000"));
            tax = tax.add(slab.multiply(new BigDecimal("0.30")));
        }
        
        BigDecimal cess = tax.multiply(new BigDecimal("0.04"));
        BigDecimal totalTax = tax.add(cess);
        
        return totalTax.divide(new BigDecimal("12"), 0, RoundingMode.HALF_UP);
    }
}