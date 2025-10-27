import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CalendarPlus,
  Search,
  User,
  X,
  Save,
  ArrowLeft,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'

// Mock patients - will fetch from backend
const mockPatients = [
  {
    id: 1,
    registration_number: 'REG001',
    full_name: 'John Doe',
    age: 45,
    gender: 'Male',
    phone_number: '9876543210',
    last_consultation: '2025-10-24',
    last_diagnosis: 'Viral Fever',
  },
  {
    id: 2,
    registration_number: 'REG002',
    full_name: 'Jane Smith',
    age: 32,
    gender: 'Female',
    phone_number: '9876543211',
    last_consultation: '2025-10-23',
    last_diagnosis: 'Bronchitis',
  },
  {
    id: 3,
    registration_number: 'REG003',
    full_name: 'Robert Johnson',
    age: 58,
    gender: 'Male',
    phone_number: '9876543212',
    last_consultation: '2025-10-25',
    last_diagnosis: 'Lumbar muscle strain',
  },
]

export default function ScheduleFollowup() {
  const [collapsed, setCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [appointmentDate, setAppointmentDate] = useState('')
  const [appointmentTime, setAppointmentTime] = useState('')
  const [appointmentType, setAppointmentType] = useState('Follow-up')
  const [reason, setReason] = useState('')
  const [notes, setNotes] = useState('')
  const [successMessage, setSuccessMessage] = useState(false)
  const navigate = useNavigate()

  // Get minimum date (tomorrow)
  const getMinDate = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split('T')[0]
  }

  // Filter patients
  const filteredPatients = mockPatients.filter((patient) =>
    patient.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.registration_number.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Select patient
  const handleSelectPatient = (patient) => {
    setSelectedPatient(patient)
    setSearchQuery('')
  }

  // Schedule appointment
  const handleSchedule = () => {
    if (!selectedPatient) {
      alert('Please select a patient')
      return
    }

    if (!appointmentDate) {
      alert('Please select appointment date')
      return
    }

    if (!appointmentTime) {
      alert('Please select appointment time')
      return
    }

    if (!reason.trim()) {
      alert('Please enter reason for follow-up')
      return
    }

    // TODO: Send to backend
    const appointmentData = {
      patient_id: selectedPatient.id,
      appointment_date: appointmentDate,
      appointment_time: appointmentTime,
      appointment_type: appointmentType,
      reason: reason,
      notes: notes,
      doctor: 'Dr. Smith', // Will come from auth
    }

    console.log('Scheduling follow-up:', appointmentData)

    // Show success message
    setSuccessMessage(true)
    setTimeout(() => {
      navigate('/doctor/appointments')
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="doctor" />
      <TopNav collapsed={collapsed} role="doctor" />

      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          {/* Header */}
          <div className="mb-6">
            <button
              onClick={() => navigate('/doctor/dashboard')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </button>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <CalendarPlus className="w-7 h-7 text-cyan-600" />
              Schedule Follow-up Appointment
            </h1>
            <p className="text-gray-600">Book next appointment for patient follow-up</p>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <p className="text-green-800 font-medium">Follow-up appointment scheduled successfully!</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Patient Selection */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-cyan-600" />
                  Select Patient
                </h2>

                {/* Search */}
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search patient..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                  />
                </div>

                {/* Selected Patient */}
                {selectedPatient ? (
                  <div className="p-4 bg-cyan-50 border border-cyan-200 rounded-lg mb-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-900">{selectedPatient.full_name}</p>
                        <p className="text-sm text-gray-600">{selectedPatient.registration_number}</p>
                      </div>
                      <button
                        onClick={() => setSelectedPatient(null)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="text-sm text-gray-700 space-y-1">
                      <p>Age: {selectedPatient.age}y • Gender: {selectedPatient.gender}</p>
                      <p>Phone: {selectedPatient.phone_number}</p>
                      <div className="mt-3 pt-3 border-t border-cyan-200">
                        <p className="text-xs text-gray-600">Last Consultation</p>
                        <p className="font-medium">{selectedPatient.last_consultation}</p>
                        <p className="text-sm">{selectedPatient.last_diagnosis}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  searchQuery && (
                    <div className="max-h-64 overflow-y-auto space-y-2">
                      {filteredPatients.length > 0 ? (
                        filteredPatients.map((patient) => (
                          <div
                            key={patient.id}
                            onClick={() => handleSelectPatient(patient)}
                            className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                          >
                            <p className="font-medium text-gray-900">{patient.full_name}</p>
                            <p className="text-sm text-gray-600">{patient.registration_number}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              Last: {patient.last_diagnosis}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-gray-500 text-center py-4">No patients found</p>
                      )}
                    </div>
                  )
                )}

                {!selectedPatient && !searchQuery && (
                  <div className="text-center py-8 text-gray-400">
                    <Search className="w-12 h-12 mx-auto mb-2" />
                    <p className="text-sm">Search for a patient to begin</p>
                  </div>
                )}
              </div>
            </div>

            {/* Appointment Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Appointment Details</h2>

                {selectedPatient ? (
                  <div className="space-y-6">
                    {/* Date & Time */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Appointment Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          value={appointmentDate}
                          onChange={(e) => setAppointmentDate(e.target.value)}
                          min={getMinDate()}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Appointment Time <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="time"
                          value={appointmentTime}
                          onChange={(e) => setAppointmentTime(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                        />
                      </div>
                    </div>

                    {/* Appointment Type */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Appointment Type
                      </label>
                      <select
                        value={appointmentType}
                        onChange={(e) => setAppointmentType(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                      >
                        <option value="Follow-up">Follow-up</option>
                        <option value="Regular">Regular Checkup</option>
                        <option value="Review">Review</option>
                      </select>
                    </div>

                    {/* Reason */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Reason for Follow-up <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="E.g., Review test results, Check recovery progress..."
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                      />
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Additional Notes
                      </label>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Any special instructions or notes..."
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none resize-none"
                      />
                    </div>

                    {/* Preview */}
                    {appointmentDate && appointmentTime && (
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-start gap-3">
                          <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium text-blue-900">Appointment Summary</p>
                            <p className="text-sm text-blue-800 mt-2">
                              {selectedPatient.full_name} scheduled for{' '}
                              <span className="font-semibold">{appointmentType}</span> on{' '}
                              <span className="font-semibold">{appointmentDate}</span> at{' '}
                              <span className="font-semibold">{appointmentTime}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t">
                      <button
                        onClick={() => navigate('/doctor/dashboard')}
                        className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSchedule}
                        className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all shadow-md"
                      >
                        <Save className="w-4 h-4" />
                        Schedule Appointment
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-400">
                    <AlertCircle className="w-12 h-12 mx-auto mb-4" />
                    <p>Select a patient to schedule follow-up</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
