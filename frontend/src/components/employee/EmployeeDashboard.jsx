import React from 'react'
import { useSelector } from 'react-redux'
import StatCard from '../common/StatCard'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const EmployeeDashboard = () => {
  const { user } = useSelector((state) => state.auth)
  
  const attendanceData = [
    { week: 'Week 1', days: 5 },
    { week: 'Week 2', days: 4 },
    { week: 'Week 3', days: 5 },
    { week: 'Week 4', days: 4 },
  ]

  const netSalary = 78500

  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Net Salary (May)" value={`₹${netSalary.toLocaleString()}`} icon="fas fa-rupee-sign" color="success" />
        <StatCard title="Present Days" value="18/22" icon="fas fa-calendar-check" color="primary" />
        <StatCard title="Department" value="Engineering" icon="fas fa-building" color="warning" />
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4">My Attendance Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={attendanceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="days" stroke="#6366f1" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 card p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Payslip Summary</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            <p className="text-sm text-gray-500">Basic Salary</p>
            <p className="text-xl font-bold">₹85,000</p>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            <p className="text-sm text-gray-500">HRA (20%)</p>
            <p className="text-xl font-bold">₹17,000</p>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            <p className="text-sm text-gray-500">TDS (Tax)</p>
            <p className="text-xl font-bold text-red-500">-₹8,500</p>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            <p className="text-sm text-gray-500">Net Pay</p>
            <p className="text-xl font-bold text-green-600">₹78,500</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmployeeDashboard