import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Calendar, Save, X, Search, User, Stethoscope, AlertCircle, CheckCircle } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import axios from 'axios'

function mapPatientData(patient) {
  if (!patient) return null;
  return {
    id: patient.id || patient.patient_id || '',
    regNumber: patient.patient_reg_number || patient.patientId || '',
    fullName: patient.full_name || patient.fullName || '',
    phoneNumber: patient.phone_number || patient.phoneNumber || '',
    bloodGroup: patient.blood_group || patient.bloodGroup || '',
    gender: patient.gender || '',
    dob: patient.date_of_birth_formatted || patient.dateOfBirth || '',
    address: patient.address || ''
  };
}

export default function BookAppointment() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  console.log('Raw state.patient received:', location.state?.patient);  // Should show { id: 29, full_name: ..., patient_reg_number: "P00020" }
  const mappedPatient = mapPatientData(location.state?.patient);
  console.log('Mapped patient:', mappedPatient); // Should now have fullName: "Vinayam", etc.
  
  // Check if patient data was passed from registration
  const preFilledPatient = location.state?.patient

  const [step, setStep] = useState(preFilledPatient ? 2 : 1)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [selectedPatient, setSelectedPatient] = useState(preFilledPatient ? mapPatientData(preFilledPatient) : null);
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [bookedAppointment, setBookedAppointment] = useState(null)
  const [doctors, setDoctors] = useState([])
  const [loadingDoctors, setLoadingDoctors] = useState(false)
  const [searchingPatients, setSearchingPatients] = useState(false)
  const [error, setError] = useState('');  // New state for error messages
  const [success, setSuccess] = useState('');  // Assuming you have this for success modal

  const [formData, setFormData] = useState({
    doctor: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: ''
  })

  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)


  // ✅ Fetch doctors on component mount
  useEffect(() => {
    fetchDoctors()
  }, [])


  const fetchDoctors = async () => {
    try {
      setLoadingDoctors(true)
      const response = await axios.get('http://127.0.0.1:8000/api/receptionist/doctors/')
      
      // Handle both array and paginated responses
      const doctorsData = Array.isArray(response.data) 
        ? response.data 
        : (response.data.results || response.data.data || [])
      
      setDoctors(doctorsData)
      setLoadingDoctors(false)
    } catch (error) {
      console.error('❌ Error fetching doctors:', error)
      setDoctors([])
      setLoadingDoctors(false)
    }
  }


  // ✅ Search patients from backend with debouncing
  useEffect(() => {
    const delaySearch = setTimeout(() => {
      if (searchQuery.trim().length > 2) {
        searchPatients(searchQuery)
      } else {
        setSearchResults([])
      }
    }, 500) // Debounce 500ms

    return () => clearTimeout(delaySearch)
  }, [searchQuery])


  const searchPatients = async (query) => {
    try {
      setSearchingPatients(true)
      const response = await axios.get(`http://127.0.0.1:8000/api/receptionist/patients/?search=${query}`)
      
      // Handle both array and paginated responses
      const patientsData = Array.isArray(response.data) 
        ? response.data 
        : (response.data.results || response.data.data || [])
      
      setSearchResults(patientsData)
      setSearchingPatients(false)
    } catch (error) {
      console.error('❌ Error searching patients:', error)
      setSearchResults([])
      setSearchingPatients(false)
    }
  }


  const handleSelectPatient = (patient) => {
    setSelectedPatient(mapPatientData(patient));
    setSearchResults([]);
    setSearchQuery('');
    setStep(2);
  };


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

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }


  const handleSubmit = async (e) => {
  e.preventDefault()
  
  if (!validateForm()) return

  setLoading(true)
  setError('');
  setSuccess('');
  
  try {
    console.log('📋 Selected Patient FULL:', JSON.stringify(selectedPatient, null, 2))
    
    // Format date
    const [year, month, day] = formData.appointmentDate.split('-')
    const formattedDate = `${day}-${month}-${year}`
    
    // Try to get patient ID from multiple possible fields
    const patientId = selectedPatient.patient_id || 
                     selectedPatient.id || 
                     selectedPatient.pk ||
                     selectedPatient.patient_reg_number
    
    console.log('🆔 Patient ID extracted:', patientId)
    
    const appointmentData = {
      patient: patientId,
      doctor: parseInt(formData.doctor),
      appointment_date: formattedDate,
      appointment_time_slot: formData.appointmentTime,
      reason: formData.reason,
      status: 'phone_booked'
    }
    
    console.log('📤 Creating appointment:', appointmentData)
    
    const response = await axios.post(
      'http://127.0.0.1:8000/api/receptionist/appointments/',
      appointmentData
    )
    
    console.log('✅ Appointment created:', response.data)
    setBookedAppointment(response.data)
    setLoading(false)
    setShowSuccessModal(true)
    
  } catch (error) {
      console.error('Booking error:', error);  // For debugging
      
      if (error.response?.status === 400) {
        // Handle validation errors (e.g., duplicate booking)
        const errorMsg = error.response.data.non_field_errors?.[0] || 
                         error.response.data.detail || 
                         'Booking failed: Invalid details provided.';
        setError(errorMsg);
        // Optional: Show error in a modal or toast (e.g., using react-hot-toast or a custom Alert component)
        // toast.error(errorMsg);
      } else if (error.response?.status >= 500) {
        setError('Server error: Please try again later.');
      } else {
        setError('An unexpected error occurred. Check your connection.');
      }
    } finally {
      setLoading(false);
    }
}

  const handleBookAnother = () => {
    setShowSuccessModal(false)
    setBookedAppointment(null)
    setSelectedPatient(null)
    setStep(1)
    setFormData({
      doctor: '',
      appointmentDate: '',
      appointmentTime: '',
      reason: ''
    })
    setErrors({})
  }


  const handleGoToAppointments = () => {
    navigate('/receptionist/appointments')
  }


  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="receptionist" />
      <TopNav collapsed={collapsed} role="receptionist" />
      
      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Book Appointment</h1>
                <p className="text-gray-600">Schedule a new appointment for patient</p>
              </div>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="max-w-4xl mb-6">
            <div className="flex items-center justify-center gap-4">
              <div className={`flex items-center gap-2 ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-blue-100' : 'bg-gray-200'}`}>
                  1
                </div>
                <span className="font-medium">Select Patient</span>
              </div>
              <div className="w-12 h-1 bg-gray-300"></div>
              <div className={`flex items-center gap-2 ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-blue-100' : 'bg-gray-200'}`}>
                  2
                </div>
                <span className="font-medium">Appointment Details</span>
              </div>
            </div>
          </div>

          <div className="max-w-4xl">
            {/* Step 1: Patient Selection */}
            {step === 1 && (
              <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-blue-600" />
                  Search & Select Patient
                </h3>

                {/* Search Bar */}
                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Search by Patient ID, Name, or Phone Number... (min 3 characters)"
                    />
                    {searchingPatients && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <div className="animate-spin w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Search Results */}
                {searchResults.length > 0 && (
                  <div className="border border-gray-200 rounded-lg divide-y divide-gray-200 max-h-96 overflow-y-auto">
                    {searchResults.map(patient => (
                      <div
                        key={patient.patient_id || patient.id}
                        onClick={() => handleSelectPatient(patient)}
                        className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                              <User className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{patient.full_name || patient.fullName}</p>
                              <p className="text-sm text-gray-600">
                                ID: {patient.patient_id || patient.id} • {patient.phone_number || patient.phoneNumber}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-gray-700">{patient.blood_group || patient.bloodGroup}</p>
                            <p className="text-sm text-gray-500">{patient.age} years</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {searchQuery.length > 2 && !searchingPatients && searchResults.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <User className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                    <p>No patients found matching "{searchQuery}"</p>
                    <button
                      onClick={() => navigate('/receptionist/register-patient')}
                      className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Register New Patient
                    </button>
                  </div>
                )}

                {searchQuery.length <= 2 && (
                  <div className="text-center py-12 text-gray-500">
                    <Search className="w-16 h-16 mx-auto mb-3 text-gray-400" />
                    <p className="text-lg font-medium mb-2">Search for a Patient</p>
                    <p className="text-sm">Enter at least 3 characters to search</p>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Appointment Details */}
            {step === 2 && selectedPatient && (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Selected Patient Card */}
                <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <User className="w-5 h-5 text-blue-600" />
                      Selected Patient
                    </h3>
                    {!preFilledPatient && (
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        Change Patient
                      </button>
                    )}
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">Patient ID</p>
                        <p className="font-semibold text-gray-900">{selectedPatient.regNumber || selectedPatient.reg_number}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Name</p>
                        <p className="font-semibold text-gray-900">{selectedPatient.full_name || selectedPatient.fullName}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Phone</p>
                        <p className="font-semibold text-gray-900">{selectedPatient.phone_number || selectedPatient.phoneNumber}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Blood Group</p>
                        <p className="font-semibold text-gray-900">{selectedPatient.blood_group || selectedPatient.bloodGroup}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Appointment Form */}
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
                        disabled={loading || loadingDoctors}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          errors.doctor ? 'border-red-500' : 'border-gray-300'
                        }`}
                      >
                        <option value="">{loadingDoctors ? 'Loading doctors...' : 'Choose a doctor...'}</option>
                        {doctors.map(doctor => (
                          <option key={doctor.staff_id || doctor.id} value={doctor.staff_id || doctor.id}>
                            {doctor.first_name} {doctor.last_name} - {doctor.specialization || 'General'}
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
                        disabled={loading}
                        min={new Date().toISOString().split('T')[0]}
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
                        disabled={loading}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          errors.appointmentTime ? 'border-red-500' : 'border-gray-300'
                        }`}
                      >
                        <option value="">Select time...</option>
                        <option value="09:00 AM">09:00 AM</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:00 AM">11:00 AM</option>
                        <option value="12:00 PM">12:00 PM</option>
                        <option value="02:00 PM">02:00 PM</option>
                        <option value="03:00 PM">03:00 PM</option>
                        <option value="04:00 PM">04:00 PM</option>
                        <option value="05:00 PM">05:00 PM</option>
                      </select>
                      {errors.appointmentTime && (
                        <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.appointmentTime}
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
                        disabled={loading}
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
                     {error && (
                        <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                          <p>{error}</p>  {/* Or integrate with a modal like your success one */}
                        </div>
                      )}
                      
                      {success && (
                        <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                          <p>{success}</p>
                        </div>
                      )}
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Save className="w-4 h-4" />
                      {loading ? 'Booking...' : 'Book Appointment'}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/receptionist/dashboard')}
                      disabled={loading}
                      className="flex items-center gap-2 px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Success Modal */}
      {showSuccessModal && bookedAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 transform transition-all">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
            </div>

            <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
              Appointment Booked!
            </h2>
            <p className="text-center text-gray-600 mb-6">
              Appointment has been successfully scheduled
            </p>

            {/* Appointment Details */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-gray-500 text-sm">Appointment ID:</span>
                <span className="font-semibold text-gray-900">#{bookedAppointment.id}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-gray-500 text-sm">Token Number:</span>
                <span className="font-bold text-green-600 text-lg">#{bookedAppointment.token_number}</span>
              </div>
              <div className="h-px bg-gray-200"></div>
              <div className="flex justify-between items-start">
                <span className="text-gray-500 text-sm">Patient:</span>
                <span className="font-semibold text-gray-900">{bookedAppointment.patient_name}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-gray-500 text-sm">Doctor:</span>
                <span className="font-semibold text-gray-900">{bookedAppointment.doctor_name}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-gray-500 text-sm">Date & Time:</span>
                <span className="font-semibold text-gray-900">
                  {bookedAppointment.appointment_date_formatted} at {bookedAppointment.appointment_time_slot}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <button
                onClick={handleBookAnother}
                className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-medium"
              >
                Book Another Appointment
              </button>
              
              <button
                onClick={handleGoToAppointments}
                className="w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                View All Appointments
              </button>
              
              <button
                onClick={() => navigate('/receptionist/dashboard')}
                className="w-full px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors font-medium"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
