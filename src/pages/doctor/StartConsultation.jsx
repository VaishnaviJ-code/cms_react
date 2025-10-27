import { useState, useEffect } from 'react'
import { useNavigate, useLocation, useParams } from 'react-router-dom'
import {
  Stethoscope,
  User,
  Calendar,
  Save,
  CheckCircle,
  Printer,
  Plus,
  Trash2,
  AlertCircle,
  ArrowLeft,
  Clock,
  FileText,
  Pill
} from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'

export default function StartConsultation() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { appointmentId } = useParams()

  // Patient data (from appointment or selection)
  const [patient, setPatient] = useState(null)
  const [appointment, setAppointment] = useState(null)

  // Consultation form data
  const [formData, setFormData] = useState({
    symptoms: '',
    diagnosis: '',
    notes: '',
  })

  // Prescriptions array
  const [prescriptions, setPrescriptions] = useState([
    { medicine_name: '', dosage: '', frequency: '', duration_days: '', instructions: '' }
  ])

  // Loading & saving states
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState({})
  const [lastSaved, setLastSaved] = useState(null)

  // Load appointment data if coming from appointment
  useEffect(() => {
    if (appointmentId || location.state?.appointment) {
      const apptData = location.state?.appointment
      if (apptData) {
        setAppointment(apptData)
        setPatient({
          patient_id: apptData.patient_id,
          full_name: apptData.patient_name,
          age: apptData.patient_age,
          gender: apptData.patient_gender,
          registration_number: apptData.patient_registration_number || 'N/A'
        })
      }
    }
  }, [appointmentId, location.state])

  // Auto-save draft every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (formData.symptoms || formData.diagnosis || formData.notes) {
        handleSaveDraft(true) // Silent save
      }
    }, 30000)

    return () => clearInterval(interval)
  }, [formData, prescriptions])

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }))
    }
  }

  // Handle prescription row changes
  const handlePrescriptionChange = (index, field, value) => {
    const updated = [...prescriptions]
    updated[index][field] = value
    setPrescriptions(updated)
  }

  // Add new prescription row
  const addPrescriptionRow = () => {
    setPrescriptions([
      ...prescriptions,
      { medicine_name: '', dosage: '', frequency: '', duration_days: '', instructions: '' }
    ])
  }

  // Remove prescription row
  const removePrescriptionRow = (index) => {
    if (prescriptions.length > 1) {
      setPrescriptions(prescriptions.filter((_, i) => i !== index))
    }
  }

  // Validate form
  const validateForm = (isDraft = false) => {
    const newErrors = {}

    if (!isDraft) {
      if (!patient) newErrors.patient = 'Patient is required'
      if (!formData.symptoms.trim()) newErrors.symptoms = 'Chief complaint is required'
      if (!formData.diagnosis.trim()) newErrors.diagnosis = 'Diagnosis is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Save as draft
  const handleSaveDraft = async (silent = false) => {
    if (!patient) return

    setSaving(true)
    try {
      // API call to save draft
      const payload = {
        patient_id: patient.patient_id,
        appointment_id: appointment?.appointment_id || null,
        symptoms: formData.symptoms,
        diagnosis: formData.diagnosis,
        notes: formData.notes,
        prescriptions: prescriptions.filter(p => p.medicine_name.trim()),
        is_active: false // Draft
      }

      // Simulate API call
      console.log('Saving draft:', payload)
      // await axios.post('/api/doctor/consultations/draft', payload)

      setLastSaved(new Date())
      if (!silent) {
        alert('Draft saved successfully!')
      }
    } catch (error) {
      if (!silent) {
        alert('Failed to save draft')
      }
      console.error(error)
    } finally {
      setSaving(false)
    }
  }

  // Complete consultation
  const handleCompleteConsultation = async () => {
    if (!validateForm()) {
      alert('Please fill all required fields')
      return
    }

    setSaving(true)
    try {
      const payload = {
        patient_id: patient.patient_id,
        appointment_id: appointment?.appointment_id || null,
        symptoms: formData.symptoms,
        diagnosis: formData.diagnosis,
        notes: formData.notes,
        prescriptions: prescriptions.filter(p => p.medicine_name.trim()),
        is_active: true // Active/completed
      }

      console.log('Completing consultation:', payload)
      // await axios.post('/api/doctor/consultations/complete', payload)

      alert('Consultation completed successfully!')
      navigate('/doctor/dashboard')
    } catch (error) {
      alert('Failed to complete consultation')
      console.error(error)
    } finally {
      setSaving(false)
    }
  }

  // Save and print
  const handleSaveAndPrint = async () => {
    await handleCompleteConsultation()
    // Trigger print functionality
    window.print()
  }

  if (!patient) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="doctor" />
        <TopNav collapsed={collapsed} role="doctor" />

        <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="p-6 flex items-center justify-center min-h-[80vh]">
            <div className="text-center">
              <AlertCircle className="w-16 h-16 text-orange-500 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">No Patient Selected</h2>
              <p className="text-gray-600 mb-6">Please select a patient from the appointments list or patient records.</p>
              <button
                onClick={() => navigate('/doctor/appointments')}
                className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all"
              >
                Go to Appointments
              </button>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="doctor" />
      <TopNav collapsed={collapsed} role="doctor" />

      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <Stethoscope className="w-7 h-7 text-cyan-600" />
                  Start Consultation
                </h1>
                {lastSaved && (
                  <p className="text-sm text-gray-500 mt-1">
                    Last saved: {lastSaved.toLocaleTimeString()}
                  </p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => handleSaveDraft(false)}
                disabled={saving}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                Save Draft
              </button>
              <button
                onClick={handleCompleteConsultation}
                disabled={saving}
                className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                <CheckCircle className="w-4 h-4" />
                Complete Consultation
              </button>
              <button
                onClick={handleSaveAndPrint}
                disabled={saving}
                className="px-4 py-2 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg hover:from-green-700 hover:to-teal-700 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                <Printer className="w-4 h-4" />
                Save & Print
              </button>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Form (2/3) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Consultation Details */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-cyan-600" />
                  Consultation Details
                </h2>

                <div className="space-y-4">
                  {/* Symptoms / Chief Complaint */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Chief Complaint / Symptoms *
                    </label>
                    <textarea
                      name="symptoms"
                      value={formData.symptoms}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="Describe the patient's main symptoms..."
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none ${
                        errors.symptoms ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.symptoms && (
                      <p className="text-red-500 text-sm mt-1">{errors.symptoms}</p>
                    )}
                  </div>

                  {/* Diagnosis */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Diagnosis *
                    </label>
                    <textarea
                      name="diagnosis"
                      value={formData.diagnosis}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="Enter diagnosis..."
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none ${
                        errors.diagnosis ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.diagnosis && (
                      <p className="text-red-500 text-sm mt-1">{errors.diagnosis}</p>
                    )}
                  </div>

                  {/* Additional Notes */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Additional Notes
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="Any additional observations or instructions..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Prescription Section */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Pill className="w-5 h-5 text-orange-600" />
                    Prescription
                  </h2>
                  <button
                    onClick={addPrescriptionRow}
                    className="px-3 py-2 bg-cyan-50 text-cyan-700 rounded-lg hover:bg-cyan-100 transition-colors flex items-center gap-2 text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    Add Medicine
                  </button>
                </div>

                <div className="space-y-3">
                  {prescriptions.map((prescription, index) => (
                    <div key={index} className="grid grid-cols-12 gap-2 items-start p-3 bg-gray-50 rounded-lg">
                      {/* Medicine Name */}
                      <div className="col-span-12 md:col-span-3">
                        <input
                          type="text"
                          placeholder="Medicine name"
                          value={prescription.medicine_name}
                          onChange={(e) => handlePrescriptionChange(index, 'medicine_name', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                        />
                      </div>

                      {/* Dosage */}
                      <div className="col-span-6 md:col-span-2">
                        <input
                          type="text"
                          placeholder="Dosage"
                          value={prescription.dosage}
                          onChange={(e) => handlePrescriptionChange(index, 'dosage', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                        />
                      </div>

                      {/* Frequency */}
                      <div className="col-span-6 md:col-span-2">
                        <input
                          type="text"
                          placeholder="Frequency"
                          value={prescription.frequency}
                          onChange={(e) => handlePrescriptionChange(index, 'frequency', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                        />
                      </div>

                      {/* Duration */}
                      <div className="col-span-6 md:col-span-2">
                        <input
                          type="number"
                          placeholder="Days"
                          value={prescription.duration_days}
                          onChange={(e) => handlePrescriptionChange(index, 'duration_days', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                        />
                      </div>

                      {/* Instructions */}
                      <div className="col-span-10 md:col-span-2">
                        <input
                          type="text"
                          placeholder="Instructions"
                          value={prescription.instructions}
                          onChange={(e) => handlePrescriptionChange(index, 'instructions', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                        />
                      </div>

                      {/* Remove Button */}
                      <div className="col-span-2 md:col-span-1 flex justify-end">
                        <button
                          onClick={() => removePrescriptionRow(index)}
                          disabled={prescriptions.length === 1}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {prescriptions.length === 0 && (
                  <p className="text-center text-gray-500 py-8">No prescriptions added</p>
                )}
              </div>
            </div>

            {/* Right: Patient Card (1/3) - Sticky */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-cyan-600" />
                  Patient Information
                </h3>

                <div className="space-y-4">
                  {/* Patient Avatar */}
                  <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-8 h-8 text-cyan-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{patient.full_name}</h4>
                      <p className="text-sm text-gray-500">Reg: {patient.registration_number}</p>
                    </div>
                  </div>

                  {/* Patient Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Age</p>
                      <p className="font-medium text-gray-900">{patient.age} years</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Gender</p>
                      <p className="font-medium text-gray-900">{patient.gender}</p>
                    </div>
                  </div>

                  {/* Appointment Info */}
                  {appointment && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="w-4 h-4 text-blue-600" />
                        <p className="text-sm font-medium text-blue-900">Appointment Details</p>
                      </div>
                      <div className="space-y-1 text-sm">
                        <p className="text-blue-700">
                          <span className="font-medium">Token:</span> {appointment.token_number}
                        </p>
                        <p className="text-blue-700">
                          <span className="font-medium">Time:</span> {appointment.appointment_time}
                        </p>
                        {appointment.chief_complaint && (
                          <p className="text-blue-700">
                            <span className="font-medium">Complaint:</span> {appointment.chief_complaint}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Alerts Section (Placeholder) */}
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-red-600" />
                      <p className="text-sm font-medium text-red-900">Alerts</p>
                    </div>
                    <p className="text-xs text-red-700">No known allergies or alerts</p>
                  </div>

                  {/* Quick Actions */}
                  <div className="pt-4 border-t border-gray-200 space-y-2">
                    <button
                      onClick={() => navigate(`/doctor/patients/${patient.patient_id}`)}
                      className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                    >
                      View Patient History
                    </button>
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
