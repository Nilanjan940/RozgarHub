import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import api from '../../services/api'

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', phone: '', department: '', jobTitle: '', basicSalary: '' })

  useEffect(() => { fetchEmployees() }, [])

  const fetchEmployees = async () => {
    try {
      const res = await api.get('/employees')
      setEmployees(res.data)
    } catch (error) { toast.error('Failed to fetch employees') }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingEmployee) {
        await api.put(`/employees/${editingEmployee.empId}`, formData)
        toast.success('Employee updated')
      } else {
        await api.post('/employees', formData)
        toast.success('Employee added')
      }
      fetchEmployees()
      setShowModal(false)
      setEditingEmployee(null)
      setFormData({ firstName: '', lastName: '', email: '', phone: '', department: '', jobTitle: '', basicSalary: '' })
    } catch (error) { toast.error('Operation failed') }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Delete this employee?')) {
      await api.delete(`/employees/${id}`)
      toast.success('Employee deleted')
      fetchEmployees()
    }
  }

  return (
    <div className="animate-fade-in">
      <div className="card p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Employee Management</h2>
          <button onClick={() => setShowModal(true)} className="btn-primary"><i className="fas fa-plus mr-2"></i> Add Employee</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 dark:bg-gray-700"><tr><th className="p-3">ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Department</th><th>Salary</th><th>Actions</th></tr></thead>
            <tbody>{employees.map((emp) => (<tr key={emp.empId} className="border-b"><td className="p-3">{emp.empId}</td><td className="p-3">{emp.firstName} {emp.lastName}</td><td className="p-3">{emp.email}</td><td className="p-3">{emp.phone}</td><td className="p-3">{emp.deptId}</td><td className="p-3">₹{emp.basicSalary?.toLocaleString()}</td><td className="p-3"><button onClick={() => { setEditingEmployee(emp); setFormData(emp); setShowModal(true) }} className="btn-sm bg-blue-500 text-white px-3 py-1 rounded mr-2">Edit</button><button onClick={() => handleDelete(emp.empId)} className="btn-sm bg-red-500 text-white px-3 py-1 rounded">Delete</button></td></tr>))}</tbody>
          </table>
        </div>
      </div>
      {showModal && (<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"><div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6"><h3 className="text-xl font-bold mb-4">{editingEmployee ? 'Edit Employee' : 'Add Employee'}</h3><form onSubmit={handleSubmit}><div className="space-y-4"><input type="text" placeholder="First Name" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} className="input-field" required /><input type="text" placeholder="Last Name" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} className="input-field" required /><input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="input-field" required /><input type="tel" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="input-field" required /><input type="text" placeholder="Department ID" value={formData.deptId} onChange={(e) => setFormData({ ...formData, deptId: e.target.value })} className="input-field" required /><input type="text" placeholder="Job Title" value={formData.jobTitle} onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })} className="input-field" required /><input type="number" placeholder="Basic Salary" value={formData.basicSalary} onChange={(e) => setFormData({ ...formData, basicSalary: e.target.value })} className="input-field" required /></div><div className="flex gap-3 mt-6"><button type="submit" className="btn-primary flex-1">Save</button><button type="button" onClick={() => { setShowModal(false); setEditingEmployee(null) }} className="btn-secondary flex-1">Cancel</button></div></form></div></div>)}
    </div>
  )
}

export default EmployeeManagement