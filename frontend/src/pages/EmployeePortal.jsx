import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Sidebar from '../components/common/Sidebar'
import ThemeToggle from '../components/common/ThemeToggle'
import EmployeeDashboard from '../components/employee/EmployeeDashboard'
import EmployeeAttendance from '../components/employee/EmployeeAttendance'
import EmployeeLeave from '../components/employee/EmployeeLeave'
import EmployeeExpense from '../components/employee/EmployeeExpense'
import EmployeePayslip from '../components/employee/EmployeePayslip'

const EmployeePortal = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user } = useSelector((state) => state.auth)

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar userRole="employee" isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-64">
        <header className="bg-white dark:bg-gray-800 shadow-sm z-10">
          <div className="flex items-center justify-between px-6 py-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden text-gray-600 dark:text-gray-300"><i className="fas fa-bars text-xl"></i></button>
            <div className="flex-1"></div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <div className="flex items-center gap-3">
                <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Profile" className="w-10 h-10 rounded-full object-cover" />
                <div className="hidden md:block"><p className="font-medium">{user?.name}</p><p className="text-xs text-gray-500">Employee</p></div>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">
          <Routes>
            <Route path="dashboard" element={<EmployeeDashboard />} />
            <Route path="attendance" element={<EmployeeAttendance />} />
            <Route path="leave" element={<EmployeeLeave />} />
            <Route path="expense" element={<EmployeeExpense />} />
            <Route path="payslip" element={<EmployeePayslip />} />
            <Route path="*" element={<EmployeeDashboard />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default EmployeePortal