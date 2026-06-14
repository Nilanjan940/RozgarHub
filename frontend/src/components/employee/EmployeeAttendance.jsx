import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'
import api from '../../services/api'

const EmployeeAttendance = () => {
  const { user } = useSelector((state) => state.auth)
  const [todayStatus, setTodayStatus] = useState(null)
  const today = new Date().toISOString().slice(0, 10)

  useEffect(() => { checkTodayAttendance() }, [])

  const checkTodayAttendance = async () => {
    try {
      const res = await api.get(`/attendance/employee/${user.empId}`)
      const todayRecord = res.data.find(a => a.attendanceDate === today)
      if (todayRecord) setTodayStatus(todayRecord.status)
    } catch (error) { console.error('Error checking attendance') }
  }

  const markAttendance = async (status) => {
    try {
      await api.post('/attendance/mark', { empId: user.empId, date: today, status })
      setTodayStatus(status)
      toast.success(`Attendance marked as ${status}`)
    } catch (error) { toast.error('Failed to mark attendance') }
  }

  return (
    <div className="animate-fade-in"><div className="card p-8 text-center"><div className="max-w-md mx-auto"><div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-6"><i className="fas fa-fingerprint text-4xl text-white"></i></div><h2 className="text-2xl font-bold mb-2">Mark Today's Attendance</h2><p className="text-gray-500 mb-6">Date: {today}</p>{todayStatus ? (<div className={`p-4 rounded-xl ${todayStatus === 'Present' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}><i className={`fas ${todayStatus === 'Present' ? 'fa-check-circle' : 'fa-times-circle'} text-2xl mr-2`}></i>You have marked <strong>{todayStatus}</strong> for today</div>) : (<div className="flex gap-4 justify-center mb-6"><button onClick={() => markAttendance('Present')} className="btn-primary bg-green-500 hover:bg-green-600"><i className="fas fa-check-circle mr-2"></i> Present</button><button onClick={() => markAttendance('Absent')} className="btn-secondary bg-red-500 hover:bg-red-600 text-white"><i className="fas fa-times-circle mr-2"></i> Absent</button></div>)}<div className="mt-8 p-4 bg-gray-100 dark:bg-gray-700 rounded-xl"><h4 className="font-semibold mb-2">Overtime Summary</h4><p className="text-sm">Overtime Hours this month: <strong>12 hrs</strong></p><p className="text-sm">Extra Pay: <strong className="text-green-600">₹4,250</strong></p></div></div></div></div>
  )
}

export default EmployeeAttendance