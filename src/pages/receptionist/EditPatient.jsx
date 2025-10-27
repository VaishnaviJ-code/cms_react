import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { UserPlus, Save, X, AlertCircle, ArrowLeft, User, Calendar, CheckCircle } from 'lucide-react'
import axios from 'axios'
import Sidebar from '@/components/Sidebar'
import TopNav from '@/components/TopNav'

export default function EditPatient() {
  const { id } = useParams()
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const [patient, setPatient] = useState(null)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  
  const [formData, setFormData] = useState({
    full_name: '',
    date_of_birth: '',
    gender: '',
    blood_group: '',
    phone_number: '',
    address: ''
  })
  
  const [errors, setErrors] = useState({})
  
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']

useEffect(() => {
  const fetchPatient = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/receptionist/patients/${id}/`)
      const patientData = response.data
      
      console.log('🔍 Fetched patient data:', patientData)
      console.log('🔍 Date formatted from API:', patientData.date_of_birth_formatted)
      
      // Convert dd-mm-yyyy to yyyy-mm-dd for HTML date input
      let formattedDate = ''
      if (patientData.date_of_birth_formatted) {
        const [day, month, year] = patientData.date_of_birth_formatted.split('-')
        formattedDate = `${year}-${month}-${day}`  // Convert to yyyy-mm-dd
      }
      
      setPatient(patientData)
      setFormData({
        full_name: patientData.full_name || '',
        date_of_birth: formattedDate,  // Use converted date
        gender: patientData.gender || '',
        blood_group: patientData.blood_group || '',
        phone_number: patientData.phone_number || '',
        address: patientData.address || ''
      })
      
      console.log('✅ Form data set with date:', formattedDate)
      
      setInitialLoading(false)
    } catch (error) {
      console.error('Error fetching patient:', error)
      setInitialLoading(false)
    }
  }

  fetchPatient()
}, [id])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.full_name.trim() || formData.full_name.length < 3) {
      newErrors.full_name = 'Full name must be at least 3 characters'
    }
    if (!formData.date_of_birth) {
      newErrors.date_of_birth = 'Date of birth is required'
    }
    if (!formData.gender) {
      newErrors.gender = 'Gender is required'
    }
    if (!formData.blood_group) {
      newErrors.blood_group = 'Blood group is required'
    }
    if (!/^[6-9]\d{9}$/.test(formData.phone_number)) {
      newErrors.phone_number = 'Invalid phone number (must start with 6-9 and be 10 digits)'
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
  e.preventDefault()
  
  if (!validateForm()) return
  
  setLoading(true)
  
  try {
    // Prepare form data
    const apiFormData = { ...formData }
    
    // Convert date ONLY if it exists and is in yyyy-mm-dd format
    if (formData.date_of_birth && formData.date_of_birth.includes('-')) {
      const parts = formData.date_of_birth.split('-')
      
      // Check if it's yyyy-mm-dd (year will be 4 digits)
      if (parts[0].length === 4) {
        // Convert from yyyy-mm-dd to dd-mm-yyyy
        const [year, month, day] = parts
        apiFormData.date_of_birth = `${day}-${month}-${year}`
      }
      // If already dd-mm-yyyy, keep as is
    }
    
    console.log('📤 Sending to API:', apiFormData)
    
    const response = await axios.put(
      `http://127.0.0.1:8000/api/receptionist/patients/${id}/`, 
      apiFormData
    )
    
    console.log('✅ Response:', response.data)
    setLoading(false)
    setShowSuccessModal(true)
    
  } catch (error) {
    console.error('❌ Error response:', error.response?.data)
    console.error('❌ Error status:', error.response?.status)
    setLoading(false)
    
    const errorMsg = error.response?.data ? 
      JSON.stringify(error.response.data, null, 2) : 
      'Error updating patient. Please try again.'
    alert(errorMsg)
  }
}

  const handleViewDetails = () => {
    navigate(`/receptionist/patients/${id}`)
  }

  const handleBookAppointment = () => {
    navigate('/receptionist/book-appointment', { 
      state: { patient: { ...patient, ...formData } } 
    })
  }

  if (initialLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading patient information...</p>
        </div>
      </div>
    )
  }

  if (!patient) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 font-semibold">Patient not found</p>
          <button 
            onClick={() => navigate('/receptionist/patients')}
            className="mt-4 text-blue-600 hover:text-blue-700"
          >
            Back to Patients List
          </button>
        </div>
      </div>
    )
  }

  const calculateAge = (dobFormatted) => {
  if (!dobFormatted) return 'N/A'
  
  // Convert dd-mm-yyyy to Date object
  const [day, month, year] = dobFormatted.split('-')
  const birthDate = new Date(`${year}-${month}-${day}`)
  
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  
  return age
}


  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="receptionist" />
      <TopNav collapsed={collapsed} role="receptionist" />
      
      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          {/* Back Button */}
          <button
            onClick={() => navigate(`/receptionist/patients/${id}`)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Patient Details</span>
          </button>

          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <UserPlus className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Edit Patient Information</h1>
                  <p className="text-gray-600">Update patient details in the system</p>
                </div>
              </div>
              <button
                onClick={handleBookAppointment}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </button>
            </div>
          </div>

          <div className="max-w-4xl space-y-6">
            {/* Patient Information Card */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                Current Patient Information
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Patient ID</p>
                  <p className="font-semibold text-gray-900">{patient.patient_reg_number}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Full Name</p>
                  <p className="font-semibold text-gray-900">{patient.full_name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Age / Gender</p>
                  <p className="font-semibold text-gray-900">
                    {calculateAge(patient.date_of_birth_formatted)} years / {patient.gender === 'M' ? 'Male' : 'Female'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Blood Group</p>
                  <p className="font-semibold text-gray-900">{patient.blood_group}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone Number</p>
                  <p className="font-semibold text-gray-900">{patient.phone_number}</p>
                </div>
                <div className="md:col-span-3">
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-semibold text-gray-900">{patient.address}</p>
                </div>
              </div>
            </div>

            {/* Edit Form */}
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow border border-gray-200 p-6">
              {/* Personal Information */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-bold">1</span>
                  Update Personal Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleChange}
                      disabled={loading}
                      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.full_name ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter patient's full name"
                    />
                    {errors.full_name && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.full_name}
                      </p>
                    )}
                  </div>

                  {/* Date of Birth */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date of Birth <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      name="date_of_birth"
                      value={formData.date_of_birth}
                      onChange={handleChange}
                      disabled={loading}
                      max={new Date().toISOString().split('T')[0]}
                      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.date_of_birth ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.date_of_birth && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.date_of_birth}
                      </p>
                    )}
                  </div>

                  {/* Gender */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Gender <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      disabled={loading}
                      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.gender ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select Gender</option>
                      <option value="M">Male</option>
                      <option value="F">Female</option>
                    </select>
                    {errors.gender && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.gender}
                      </p>
                    )}
                  </div>

                  {/* Blood Group */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Blood Group <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="blood_group"
                      value={formData.blood_group}
                      onChange={handleChange}
                      disabled={loading}
                      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.blood_group ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select Blood Group</option>
                      {bloodGroups.map(group => (
                        <option key={group} value={group}>{group}</option>
                      ))}
                    </select>
                    {errors.blood_group && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.blood_group}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-bold">2</span>
                  Update Contact Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Phone Number */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone_number"
                      value={formData.phone_number}
                      onChange={handleChange}
                      disabled={loading}
                      maxLength="10"
                      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.phone_number ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="10-digit mobile number"
                    />
                    {errors.phone_number && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.phone_number}
                      </p>
                    )}
                  </div>

                  {/* Address */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      disabled={loading}
                      rows="3"
                      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.address ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter complete address"
                    />
                    {errors.address && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.address}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-4 h-4" />
                  {loading ? 'Saving Changes...' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/receptionist/patients/${id}`)}
                  disabled={loading}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 transform transition-all">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
              Changes Saved Successfully!
            </h2>
            <p className="text-center text-gray-600 mb-6">
              Patient information has been updated
            </p>

            {/* Updated Info Summary */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">Updated Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Full Name:</span>
                  <span className="font-semibold text-gray-900">{formData.full_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Phone:</span>
                  <span className="font-semibold text-gray-900">{formData.phone_number}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Blood Group:</span>
                  <span className="font-semibold text-gray-900">{formData.blood_group}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <button
                onClick={handleBookAppointment}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-medium"
              >
                <Calendar className="w-5 h-5" />
                Book Appointment Now
              </button>
              <button
                onClick={handleViewDetails}
                className="w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                View Patient Details
              </button>
              <button
                onClick={() => navigate('/receptionist/patients')}
                className="w-full px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors font-medium"
              >
                Back to Patients List
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
