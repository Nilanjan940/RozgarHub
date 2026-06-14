import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { logout } from '../../store/slices/authSlice'
import toast from 'react-hot-toast'

const AdminMenuItems = [
  { path: '/admin/dashboard', icon: 'fas fa-tachometer-alt', label: 'Dashboard' },
  { path: '/admin/employees', icon: 'fas fa-users', label: 'Employees' },
  { path: '/admin/attendance', icon: 'fas fa-calendar-check', label: 'Attendance' },
  { path: '/admin/leave', icon: 'fas fa-umbrella-beach', label: 'Leave Management' },
  { path: '/admin/expense', icon: 'fas fa-receipt', label: 'Expense Claims' },
  { path: '/admin/payroll', icon: 'fas fa-file-invoice-dollar', label: 'Payroll' },
  { path: '/admin/excel-import', icon: 'fas fa-file-excel', label: 'Excel Import' },
  { path: '/admin/audit', icon: 'fas fa-history', label: 'Audit Logs' },
]

const EmployeeMenuItems = [
  { path: '/employee/dashboard', icon: 'fas fa-user-circle', label: 'My Dashboard' },
  { path: '/employee/attendance', icon: 'fas fa-fingerprint', label: 'Mark Attendance' },
  { path: '/employee/leave', icon: 'fas fa-calendar-alt', label: 'Apply Leave' },
  { path: '/employee/expense', icon: 'fas fa-coins', label: 'Claim Expense' },
  { path: '/employee/payslip', icon: 'fas fa-receipt', label: 'My Payslip' },
]

const Sidebar = ({ userRole, isOpen, toggleSidebar }) => {
  const [collapsed, setCollapsed] = useState(false)
  const dispatch = useDispatch()
  const menuItems = userRole === 'admin' ? AdminMenuItems : EmployeeMenuItems

  const handleLogout = () => { dispatch(logout()); toast.success('Logged out successfully') }

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={toggleSidebar} />}
      <aside className={`fixed left-0 top-0 h-full bg-gradient-to-b from-gray-900 to-gray-800 text-white transition-all duration-300 z-30 ${collapsed ? 'w-20' : 'w-64'} ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between'} p-5 border-b border-gray-700`}>
          {!collapsed && <div className="flex items-center gap-2"><i className="fas fa-chart-line text-2xl text-primary-400"></i><span className="font-bold text-xl">RozgarHub</span></div>}
          {collapsed && <i className="fas fa-chart-line text-2xl text-primary-400"></i>}
          <button onClick={() => setCollapsed(!collapsed)} className="text-gray-400 hover:text-white"><i className={`fas fa-chevron-${collapsed ? 'right' : 'left'}`}></i></button>
        </div>
        <nav className="flex-1 p-4">
          {menuItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''} ${collapsed ? 'justify-center' : ''}`} title={collapsed ? item.label : ''}>
              <i className={`${item.icon} text-xl`}></i>
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-700">
          <button onClick={handleLogout} className={`sidebar-link w-full text-red-400 hover:text-red-300 ${collapsed ? 'justify-center' : ''}`} title={collapsed ? 'Logout' : ''}>
            <i className="fas fa-sign-out-alt text-xl"></i>
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar