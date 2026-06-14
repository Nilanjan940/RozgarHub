import React, { useState, useEffect } from 'react'
import html2pdf from 'html2pdf.js'
import { useSelector } from 'react-redux'
import api from '../../services/api'

const EmployeePayslip = () => {
  const { user } = useSelector((state) => state.auth)
  const [payroll, setPayroll] = useState(null)

  useEffect(() => { fetchPayroll() }, [])

  const fetchPayroll = async () => {
    try {
      const res = await api.get(`/payroll/employee/${user.empId}`)
      const payrolls = res.data
      setPayroll(payrolls.find(p => p.payMonth === 'May' && p.payYear === 2025))
    } catch (error) { console.error('Error fetching payroll') }
  }

  const downloadPDF = () => {
    const element = document.getElementById('payslip-content')
    html2pdf().from(element).save()
  }

  if (!payroll) return <div className="flex justify-center items-center h-64"><i className="fas fa-spinner fa-spin text-3xl"></i></div>

  return (
    <div className="animate-fade-in"><div className="card p-6 max-w-3xl mx-auto"><div className="text-center mb-6"><h2 className="text-2xl font-bold">Payslip - May 2026</h2><p className="text-gray-500">RozgarHub Enterprise HRMS</p></div><div id="payslip-content" className="p-6"><div className="border-b pb-4 mb-4"><div className="grid grid-cols-2 gap-4"><div><strong>Employee Name:</strong> {user?.name}</div><div><strong>Employee ID:</strong> {user?.empId}</div></div></div><div className="space-y-2 mb-4"><div className="flex justify-between py-2 border-b"><span>Basic Salary</span><span>₹{payroll.basicPay?.toLocaleString()}</span></div><div className="flex justify-between py-2 border-b"><span>HRA (20%)</span><span>₹{payroll.hra?.toLocaleString()}</span></div><div className="flex justify-between py-2 border-b"><span>DA (10%)</span><span>₹{payroll.da?.toLocaleString()}</span></div><div className="flex justify-between py-2 border-b"><span>Bonus</span><span>₹{payroll.bonus?.toLocaleString()}</span></div><div className="flex justify-between py-2 border-b font-semibold"><span>Gross Salary</span><span>₹{(payroll.basicPay + payroll.hra + payroll.da + payroll.bonus).toLocaleString()}</span></div><div className="flex justify-between py-2 border-b text-red-600"><span>PF (12%)</span><span>-₹{payroll.pf?.toLocaleString()}</span></div><div className="flex justify-between py-2 border-b text-red-600"><span>TDS (New Regime)</span><span>-₹{payroll.tax?.toLocaleString()}</span></div><div className="flex justify-between py-2 text-xl font-bold text-green-600"><span>Net Pay</span><span>₹{payroll.netSalary?.toLocaleString()}</span></div></div><div className="text-xs text-gray-500 mt-4 pt-4 border-t">*Tax calculated as per New Regime with Standard Deduction ₹50,000 & 4% Cess</div></div><button onClick={downloadPDF} className="btn-primary w-full mt-4"><i className="fas fa-download mr-2"></i> Download PDF</button></div></div>
  )
}

export default EmployeePayslip