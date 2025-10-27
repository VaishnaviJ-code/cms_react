import { useState, useEffect } from 'react'
import { Calendar, Eye, CheckCircle, XCircle, CalendarPlus, Loader2, Edit } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import { useNavigate, useLocation } from 'react-router-dom'  // Added useLocation for refresh detection
import axios from 'axios'

export default function AppointmentsList() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()  // Added to detect query params
  const [filterDate, setFilterDate] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  // Fetch appointments from backend
  useEffect(() => {
    fetchAppointments()
  }, [])

  // NEW: Listen for navigation changes (e.g., ?refresh=true) and refetch
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    if (params.get('refresh') === 'true') {
      fetchAppointments()  // Refetch data
      // Clean URL by navigating without the param (replace history to avoid back-button issues)
      navigate('/receptionist/appointments', { replace: true })
    }
  }, [location.search])  // Trigger on search param changes

const fetchAppointments = async () => {
  try {
    setLoading(true)
    // FIXED: Request ALL with large size, all statuses, newest first. Handles DRF pagination.
    const params = new URLSearchParams({
      page_size: '1000',  // Get all (adjust if DB >1000)
      status: 'all',      // Include all statuses (phone_booked, confirmed, etc.)
      ordering: '-created_at'  // Newest first (or -id if no created_at)
    })
    const response = await axios.get(
      `http://127.0.0.1:8000/api/receptionist/appointments/?${params}`
    )
    
    console.log('API Response (with params):', response.data)  // DEBUG: Verify count matches admin

    // Extract results (paginated or array)
    let appointmentsData = response.data.results || response.data.data || response.data || []
    
    // If multi-page (next exists), fetch all pages recursively
    if (response.data.next) {
      let allData = [...appointmentsData]
      let nextUrl = response.data.next
      while (nextUrl) {
        const nextResponse = await axios.get(nextUrl)
        allData = [...allData, ...(nextResponse.data.results || [])]
        nextUrl = nextResponse.data.next
      }
      appointmentsData = allData
    }
    
    // Sort newest first
    appointmentsData.sort((a, b) => {
      const dateA = new Date(a.created_at || a.id)
      const dateB = new Date(b.created_at || b.id)
      return dateB - dateA
    })
    
    setAppointments(appointmentsData)
    setLoading(false)
  } catch (error) {
    console.error('❌ Error fetching (check backend filters):', error)
    console.log('Response data:', error.response?.data)
    setAppointments([])
    setLoading(false)
  }
}


  // ✅ Quick status update - Confirm appointment
  const handleConfirm = async (appointmentId, event) => {
    event.stopPropagation()
    
    try {
      // First, fetch the current appointment data
      const response = await axios.get(`http://127.0.0.1:8000/api/receptionist/appointments/${appointmentId}/`)
      const currentAppointment = response.data
      
      // Now update with all existing data + new status
      await axios.put(`http://127.0.0.1:8000/api/receptionist/appointments/${appointmentId}/`, {
        doctor: currentAppointment.doctor,
        appointment_date: currentAppointment.appointment_date_formatted.split('-').reverse().join('-'), // Convert DD-MM-YYYY to YYYY-MM-DD
        status: 'confirmed',
        reason: currentAppointment.reason
      })
      
      fetchAppointments()
      alert('✅ Appointment confirmed successfully!')
    } catch (error) {
      console.error('Error confirming appointment:', error)
      console.log('Error details:', error.response?.data)
      alert('❌ Failed to confirm appointment. Please try again.')
    }
  }

  // ✅ Quick status update - Cancel appointment
  const handleCancel = async (appointmentId, event) => {
    event.stopPropagation()
    
    if (!window.confirm('⚠️ Are you sure you want to cancel this appointment?')) {
      return
    }
    
    try {
      // First, fetch the current appointment data
      const response = await axios.get(`http://127.0.0.1:8000/api/receptionist/appointments/${appointmentId}/`)
      const currentAppointment = response.data
      
      // Now update with all existing data + new status
      await axios.put(`http://127.0.0.1:8000/api/receptionist/appointments/${appointmentId}/`, {
        doctor: currentAppointment.doctor,
        appointment_date: currentAppointment.appointment_date_formatted.split('-').reverse().join('-'), // Convert DD-MM-YYYY to YYYY-MM-DD
        status: 'cancelled',
        reason: currentAppointment.reason
      })
      
      fetchAppointments()
      alert('✅ Appointment cancelled successfully!')
    } catch (error) {
      console.error('Error cancelling appointment:', error)
      console.log('Error details:', error.response?.data)
      alert('❌ Failed to cancel appointment. Please try again.')
    }
  }

  // Helper function to convert YYYY-MM-DD to DD-MM-YYYY
  const formatDateForFilter = (dateStr) => {
    if (!dateStr) return ''
    const [year, month, day] = dateStr.split('-')
    return `${day}-${month}-${year}`
  }

  const filteredAppointments = appointments.filter(apt => {
    const matchesDate = !filterDate || apt.appointment_date_formatted === formatDateForFilter(filterDate)
    const matchesStatus = filterStatus === 'all' || apt.status.toLowerCase() === filterStatus.toLowerCase()
    return matchesDate && matchesStatus
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="receptionist" />
      <TopNav collapsed={collapsed} role="receptionist" />
      
      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Appointments</h1>
                <p className="text-gray-600">
                  {loading ? 'Loading...' : `${filteredAppointments.length} appointments found`}
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate('/receptionist/book-appointment')}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              <CalendarPlus className="w-5 h-5" />
              New Appointment
            </button>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="phone_booked">Phone Booked</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="no_show">No Show</option>
              </select>
            </div>
          </div>

          {/* Appointments Table */}
          <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-green-600 animate-spin" />
                <span className="ml-3 text-gray-600">Loading appointments...</span>
              </div>
            ) : filteredAppointments.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Calendar className="w-16 h-16 mx-auto mb-3 text-gray-400" />
                <p className="text-lg font-medium mb-2">No Appointments Found</p>
                <p className="text-sm">Try adjusting your filters or book a new appointment</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Token</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Doctor</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date & Time</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredAppointments.map((apt) => (
                      <tr key={apt.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="font-bold text-lg text-blue-600">#{apt.token_number}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <p className="font-medium text-gray-900">{apt.patient_name}</p>
                            <p className="text-xs text-gray-500">P{apt.patient}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-gray-900">{apt.doctor_name}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <p className="text-gray-900">{apt.appointment_date_formatted}</p>
                            <p className="text-xs text-gray-500">{apt.appointment_time_slot || 'N/A'}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-600">{apt.reason || 'N/A'}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            apt.status === 'confirmed' || apt.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' :
                            apt.status === 'pending' || apt.status === 'phone_booked' ? 'bg-yellow-100 text-yellow-700' :
                            apt.status === 'completed' ? 'bg-green-100 text-green-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {apt.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {/* View Button */}
                            <button 
                              className="p-1.5 hover:bg-blue-50 rounded-lg transition-colors" 
                              title="View Details"
                              onClick={() => navigate(`/receptionist/appointments/${apt.id}`)}
                            >
                              <Eye className="w-4 h-4 text-blue-600" />
                            </button>
                            
                            {/* Edit Button - Only for non-completed appointments */}
                            {apt.status !== 'completed' && apt.status !== 'Cancelled' && (
                              <button 
                                className="p-1.5 hover:bg-purple-50 rounded-lg transition-colors" 
                                title="Edit Appointment"
                                onClick={() => navigate(`/receptionist/appointments/edit/${apt.id}`)}
                              >
                                <Edit className="w-4 h-4 text-purple-600" />
                              </button>
                            )}
                            
                            {/* ✅ Confirm/Cancel Buttons - Only for pending/scheduled */}
                            {(apt.status === 'pending' || apt.status === 'phone_booked' || apt.status === 'Scheduled') && (
                              <>
                                <button 
                                  className="p-1.5 hover:bg-green-50 rounded-lg transition-colors" 
                                  title="Confirm Appointment"
                                  onClick={(e) => handleConfirm(apt.id, e)}
                                >
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                </button>
                                <button 
                                  className="p-1.5 hover:bg-red-50 rounded-lg transition-colors" 
                                  title="Cancel Appointment"
                                  onClick={(e) => handleCancel(apt.id, e)}
                                >
                                  <XCircle className="w-4 h-4 text-red-600" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
