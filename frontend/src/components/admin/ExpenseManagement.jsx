import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import api from '../../services/api'

const ExpenseManagement = () => {
  const [expenses, setExpenses] = useState([])

  useEffect(() => { fetchExpenses() }, [])

  const fetchExpenses = async () => {
    try {
      const res = await api.get('/expenses')
      setExpenses(res.data)
    } catch (error) { console.error('Error fetching expenses') }
  }

  const handleAction = async (id, action) => {
    try {
      await api.put(`/expenses/${id}/status`, { status: action === 'approve' ? 'Approved' : 'Rejected' })
      toast.success(`Expense ${action === 'approve' ? 'approved' : 'rejected'}`)
      fetchExpenses()
    } catch (error) { toast.error('Action failed') }
  }

  return (
    <div className="card p-6"><h2 className="text-2xl font-bold mb-6">Expense Claims</h2><div className="overflow-x-auto"><table className="w-full"><thead className="bg-gray-100 dark:bg-gray-700"><tr><th className="p-3">Employee</th><th>Amount</th><th>Category</th><th>Description</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>{expenses.map((expense) => (<tr key={expense.expenseId} className="border-b"><td className="p-3">{expense.empId}</td><td className="p-3">₹{expense.amount}</td><td className="p-3">{expense.category}</td><td className="p-3">{expense.description}</td><td className="p-3">{expense.expenseDate}</td><td className="p-3"><span className={`px-2 py-1 rounded-full text-xs ${expense.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{expense.status}</span></td><td className="p-3">{expense.status === 'Pending' && (<button onClick={() => handleAction(expense.expenseId, 'approve')} className="px-3 py-1 bg-green-500 text-white rounded">Approve</button>)}</td></tr>))}</tbody></table></div></div>
  )
}

export default ExpenseManagement