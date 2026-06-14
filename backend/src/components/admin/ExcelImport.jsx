import React, { useState } from 'react'
import * as XLSX from 'xlsx'
import toast from 'react-hot-toast'
import api from '../../services/api'

const ExcelImport = () => {
  const [uploading, setUploading] = useState(false)
  const [previewData, setPreviewData] = useState([])

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = async (evt) => {
      const data = new Uint8Array(evt.target.result)
      const workbook = XLSX.read(data, { type: 'array' })
      const sheet = workbook.Sheets[workbook.SheetNames[0]]
      const jsonData = XLSX.utils.sheet_to_json(sheet)
      setPreviewData(jsonData.slice(0, 5))
      
      const formData = new FormData()
      formData.append('file', file)
      
      setUploading(true)
      try {
        const response = await api.post('/excel/import-employees', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
        toast.success(response.data.message)
      } catch (error) {
        toast.error('Import failed: ' + error.message)
      } finally {
        setUploading(false)
      }
    }
    reader.readAsArrayBuffer(file)
  }

  const downloadTemplate = async () => {
    try {
      const response = await api.get('/excel/download-template', { responseType: 'blob' })
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', 'employee_template.xlsx')
      document.body.appendChild(link)
      link.click()
      link.remove()
      toast.success('Template downloaded')
    } catch (error) {
      toast.error('Download failed')
    }
  }

  return (
    <div className="card p-6">
      <h3 className="text-xl font-bold mb-4">Excel Import/Export</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <i className="fas fa-file-excel text-4xl text-green-500 mb-3"></i>
          <p className="mb-2">Import Employees from Excel</p>
          <input
            type="file"
            accept=".xlsx, .xls"
            onChange={handleFileUpload}
            className="hidden"
            id="excelUpload"
          />
          <label htmlFor="excelUpload" className="btn-primary inline-block cursor-pointer">
            {uploading ? <i className="fas fa-spinner fa-spin mr-2"></i> : <i className="fas fa-upload mr-2"></i>}
            Upload Excel
          </label>
        </div>
        
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <i className="fas fa-download text-4xl text-blue-500 mb-3"></i>
          <p className="mb-2">Download Template</p>
          <button onClick={downloadTemplate} className="btn-primary">
            <i className="fas fa-file-excel mr-2"></i> Download Template
          </button>
        </div>
      </div>
      
      {previewData.length > 0 && (
        <div>
          <h4 className="font-semibold mb-2">Preview (First 5 rows)</h4>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100 dark:bg-gray-700">
                <tr>
                  {Object.keys(previewData[0] || {}).map(key => (
                    <th key={key} className="p-2 text-left">{key}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {previewData.map((row, idx) => (
                  <tr key={idx} className="border-b">
                    {Object.values(row).map((val, i) => (
                      <td key={i} className="p-2">{String(val)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default ExcelImport