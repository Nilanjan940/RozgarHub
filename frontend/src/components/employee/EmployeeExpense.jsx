import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'
import api from '../../services/api'

const EmployeeExpense = () => {
  const { user } = useSelector((state) => state.auth)
  const [formData, setFormData] = useState({ amount: '', category: 'Travel', description: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/expenses', { ...formData, empId: user.empId, amount: parseFloat(formData.amount) })
      toast.success('Expense claim submitted')
      setFormData({ amount: '', category: 'Travel', description: '' })
    } catch (error) { toast.error('Submission failed') }
  }

  return (
    <div className="animate-fade-in"><div className="card p-6 max-w-2xl mx-auto"><h2 className="text-2xl font-bold mb-6">Expense Claim</h2><form onSubmit={handleSubmit} className="space-y-4"><div><label className="block text-sm font-medium mb-2">Amount (₹)</label><input type="number" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} className="input-field" placeholder="Enter amount" required /></div><div><label className="block text-sm font-medium mb-2">Category</label><select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="input-field"><option>Travel</option><option>Meals</option><option>Office Supplies</option><option>Client Meeting</option></select></div><div><label className="block text-sm font-medium mb-2">Description</label><textarea rows="4" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="input-field" placeholder="Describe the expense..." required /></div><button type="submit" className="btn-primary w-full">Submit Claim</button></form></div></div>
  )
}

export default EmployeeExpense