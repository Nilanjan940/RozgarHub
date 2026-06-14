import React, { useState, useEffect } from 'react'
import StatCard from '../common/StatCard'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const AdminDashboard = () => {
  const [stats] = useState({
    totalEmployees: 5,
    totalPayroll: 420000,
    avgAttendance: 94,
    pendingApprovals: 3,
  })

  const salaryData = [
    { month: 'Jan', salary: 350000, tds: 35000 },
    { month: 'Feb', salary: 380000, tds: 38000 },
    { month: 'Mar', salary: 400000, tds: 40000 },
    { month: 'Apr', salary: 410000, tds: 41000 },
    { month: 'May', salary: 420000, tds: 42000 },
  ]

  const departmentData = [
    { name: 'Engineering', value: 35, color: '#6366f1' },
    { name: 'Marketing', value: 25, color: '#10b981' },
    { name: 'Product', value: 20, color: '#f59e0b' },
    { name: 'HR', value: 12, color: '#ef4444' },
    { name: 'Sales', value: 8, color: '#8b5cf6' },
  ]

  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Employees" value={stats.totalEmployees} icon="fas fa-users" color="primary" />
        <StatCard title="Gross Payroll" value={`₹${(stats.totalPayroll / 1000).toFixed(0)}K`} icon="fas fa-rupee-sign" color="success" />
        <StatCard title="Avg Attendance" value={`${stats.avgAttendance}%`} icon="fas fa-chart-line" color="warning" />
        <StatCard title="Pending Approvals" value={stats.pendingApprovals} icon="fas fa-clock" color="danger" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Salary & TDS Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salaryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey="salary" fill="#6366f1" name="Gross Salary" />
              <Bar dataKey="tds" fill="#f59e0b" name="TDS" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Department Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={departmentData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value" label>
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Employees</h3>
        <div className="space-y-3">
          {[
            { name: 'Priya Sharma', dept: 'Engineering', salary: 85000 },
            { name: 'Rahul Verma', dept: 'Marketing', salary: 65000 },
            { name: 'Neha Gupta', dept: 'Product', salary: 95000 },
          ].map((emp, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                  <i className="fas fa-user text-primary-600"></i>
                </div>
                <div>
                  <p className="font-medium">{emp.name}</p>
                  <p className="text-sm text-gray-500">{emp.dept}</p>
                </div>
              </div>
              <p className="font-semibold text-green-600">₹{emp.salary.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard