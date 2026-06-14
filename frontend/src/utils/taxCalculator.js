export const calculateMonthlyTax = (annualSalary) => {
  const standardDeduction = 50000
  let taxableIncome = Math.max(0, annualSalary - standardDeduction)
  let tax = 0
  
  if (taxableIncome > 300000) tax += (Math.min(taxableIncome, 700000) - 300000) * 0.05
  if (taxableIncome > 700000) tax += (Math.min(taxableIncome, 1000000) - 700000) * 0.10
  if (taxableIncome > 1000000) tax += (Math.min(taxableIncome, 1200000) - 1000000) * 0.15
  if (taxableIncome > 1200000) tax += (Math.min(taxableIncome, 1500000) - 1200000) * 0.20
  if (taxableIncome > 1500000) tax += (taxableIncome - 1500000) * 0.30
  
  const cess = tax * 0.04
  return Math.round((tax + cess) / 12)
}

export const calculateOvertimePay = (monthlySalary, overtimeHours) => {
  const hourlyRate = monthlySalary / (22 * 8)
  return Math.round(overtimeHours * hourlyRate * 1.5)
}