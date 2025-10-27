import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserPlus, Save, X, AlertCircle, CheckCircle, Calendar, Loader2 } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import axios from 'axios'

// ✅ Axios instance with base URL
const api = axios.create({
  baseURL: 'http://localhost:8000/api/receptionist',
  headers: {
    'Content-Type': 'application/json',
  },
})

// ✅ Convert HTML5 date input (YYYY-MM-DD) to backend format (DD-MM-YYYY)
  const formatDateToDDMMYYYY = (dateString) => {
    const [year, month, day] = dateString.split('-')
    return `${day}-${month}-${year}`
  }

export default function PatientRegistration() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [registeredPatient, setRegisteredPatient] = useState(null)

  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    phoneNumber: '',
    address: '',
    registrationFee: '500'
  })

  const [errors, setErrors] = useState({})

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.fullName.trim() || formData.fullName.length < 3) {
      newErrors.fullName = 'Full name must be at least 3 characters'
    }
    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required'
    }
    if (!formData.gender) {
      newErrors.gender = 'Gender is required'
    }
    if (!formData.bloodGroup) {
      newErrors.bloodGroup = 'Blood group is required'
    }
    if (!/^[6-9]\d{9}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Invalid phone number (must start with 6-9 and be 10 digits)'
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Prepare data for API (snake_case for backend)
      const patientData = {
        full_name: formData.fullName,
        date_of_birth: formatDateToDDMMYYYY(formData.dateOfBirth),  // Already in YYYY-MM-DD
        gender: formData.gender,
        blood_group: formData.bloodGroup,
        phone_number: formData.phoneNumber,
        address: formData.address,
        // registration_fee not needed in payload if auto-set in backend
      };

      console.log('Sending patient data:', patientData);  // Your log here

      // Real API call (adjust URL if needed)
      const response = await fetch('http://127.0.0.1:8000/api/receptionist/patients/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,  // If auth needed
        },
        body: JSON.stringify(patientData),
      });

      if (!response.ok) {
        throw new Error('Registration failed');
      }

      const fullResponse = await response.json();
      console.log('Patient registered:', fullResponse);  // Your log here

      // ✅ KEY FIX: Store ONLY the actual patient object
      const patient = fullResponse.data;  // response.data.data? Check your API response structure
      setRegisteredPatient(patient);

      setShowSuccessModal(true);
      setLoading(false);
    } catch (error) {
      console.error('Registration error:', error);
      setErrors({ general: 'Failed to register patient. Please try again.' });
      setLoading(false);
    }
  };

  const handleBookAppointment = () => {
    // Navigate to book appointment with patient data
    navigate('/receptionist/book-appointment', { 
      state: { 
        patient: registeredPatient 
      } 
    })
  }

  const handleRegisterAnother = () => {
    setShowSuccessModal(false)
    setRegisteredPatient(null)
    setFormData({
      fullName: '',
      dateOfBirth: '',
      gender: '',
      bloodGroup: '',
      phoneNumber: '',
      address: '',
      registrationFee: '500'
    })
    setErrors({})
  }

  const handleGoToDashboard = () => {
    navigate('/receptionist/dashboard')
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
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <UserPlus className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Patient Registration</h1>
                <p className="text-gray-600">Register a new patient in the system</p>
              </div>
            </div>
          </div>

          {/* Registration Form */}
          <div className="max-w-4xl">
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow border border-gray-200 p-6">
              {/* Personal Information */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-bold">1</span>
                  Personal Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      disabled={loading}
                      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.fullName ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Enter patient's full name"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.fullName}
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
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      disabled={loading}
                      max={new Date().toISOString().split('T')[0]}
                      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.dateOfBirth ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.dateOfBirth && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.dateOfBirth}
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
                      name="bloodGroup"
                      value={formData.bloodGroup}
                      onChange={handleChange}
                      disabled={loading}
                      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.bloodGroup ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select Blood Group</option>
                      {bloodGroups.map(group => (
                        <option key={group} value={group}>{group}</option>
                      ))}
                    </select>
                    {errors.bloodGroup && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.bloodGroup}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-bold">2</span>
                  Contact Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Phone Number */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      disabled={loading}
                      maxLength="10"
                      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="10-digit mobile number"
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.phoneNumber}
                      </p>
                    )}
                  </div>

                  {/* Registration Fee */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Registration Fee
                    </label>
                    <input
                      type="text"
                      name="registrationFee"
                      value={formData.registrationFee}
                      readOnly
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                    />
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
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Registering...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Register Patient</span>
                    </>
                  )}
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
            </form>
          </div>
        </div>
      </main>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 transform transition-all">
            {/* Success Icon */}
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
            </div>

            {/* Success Message */}
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
              Registration Successful!
            </h2>
            <p className="text-center text-gray-600 mb-6">
              Patient has been registered successfully
            </p>

            {/* Patient Details */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-500">Patient ID</p>
                  <p className="font-semibold text-gray-900">{registeredPatient?.patient_reg_number}</p>
                </div>
                <div>
                  <p className="text-gray-500">Name</p>
                  <p className="font-semibold text-gray-900">{registeredPatient?.full_name}</p>
                </div>
                <div>
                  <p className="text-gray-500">Phone</p>
                  <p className="font-semibold text-gray-900">{registeredPatient?.phone_number}</p>
                </div>
                <div>
                  <p className="text-gray-500">Blood Group</p>
                  <p className="font-semibold text-gray-900">{registeredPatient?.blood_group}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <button
                onClick={handleBookAppointment}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 font-medium"
              >
                <Calendar className="w-5 h-5" />
                Book Appointment Now
              </button>
              
              <button
                onClick={handleRegisterAnother}
                className="w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                Register Another Patient
              </button>
              
              <button
                onClick={handleGoToDashboard}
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
