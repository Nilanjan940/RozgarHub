import React, { useState, useEffect } from 'react'
import api from '../../services/api'

const AuditLog = () => {
  const [audits, setAudits] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => { fetchAudits() }, [])

  const fetchAudits = async () => {
    try {
      const res = await api.get('/audit')
      setAudits(res.data)
    } catch (error) { console.error('Error fetching audits') }
  }

  const filteredData = filter === 'all' ? audits : audits.filter(a => a.userRole?.toLowerCase() === filter)

  return (
    <div className="card p-6">
      <div className="flex justify-between items-center mb-6"><h2 className="text-2xl font-bold">Audit Trail</h2><div className="flex gap-2"><button onClick={() => setFilter('all')} className={`px-4 py-2 rounded ${filter === 'all' ? 'bg-primary-500 text-white' : 'bg-gray-200'}`}>All</button><button onClick={() => setFilter('admin')} className={`px-4 py-2 rounded ${filter === 'admin' ? 'bg-primary-500 text-white' : 'bg-gray-200'}`}>Admin</button><button onClick={() => setFilter('employee')} className={`px-4 py-2 rounded ${filter === 'employee' ? 'bg-primary-500 text-white' : 'bg-gray-200'}`}>Employee</button></div></div>
      <div className="overflow-x-auto"><table className="w-full"><thead className="bg-gray-100 dark:bg-gray-700"><tr><th className="p-3">Timestamp</th><th>Action</th><th>User</th><th>Role</th><th>Details</th></tr></thead><tbody>{filteredData.slice(0, 30).map((log) => (<tr key={log.auditId} className="border-b"><td className="p-3 text-sm">{new Date(log.timestamp).toLocaleString()}</td><td className="p-3"><span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">{log.action}</span></td><td className="p-3">{log.empId || 'System'}</td><td className="p-3"><span className={`px-2 py-1 rounded-full text-xs ${log.userRole === 'Admin' ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'}`}>{log.userRole || 'System'}</span></td><td className="p-3 text-sm">{log.details}</td></tr>))}</tbody></table></div>
    </div>
  )
}

export default AuditLog