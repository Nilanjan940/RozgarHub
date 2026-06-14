import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useSelector } from 'react-redux'
import LoginPage from './pages/LoginPage'
import AdminPortal from './pages/AdminPortal'
import EmployeePortal from './pages/EmployeePortal'

function App() {
  const { isAuthenticated, user } = useSelector((state) => state.auth)

  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin/*" element={isAuthenticated && user?.role === 'admin' ? <AdminPortal /> : <Navigate to="/login" />} />
        <Route path="/employee/*" element={isAuthenticated && user?.role === 'employee' ? <EmployeePortal /> : <Navigate to="/login" />} />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  )
}

export default App