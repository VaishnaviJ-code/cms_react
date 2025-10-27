import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Calendar, Save, X, Stethoscope, AlertCircle, ArrowLeft, Loader2 } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import axios from 'axios'

export default function EditAppointment() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [doctors, setDoctors] = useState([])
  const [error, setError] = useState('')  // ✅ ADD THIS
  const [success, setSuccess] = useState(false)  // ✅ ADD THIS
  
  const [formData, setFormData] = useState({
    doctor: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
    status: ''
  })
  
  const [errors, setErrors] = useState({})

  useEffect(() => {
    fetchAppointmentData()
    fetchDoctors()
  }, [id])

  const fetchAppointmentData = async () => {
  try {
    setLoading(true)
    const response = await axios.get(`http://127.0.0.1:8000/api/receptionist/appointments/${id}/`)
    const apt = response.data
    
    console.log('📋 Appointment data:', apt)  // Debug log
    
    // Convert date from DD-MM-YYYY to YYYY-MM-DD for input
    const convertDateForInput = (dateStr) => {
      if (!dateStr) return ''
      const [day, month, year] = dateStr.split('-')
      return `${year}-${month}-${day}`
    }
    
    setFormData({
      doctor: apt.doctor.toString() || '',  // Convert to string for select
      appointmentDate: convertDateForInput(apt.appointment_date_formatted) || '',
      appointmentTime: apt.appointment_time_slot || '',
      reason: apt.reason || '',
      status: apt.status || ''
    })
    
    console.log('✅ Form data set:', {
      doctor: apt.doctor,
      appointmentDate: convertDateForInput(apt.appointment_date_formatted),
      appointmentTime: apt.appointment_time_slot,
      status: apt.status
    })
    
    setLoading(false)
  } catch (error) {
    console.error('❌ Error fetching appointment:', error)
    setLoading(false)
  }
}

  const fetchDoctors = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/receptionist/doctors/')
      const doctorsData = Array.isArray(response.data) 
        ? response.data 
        : (response.data.results || response.data.data || [])
      setDoctors(doctorsData)
    } catch (error) {
      console.error('❌ Error fetching doctors:', error)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.doctor) {
      newErrors.doctor = 'Please select a doctor'
    }
    if (!formData.appointmentDate) {
      newErrors.appointmentDate = 'Please select appointment date'
    }
    if (!formData.appointmentTime) {
      newErrors.appointmentTime = 'Please select appointment time'
    }
    if (!formData.reason.trim()) {
      newErrors.reason = 'Please enter reason for visit'
    }
    if (!formData.status) {
      newErrors.status = 'Please select appointment status'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

const handleSubmit = async (e) => {
  e.preventDefault()
  setError('')
  setSuccess(false)

  try {
    console.log('📤 Submitting appointment update')
    
    const updateData = {
      doctor: formData.doctor,
      appointment_date: formData.appointmentDate,  // ✅ Send as-is (already YYYY-MM-DD)
      status: formData.status,
      reason: formData.reason
    }
    
    console.log('📤 Update data:', updateData)

    await axios.put(`http://127.0.0.1:8000/api/receptionist/appointments/${id}/`, updateData)
    
    setSuccess(true)
    setTimeout(() => navigate('/receptionist/appointments'), 1500)
  } catch (error) {
    console.error('❌ Error updating appointment:', error)
    console.log('❌ Error response data:', error.response?.data)
    setError('Failed to update appointment. Please try again.')
  }
}

// ✅ Quick status update handlers
const handleConfirm = async (appointmentId) => {
  try {
    await axios.put(`http://127.0.0.1:8000/api/receptionist/appointments/${appointmentId}/`, {
      status: 'confirmed'
    })
    
    // Refresh the appointments list
    fetchAppointments()
    
    // Optional: Show success message
    alert('Appointment confirmed successfully!')
  } catch (error) {
    console.error('Error confirming appointment:', error)
    alert('Failed to confirm appointment')
  }
}

const handleCancel = async (appointmentId) => {
  // Ask for confirmation before cancelling
  if (!window.confirm('Are you sure you want to cancel this appointment?')) {
    return
  }
  
  try {
    await axios.put(`http://127.0.0.1:8000/api/receptionist/appointments/${appointmentId}/`, {
      status: 'cancelled'
    })
    
    // Refresh the appointments list
    fetchAppointments()
    
    // Optional: Show success message
    alert('Appointment cancelled successfully!')
  } catch (error) {
    console.error('Error cancelling appointment:', error)
    alert('Failed to cancel appointment')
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
            <span className="ml-3 text-gray-600">Loading appointment...</span>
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
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Edit Appointment</h1>
                {/* ✅ ADD ERROR/SUCCESS DISPLAY */}
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                    </div>
                )}
                
                {success && (
                    <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
                    Appointment updated successfully! Redirecting...
                    </div>
                )}
                <p className="text-gray-600">Update appointment details</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="max-w-4xl">
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-green-600" />
                Appointment Details
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Select Doctor */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Doctor <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="doctor"
                    value={formData.doctor}
                    onChange={handleChange}
                    disabled={saving}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.doctor ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Choose a doctor...</option>
                    {doctors.map(doctor => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.full_name || doctor.name} - {doctor.specialization}
                      </option>
                    ))}
                  </select>
                  {errors.doctor && (
                    <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.doctor}
                    </p>
                  )}
                </div>

                {/* Appointment Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Appointment Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="appointmentDate"
                    value={formData.appointmentDate}
                    onChange={handleChange}
                    disabled={saving}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.appointmentDate ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.appointmentDate && (
                    <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.appointmentDate}
                    </p>
                  )}
                </div>

                {/* Appointment Time */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Time <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="appointmentTime"
                    value={formData.appointmentTime}
                    onChange={handleChange}
                    disabled={saving}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.appointmentTime ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select time...</option>
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="09:15 AM">09:15 AM</option>
                    <option value="09:30 AM">09:30 AM</option>
                    <option value="09:45 AM">09:45 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="10:15 AM">10:15 AM</option>
                    <option value="10:30 AM">10:30 AM</option>
                    <option value="10:45 AM">10:45 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="11:15 AM">11:15 AM</option>
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="11:45 AM">11:45 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="12:15 PM">12:15 PM</option>
                    <option value="12:30 PM">12:30 PM</option>
                    <option value="12:45 PM">12:45 PM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="02:15 PM">02:15 PM</option>
                    <option value="02:30 PM">02:30 PM</option>
                    <option value="02:45 PM">02:45 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="03:15 PM">03:15 PM</option>
                    <option value="03:30 PM">03:30 PM</option>
                    <option value="03:45 PM">03:45 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                    <option value="04:15 PM">04:15 PM</option>
                    <option value="04:30 PM">04:30 PM</option>
                    <option value="04:45 PM">04:45 PM</option>
                    <option value="05:00 PM">05:00 PM</option>
                  </select>
                  {errors.appointmentTime && (
                    <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.appointmentTime}
                    </p>
                  )}
                </div>

                {/* Status */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Appointment Status <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    disabled={saving}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.status ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select status...</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="phone_booked">Phone Booked</option>
                    <option value="completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                  {errors.status && (
                    <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.status}
                    </p>
                  )}
                </div>

                {/* Reason for Visit */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reason for Visit <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="reason"
                    value={formData.reason}
                    onChange={handleChange}
                    disabled={saving}
                    rows="3"
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.reason ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter reason for visit..."
                  />
                  {errors.reason && (
                    <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.reason}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-gray-200">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Save Changes
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/receptionist/appointments')}
                  disabled={saving}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
