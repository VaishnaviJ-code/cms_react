import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, User, Stethoscope, Clock, FileText, Phone, Mail, MapPin, Activity, Loader2 } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import axios from 'axios'

export default function ViewAppointmentDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const [appointment, setAppointment] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAppointmentDetails()
  }, [id])

  const fetchAppointmentDetails = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`http://127.0.0.1:8000/api/receptionist/appointments/${id}/`)
      console.log('📋 Appointment details:', response.data)
      setAppointment(response.data)
      setLoading(false)
    } catch (error) {
      console.error('❌ Error fetching appointment:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="receptionist" />
        <TopNav collapsed={collapsed} role="receptionist" />
        <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="flex items-center justify-center h-96">
            <Loader2 className="w-8 h-8 text-green-600 animate-spin" />
            <span className="ml-3 text-gray-600">Loading appointment details...</span>
          </div>
        </main>
      </div>
    )
  }

  if (!appointment) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="receptionist" />
        <TopNav collapsed={collapsed} role="receptionist" />
        <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="p-6 text-center">
            <h2 className="text-2xl font-bold text-gray-900">Appointment Not Found</h2>
            <button onClick={() => navigate('/receptionist/appointments')} className="mt-4 text-blue-600 hover:underline">
              Back to Appointments
            </button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="receptionist" />
      <TopNav collapsed={collapsed} role="receptionist" />
      
      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          {/* Header */}
          <div className="mb-6">
            <button
              onClick={() => navigate('/receptionist/appointments')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Appointments
            </button>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Appointment Details</h1>
                  <p className="text-gray-600">Appointment ID: {appointment.appointment_id}</p>
                </div>
              </div>

              {/* Status Badge */}
              <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                appointment.status === 'confirmed' || appointment.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' :
                appointment.status === 'pending' || appointment.status === 'phone_booked' ? 'bg-yellow-100 text-yellow-700' :
                appointment.status === 'completed' ? 'bg-green-100 text-green-700' :
                'bg-red-100 text-red-700'
              }`}>
                {appointment.status}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Main Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Appointment Info Card */}
              <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  Appointment Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Token Number</p>
                    <p className="font-bold text-2xl text-blue-600">#{appointment.token_number}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500">Appointment Date</p>
                    <p className="font-semibold text-gray-900">{appointment.appointment_date_formatted}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500">Time Slot</p>
                    <p className="font-semibold text-gray-900">{appointment.appointment_time_slot || 'N/A'}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500">Created At</p>
                    <p className="font-semibold text-gray-900">{appointment.created_at || 'N/A'}</p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-500 mb-2">Reason for Visit</p>
                  <p className="text-gray-900">{appointment.reason || 'Not specified'}</p>
                </div>
              </div>

              {/* Patient Info Card */}
              <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-green-600" />
                  Patient Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Patient Name</p>
                    <p className="font-semibold text-gray-900">{appointment.patient_name}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500">Patient ID</p>
                    <p className="font-semibold text-gray-900">P{appointment.patient}</p>
                  </div>
                </div>

                <button
                  onClick={() => navigate(`/receptionist/patients/${appointment.patient}`)}
                  className="mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  View Full Patient Details →
                </button>
              </div>

              {/* Doctor Info Card */}
              <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Stethoscope className="w-5 h-5 text-purple-600" />
                  Doctor Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Doctor Name</p>
                    <p className="font-semibold text-gray-900">{appointment.doctor_name}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500">Specialization</p>
                    <p className="font-semibold text-gray-900">{appointment.doctor_specialization}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Actions */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                
                <div className="space-y-3">
                  {appointment.status !== 'completed' && appointment.status !== 'Cancelled' && (
                    <button
                      onClick={() => navigate(`/receptionist/appointments/edit/${appointment.id}`)}
                      className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Edit Appointment
                    </button>
                  )}
                  
                  {appointment.status === 'completed' && (
                    <button
                      className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      View Bill
                    </button>
                  )}
                  
                  <button
                    onClick={() => navigate('/receptionist/appointments')}
                    className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Back to List
                  </button>
                </div>
              </div>

              {/* Status Info */}
              <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Information</h3>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Current Status</p>
                    <p className="font-semibold text-gray-900 capitalize">{appointment.status}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500">Is Revisit</p>
                    <p className="font-semibold text-gray-900">{appointment.is_revisit ? 'Yes' : 'No'}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500">Active</p>
                    <p className="font-semibold text-gray-900">{appointment.is_active ? 'Yes' : 'No'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
