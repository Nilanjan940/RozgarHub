import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { setCredentials } from '../store/slices/authSlice'

const LoginPage = () => {
  const [isAdmin, setIsAdmin] = useState(true)
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // Demo users data
  const demoUsers = {
    admin: { email: 'admin@rozgar.com', password: 'admin123', name: 'Admin User', role: 'admin' },
    employee: { email: 'priya@rozgar.com', password: 'emp123', name: 'Priya Sharma', role: 'employee', empId: 'EMP001' }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate API call delay
    setTimeout(() => {
      const userType = isAdmin ? 'admin' : 'employee'
      const demoUser = demoUsers[userType]
      
      if (formData.email === demoUser.email && formData.password === demoUser.password) {
        const userData = {
          id: 1,
          name: demoUser.name,
          email: formData.email,
          role: demoUser.role,
          empId: demoUser.empId || null
        }
        dispatch(setCredentials({ user: userData, token: 'demo-token-123' }))
        toast.success(`Welcome ${demoUser.name}!`)
        navigate(demoUser.role === 'admin' ? '/admin/dashboard' : '/employee/dashboard')
      } else {
        toast.error(`Invalid credentials!\n\nAdmin: admin@rozgar.com / admin123\nEmployee: priya@rozgar.com / emp123`)
      }
      setLoading(false)
    }, 500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 via-primary-500 to-purple-600 p-4">
      <div className="max-w-md w-full animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-2xl backdrop-blur-lg mb-4">
            <i className="fas fa-chart-line text-4xl text-white"></i>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">RozgarHub</h1>
          <p className="text-white/80">Enterprise HRMS & Payroll</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
          <div className="flex gap-2 mb-6 p-1 bg-gray-100 dark:bg-gray-700 rounded-xl">
            <button
              onClick={() => setIsAdmin(true)}
              className={`flex-1 py-2.5 rounded-lg font-semibold transition-all duration-200 ${
                isAdmin ? 'bg-primary-500 text-white shadow-md' : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              <i className="fas fa-user-shield mr-2"></i> Admin
            </button>
            <button
              onClick={() => setIsAdmin(false)}
              className={`flex-1 py-2.5 rounded-lg font-semibold transition-all duration-200 ${
                !isAdmin ? 'bg-primary-500 text-white shadow-md' : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              <i className="fas fa-user-check mr-2"></i> Employee
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input-field"
                placeholder={isAdmin ? "admin@rozgar.com" : "priya@rozgar.com"}
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="input-field"
                placeholder="••••••••"
                required
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
              {loading ? <><i className="fas fa-spinner fa-spin"></i> Logging in...</> : <><i className="fas fa-sign-in-alt"></i> Login</>}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-center text-gray-500 dark:text-gray-400">
              <strong>Demo Credentials:</strong><br />
              Admin: admin@rozgar.com / admin123<br />
              Employee: priya@rozgar.com / emp123
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage