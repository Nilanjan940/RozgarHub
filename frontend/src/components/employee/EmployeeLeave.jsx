import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'
import api from '../../services/api'

const EmployeeLeave = () => {
  const { user } = useSelector((state) => state.auth)
  const [formData, setFormData] = useState({ leaveType: 'Casual Leave', fromDate: '', toDate: '', reason: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/leaves', { ...formData, empId: user.empId })
      toast.success('Leave request submitted')
      setFormData({ leaveType: 'Casual Leave', fromDate: '', toDate: '', reason: '' })
    } catch (error) { toast.error('Submission failed') }
  }

  return (
    <div className="animate-fade-in"><div className="card p-6 max-w-2xl mx-auto"><h2 className="text-2xl font-bold mb-6">Apply for Leave</h2><form onSubmit={handleSubmit} className="space-y-4"><div><label className="block text-sm font-medium mb-2">Leave Type</label><select value={formData.leaveType} onChange={(e) => setFormData({ ...formData, leaveType: e.target.value })} className="input-field"><option>Casual Leave</option><option>Sick Leave</option><option>Annual Leave</option></select></div><div><label className="block text-sm font-medium mb-2">Start Date</label><input type="date" value={formData.fromDate} onChange={(e) => setFormData({ ...formData, fromDate: e.target.value })} className="input-field" required /></div><div><label className="block text-sm font-medium mb-2">End Date</label><input type="date" value={formData.toDate} onChange={(e) => setFormData({ ...formData, toDate: e.target.value })} className="input-field" required /></div><div><label className="block text-sm font-medium mb-2">Reason</label><textarea rows="4" value={formData.reason} onChange={(e) => setFormData({ ...formData, reason: e.target.value })} className="input-field" placeholder="Please provide reason for leave..." required /></div><button type="submit" className="btn-primary w-full">Submit Request</button></form><div className="mt-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-xl"><h4 className="font-semibold mb-2">Leave Balance</h4><div className="grid grid-cols-2 gap-4 text-sm"><div>Annual Leave: <strong>12 days</strong></div><div>Sick Leave: <strong>5 days</strong></div><div>Casual Leave: <strong>3 days</strong></div><div>Comp Off: <strong>2 days</strong></div></div></div></div></div>
  )
}

export default EmployeeLeave