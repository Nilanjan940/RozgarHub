import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import api from '../../services/api'

const LeaveManagement = () => {
  const [leaveRequests, setLeaveRequests] = useState([])

  useEffect(() => { fetchLeaves() }, [])

  const fetchLeaves = async () => {
    try {
      const res = await api.get('/leaves')
      setLeaveRequests(res.data)
    } catch (error) { console.error('Error fetching leaves') }
  }

  const handleAction = async (id, action) => {
    try {
      await api.put(`/leaves/${id}/status`, { status: action === 'approve' ? 'Approved' : 'Rejected' })
      toast.success(`Leave ${action === 'approve' ? 'approved' : 'rejected'}`)
      fetchLeaves()
    } catch (error) { toast.error('Action failed') }
  }

  return (
    <div className="card p-6"><h2 className="text-2xl font-bold mb-6">Leave Requests</h2><div className="overflow-x-auto"><table className="w-full"><thead className="bg-gray-100 dark:bg-gray-700"><tr><th className="p-3">Employee</th><th>Duration</th><th>Reason</th><th>Status</th><th>Action</th></tr></thead><tbody>{leaveRequests.map((request) => (<tr key={request.leaveId} className="border-b"><td className="p-3">{request.empId}</td><td className="p-3">{request.fromDate} to {request.toDate}</td><td className="p-3">{request.reason}</td><td className="p-3"><span className={`px-2 py-1 rounded-full text-xs ${request.leaveStatus === 'Approved' ? 'bg-green-100 text-green-700' : request.leaveStatus === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{request.leaveStatus}</span></td><td className="p-3">{request.leaveStatus === 'Pending' && (<div className="flex gap-2"><button onClick={() => handleAction(request.leaveId, 'approve')} className="px-3 py-1 bg-green-500 text-white rounded">Approve</button><button onClick={() => handleAction(request.leaveId, 'reject')} className="px-3 py-1 bg-red-500 text-white rounded">Reject</button></div>)}</td></tr>))}</tbody></table></div></div>
  )
}

export default LeaveManagement