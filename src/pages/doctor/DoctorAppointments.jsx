import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Calendar,
  Search,
  Filter,
  Clock,
  User,
  Stethoscope,
  CheckCircle,
  AlertCircle,
  XCircle,
  Phone,
  MapPin
} from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'

// Mock data for appointments
const mockAppointments = [
  {
    appointment_id: 'APT20251025001',
    patient_name: 'John Doe',
    patient_age: 45,
    patient_gender: 'Male',
    patient_phone: '9876543210',
    patient_registration_number: 'REG001',
    token_number: 'T001',
    appointment_time: '10:30 AM',
    appointment_date: '2025-10-25',
    chief_complaint: 'Fever and headache',
    appointment_type: 'Regular',
    status: 'Pending',
  },
  {
    appointment_id: 'APT20251025002',
    patient_name: 'Jane Smith',
    patient_age: 32,
    patient_gender: 'Female',
    patient_phone: '9876543211',
    patient_registration_number: 'REG002',
    token_number: 'T002',
    appointment_time: '11:00 AM',
    appointment_date: '2025-10-25',
    chief_complaint: 'Persistent cough',
    appointment_type: 'Follow-up',
    status: 'Pending',
  },
  {
    appointment_id: 'APT20251025003',
    patient_name: 'Robert Johnson',
    patient_age: 58,
    patient_gender: 'Male',
    patient_phone: '9876543212',
    patient_registration_number: 'REG003',
    token_number: 'T003',
    appointment_time: '11:30 AM',
    appointment_date: '2025-10-25',
    chief_complaint: 'Back pain',
    appointment_type: 'Regular',
    status: 'In Progress',
  },
  {
    appointment_id: 'APT20251025004',
    patient_name: 'Emily Davis',
    patient_age: 28,
    patient_gender: 'Female',
    patient_phone: '9876543213',
    patient_registration_number: 'REG004',
    token_number: 'T004',
    appointment_time: '12:00 PM',
    appointment_date: '2025-10-25',
    chief_complaint: 'Stomach pain',
    appointment_type: 'Emergency',
    status: 'Completed',
  },
  {
    appointment_id: 'APT20251025005',
    patient_name: 'Michael Brown',
    patient_age: 65,
    patient_gender: 'Male',
    patient_phone: '9876543214',
    patient_registration_number: 'REG005',
    token_number: 'T005',
    appointment_time: '12:30 PM',
    appointment_date: '2025-10-25',
    chief_complaint: 'Diabetes follow-up',
    appointment_type: 'Follow-up',
    status: 'Pending',
  },
]

export default function DoctorAppointments() {
  const [collapsed, setCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const navigate = useNavigate()

  // Filter appointments based on search and status
  const filteredAppointments = mockAppointments.filter((appointment) => {
    const matchesSearch =
      appointment.patient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appointment.token_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appointment.patient_registration_number.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === 'All' || appointment.status === statusFilter

    return matchesSearch && matchesStatus
  })

  // Status badge styling
  const getStatusBadge = (status) => {
    const styles = {
      Pending: 'bg-orange-100 text-orange-700 border-orange-200',
      'In Progress': 'bg-blue-100 text-blue-700 border-blue-200',
      Completed: 'bg-green-100 text-green-700 border-green-200',
      Cancelled: 'bg-red-100 text-red-700 border-red-200',
    }

    const icons = {
      Pending: Clock,
      'In Progress': Stethoscope,
      Completed: CheckCircle,
      Cancelled: XCircle,
    }

    const Icon = icons[status] || AlertCircle

    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
        <Icon className="w-3 h-3" />
        {status}
      </span>
    )
  }

  // Appointment type badge
  const getTypeBadge = (type) => {
    const styles = {
      Regular: 'bg-gray-100 text-gray-700',
      'Follow-up': 'bg-purple-100 text-purple-700',
      Emergency: 'bg-red-100 text-red-700',
    }

    return <span className={`px-2 py-1 rounded text-xs font-medium ${styles[type]}`}>{type}</span>
  }

  // Handle start consultation
  const handleStartConsultation = (appointment) => {
    navigate('/doctor/consultation/new', {
      state: { appointment },
    })
  }

  // Stats
  const stats = {
    total: mockAppointments.length,
    pending: mockAppointments.filter((a) => a.status === 'Pending').length,
    inProgress: mockAppointments.filter((a) => a.status === 'In Progress').length,
    completed: mockAppointments.filter((a) => a.status === 'Completed').length,
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="doctor" />
      <TopNav collapsed={collapsed} role="doctor" />

      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Calendar className="w-7 h-7 text-cyan-600" />
              Today's Appointments
            </h1>
            <p className="text-gray-600">Manage and view all scheduled appointments</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-orange-600">{stats.pending}</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">In Progress</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Stethoscope className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Filters & Search */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by patient name, token, or registration number..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                  />
                </div>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-600" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                >
                  <option value="All">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>

          {/* Appointments List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {filteredAppointments.length > 0 ? (
              <div className="divide-y divide-gray-200">
                {filteredAppointments.map((appointment) => (
                  <div
                    key={appointment.appointment_id}
                    className="p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        {/* Token Number */}
                        <div className="w-16 h-16 bg-cyan-50 rounded-lg flex items-center justify-center border-2 border-cyan-200 flex-shrink-0">
                          <span className="text-cyan-700 font-bold">{appointment.token_number}</span>
                        </div>

                        {/* Patient Info */}
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">{appointment.patient_name}</h3>
                            {getTypeBadge(appointment.appointment_type)}
                            {getStatusBadge(appointment.status)}
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4" />
                              <span>
                                {appointment.patient_age}y, {appointment.patient_gender}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4" />
                              <span>{appointment.appointment_time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4" />
                              <span>{appointment.patient_phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              <span>{appointment.patient_registration_number}</span>
                            </div>
                          </div>

                          <div className="mt-2">
                            <p className="text-sm text-gray-700">
                              <span className="font-medium">Chief Complaint:</span> {appointment.chief_complaint}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 ml-4">
                        {appointment.status === 'Pending' && (
                          <button
                            onClick={() => handleStartConsultation(appointment)}
                            className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all flex items-center gap-2 shadow-md"
                          >
                            <Stethoscope className="w-4 h-4" />
                            Start
                          </button>
                        )}

                        {appointment.status === 'In Progress' && (
                          <button
                            onClick={() => handleStartConsultation(appointment)}
                            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center gap-2 shadow-md"
                          >
                            <Stethoscope className="w-4 h-4" />
                            Continue
                          </button>
                        )}

                        {appointment.status === 'Completed' && (
                          <button
                            onClick={() => navigate(`/doctor/consultations/${appointment.appointment_id}`)}
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
                          >
                            View
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No appointments found</p>
                <p className="text-gray-400 text-sm">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
