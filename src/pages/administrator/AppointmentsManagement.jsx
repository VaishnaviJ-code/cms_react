import { useState } from 'react'
import { Calendar, Clock, User } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import DataTable from '../../components/DataTable'

// Mock appointments data
const mockAppointments = [
  { id: 1, patientName: 'John Doe', doctorName: 'Dr. Sarah Williams', date: '2025-10-25', time: '10:00 AM', type: 'Consultation', status: 'Confirmed' },
  { id: 2, patientName: 'Emma Watson', doctorName: 'Dr. John Smith', date: '2025-10-25', time: '11:30 AM', type: 'Follow-up', status: 'Confirmed' },
  { id: 3, patientName: 'Mike Ross', doctorName: 'Dr. Sarah Williams', date: '2025-10-25', time: '02:00 PM', type: 'Emergency', status: 'Pending' },
  { id: 4, patientName: 'Rachel Green', doctorName: 'Dr. John Smith', date: '2025-10-26', time: '09:00 AM', type: 'Consultation', status: 'Confirmed' },
  { id: 5, patientName: 'Harvey Specter', doctorName: 'Dr. Sarah Williams', date: '2025-10-26', time: '03:30 PM', type: 'Surgery', status: 'Confirmed' },
]

export default function AppointmentsManagement() {
  const [collapsed, setCollapsed] = useState(false)
  const [appointments, setAppointments] = useState(mockAppointments)

  const totalAppointments = appointments.length
  const todayAppointments = appointments.filter(a => a.date === '2025-10-25').length
  const pendingAppointments = appointments.filter(a => a.status === 'Pending').length

  const columns = [
    { header: 'Patient Name', accessor: 'patientName' },
    { header: 'Doctor', accessor: 'doctorName' },
    { 
      header: 'Date', 
      accessor: 'date',
      render: (row) => new Date(row.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    },
    { header: 'Time', accessor: 'time' },
    { 
      header: 'Type', 
      accessor: 'type',
      render: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          row.type === 'Emergency' ? 'bg-red-100 text-red-700' :
          row.type === 'Surgery' ? 'bg-purple-100 text-purple-700' :
          row.type === 'Follow-up' ? 'bg-blue-100 text-blue-700' :
          'bg-gray-100 text-gray-700'
        }`}>
          {row.type}
        </span>
      )
    },
    { 
      header: 'Status', 
      accessor: 'status',
      render: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          row.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
          row.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
          'bg-red-100 text-red-700'
        }`}>
          {row.status}
        </span>
      )
    },
  ]

  const handleAdd = () => {
    alert('Book new appointment')
  }

  const handleEdit = (row) => {
    alert(`Edit appointment for ${row.patientName}`)
  }

  const handleDelete = (row) => {
    if (confirm(`Cancel appointment for ${row.patientName}?`)) {
      setAppointments(appointments.filter(a => a.id !== row.id))
    }
  }

  const handleView = (row) => {
    alert(`View appointment details for ${row.patientName}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <div className={`transition-all duration-300 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <TopNav collapsed={collapsed} role="administrator" />

        <div className="pt-16 p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Appointments Management</h1>
            <p className="text-gray-600">View and manage all hospital appointments</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="w-10 h-10 text-cyan-600" />
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Total Appointments</h3>
              <p className="text-2xl font-bold text-gray-900">{totalAppointments}</p>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Today's Appointments</h3>
              <p className="text-2xl font-bold text-green-600">{todayAppointments}</p>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-2">
                <User className="w-10 h-10 text-orange-600" />
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Pending Approval</h3>
              <p className="text-2xl font-bold text-orange-600">{pendingAppointments}</p>
            </div>
          </div>

          {/* Appointments Table */}
          <DataTable
            title="All Appointments"
            columns={columns}
            data={appointments}
            onView={handleView}
            searchPlaceholder="Search by patient or doctor name..."
        />
        </div>
      </div>
    </div>
  )
}
