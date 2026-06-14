import React, { useState, useEffect } from 'react'
import html2pdf from 'html2pdf.js'
import toast from 'react-hot-toast'
import api from '../../services/api'

const PayrollManagement = () => {
  const [payrollData, setPayrollData] = useState([])
  const [month, setMonth] = useState('May')
  const [year, setYear] = useState(2025)

  useEffect(() => { fetchPayroll() }, [month, year])

  const fetchPayroll = async () => {
    try {
      const res = await api.get('/employees')
      const employees = res.data
      const payrollPromises = employees.map(emp => api.get(`/payroll/employee/${emp.empId}`))
      const payrollResults = await Promise.all(payrollPromises)
      const allPayroll = payrollResults.flatMap(res => res.data)
      setPayrollData(allPayroll.filter(p => p.payMonth === month && p.payYear === year))
    } catch (error) { console.error('Error fetching payroll') }
  }

  const generateMonthlyPayroll = async () => {
    try {
      await api.post(`/payroll/generate-monthly?month=${month}&year=${year}`)
      toast.success('Monthly payroll generated')
      fetchPayroll()
    } catch (error) { toast.error('Generation failed') }
  }

  const downloadPayslip = (employee) => {
    const element = document.createElement('div')
    element.innerHTML = `<div style="padding:20px"><h2>RozgarHub Payslip</h2><p>${employee.empId}</p><p>Net Pay: ₹${employee.netSalary}</p></div>`
    html2pdf().from(element).save()
  }

  return (
    <div className="card p-6">
      <div className="flex justify-between items-center mb-6"><h2 className="text-2xl font-bold">Payroll Management</h2><button onClick={generateMonthlyPayroll} className="btn-primary">Generate Monthly Payroll</button></div>
      <div className="flex gap-4 mb-6"><select value={month} onChange={(e) => setMonth(e.target.value)} className="input-field w-auto"><option>January</option><option>February</option><option>March</option><option>April</option><option>May</option><option>June</option></select><input type="number" value={year} onChange={(e) => setYear(parseInt(e.target.value))} className="input-field w-24" /></div>
      <div className="overflow-x-auto"><table className="w-full"><thead className="bg-gray-100 dark:bg-gray-700"><tr><th className="p-3">Employee ID</th><th>Basic Pay</th><th>HRA</th><th>DA</th><th>PF</th><th>TDS</th><th>Net Salary</th><th>PDF</th></tr></thead><tbody>{payrollData.map((payroll) => (<tr key={payroll.payrollId} className="border-b"><td className="p-3">{payroll.empId}</td><td className="p-3">₹{payroll.basicPay?.toLocaleString()}</td><td className="p-3">₹{payroll.hra?.toLocaleString()}</td><td className="p-3">₹{payroll.da?.toLocaleString()}</td><td className="p-3">₹{payroll.pf?.toLocaleString()}</td><td className="p-3">₹{payroll.tax?.toLocaleString()}</td><td className="p-3 text-green-600 font-bold">₹{payroll.netSalary?.toLocaleString()}</td><td className="p-3"><button onClick={() => downloadPayslip(payroll)} className="btn-sm bg-primary-500 text-white px-3 py-1 rounded">PDF</button></td></tr>))}</tbody></table></div>
    </div>
  )
}

export default PayrollManagement