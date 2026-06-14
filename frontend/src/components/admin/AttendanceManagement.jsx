import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import api from '../../services/api'

const AttendanceManagement = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10))
  const [attendanceData, setAttendanceData] = useState([])
  const [employees, setEmployees] = useState([])

  useEffect(() => { fetchEmployees(); fetchAttendance() }, [selectedDate])

  const fetchEmployees = async () => {
    const res = await api.get('/employees')
    setEmployees(res.data)
  }

  const fetchAttendance = async () => {
    try {
      const res = await api.get(`/attendance/date/${selectedDate}`)
      setAttendanceData(res.data)
    } catch (error) { console.error('Error fetching attendance') }
  }

  const markAttendance = async (empId, status) => {
    try {
      await api.post('/attendance/mark', { empId, date: selectedDate, status })
      toast.success(`Marked ${status} for employee`)
      fetchAttendance()
    } catch (error) { toast.error('Failed to mark attendance') }
  }

  const getStatus = (empId) => {
    const record = attendanceData.find(a => a.empId === empId)
    return record ? record.status : 'Not Marked'
  }

  return (
    <div className="card p-6">
      <h2 className="text-2xl font-bold mb-6">Attendance Management</h2>
      <div className="flex gap-4 mb-6"><input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="input-field w-auto" /></div>
      <div className="overflow-x-auto"><table className="w-full"><thead className="bg-gray-100 dark:bg-gray-700"><tr><th className="p-3">Employee</th><th>Status</th><th>Action</th></tr></thead><tbody>{employees.map((emp) => (<tr key={emp.empId} className="border-b"><td className="p-3">{emp.firstName} {emp.lastName}</td><td className="p-3"><span className={`px-2 py-1 rounded-full text-xs ${getStatus(emp.empId) === 'Present' ? 'bg-green-100 text-green-700' : getStatus(emp.empId) === 'Absent' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>{getStatus(emp.empId)}</span></td><td className="p-3"><button onClick={() => markAttendance(emp.empId, 'Present')} className="btn-sm bg-green-500 text-white px-3 py-1 rounded mr-2">Present</button><button onClick={() => markAttendance(emp.empId, 'Absent')} className="btn-sm bg-red-500 text-white px-3 py-1 rounded">Absent</button></td></tr>))}</tbody></table></div>
    </div>
  )
}

export default AttendanceManagement