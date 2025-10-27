import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  Calendar,
  User,
  ArrowRight,
  Clock,
  AlertCircle,
  Stethoscope
} from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'

export default function SelectPatient() {
  const [collapsed, setCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('appointments') // 'appointments' or 'patients'
  const navigate = useNavigate()

  // Mock appointments data (would come from API)
  const appointments = [
    {
      appointment_id: 'APT20251025001',
      patient_id: 'P001',
      patient_name: 'John Doe',
      patient_age: 45,
      patient_gender: 'Male',
      patient_registration_number: 'REG001',
      token_number: 'T001',
      appointment_time: '10:30 AM',
      chief_complaint: 'Fever and headache',
      appointment_type: 'Regular'
    },
    {
      appointment_id: 'APT20251025002',
      patient_id: 'P002',
      patient_name: 'Jane Smith',
      patient_age: 32,
      patient_gender: 'Female',
      patient_registration_number: 'REG002',
      token_number: 'T002',
      appointment_time: '11:00 AM',
      chief_complaint: 'Persistent cough',
      appointment_type: 'Follow-up'
    },
    {
      appointment_id: 'APT20251025003',
      patient_id: 'P003',
      patient_name: 'Robert Johnson',
      patient_age: 58,
      patient_gender: 'Male',
      patient_registration_number: 'REG003',
      token_number: 'T003',
      appointment_time: '11:30 AM',
      chief_complaint: 'Back pain',
      appointment_type: 'Regular'
    },
  ]

  // Mock patients data (all registered patients)
  const allPatients = [
    {
      patient_id: 'P001',
      full_name: 'John Doe',
      age: 45,
      gender: 'Male',
      registration_number: 'REG001',
      phone: '9876543210',
      last_visit: '2025-10-20'
    },
    {
      patient_id: 'P002',
      full_name: 'Jane Smith',
      age: 32,
      gender: 'Female',
      registration_number: 'REG002',
      phone: '9876543211',
      last_visit: '2025-10-22'
    },
    {
      patient_id: 'P004',
      full_name: 'Emily Davis',
      age: 28,
      gender: 'Female',
      registration_number: 'REG004',
      phone: '9876543212',
      last_visit: '2025-10-18'
    },
  ]

  // Filter appointments based on search
  const filteredAppointments = appointments.filter(apt =>
    apt.patient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    apt.token_number.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Filter patients based on search
  const filteredPatients = allPatients.filter(patient =>
    patient.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.registration_number.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Handle appointment selection
  const handleSelectAppointment = (appointment) => {
    navigate('/doctor/consultation/new', {
      state: { appointment }
    })
  }

  // Handle patient selection (without appointment)
  const handleSelectPatient = (patient) => {
    navigate('/doctor/consultation/new', {
      state: {
        appointment: null,
        patient: {
          patient_id: patient.patient_id,
          full_name: patient.full_name,
          age: patient.age,
          gender: patient.gender,
          registration_number: patient.registration_number
        }
      }
    })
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
              <Stethoscope className="w-7 h-7 text-cyan-600" />
              Select Patient
            </h1>
            <p className="text-gray-600">Choose a patient from today's appointments or search all patients</p>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by patient name, token number, or registration number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-6 border-b border-gray-200">
            <div className="flex gap-8">
              <button
                onClick={() => setActiveTab('appointments')}
                className={`pb-4 px-2 relative ${
                  activeTab === 'appointments'
                    ? 'text-cyan-600 font-semibold'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Today's Appointments
                  <span className="ml-2 px-2 py-0.5 bg-cyan-100 text-cyan-700 text-xs rounded-full">
                    {appointments.length}
                  </span>
                </div>
                {activeTab === 'appointments' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-600"></div>
                )}
              </button>

              <button
                onClick={() => setActiveTab('patients')}
                className={`pb-4 px-2 relative ${
                  activeTab === 'patients'
                    ? 'text-cyan-600 font-semibold'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  All Patients
                </div>
                {activeTab === 'patients' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-600"></div>
                )}
              </button>
            </div>
          </div>

          {/* Appointments Tab */}
          {activeTab === 'appointments' && (
            <div className="space-y-4">
              {filteredAppointments.length > 0 ? (
                filteredAppointments.map((appointment) => (
                  <div
                    key={appointment.appointment_id}
                    onClick={() => handleSelectAppointment(appointment)}
                    className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md hover:border-cyan-300 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {/* Token Number */}
                        <div className="w-16 h-16 bg-cyan-50 rounded-lg flex items-center justify-center border-2 border-cyan-200">
                          <span className="text-cyan-700 font-bold text-sm">{appointment.token_number}</span>
                        </div>

                        {/* Time */}
                        <div className="flex flex-col items-center justify-center px-4 py-2 bg-blue-50 rounded-lg border border-blue-200">
                          <Clock className="w-5 h-5 text-blue-600 mb-1" />
                          <span className="text-sm font-semibold text-blue-700">{appointment.appointment_time}</span>
                        </div>

                        {/* Patient Info */}
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <User className="w-4 h-4 text-gray-500" />
                            <h3 className="font-semibold text-gray-900 text-lg">{appointment.patient_name}</h3>
                            <span className="text-sm text-gray-500">
                              ({appointment.patient_age}y, {appointment.patient_gender})
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span>
                              <span className="font-medium">Reg:</span> {appointment.patient_registration_number}
                            </span>
                            <span>
                              <span className="font-medium">Type:</span> {appointment.appointment_type}
                            </span>
                            {appointment.chief_complaint && (
                              <span>
                                <span className="font-medium">Complaint:</span> {appointment.chief_complaint}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Start Button */}
                      <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all shadow-md group-hover:shadow-lg">
                        <Stethoscope className="w-5 h-5" />
                        Start Consultation
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No appointments found</p>
                </div>
              )}
            </div>
          )}

          {/* Patients Tab */}
          {activeTab === 'patients' && (
            <div className="space-y-4">
              {filteredPatients.length > 0 ? (
                filteredPatients.map((patient) => (
                  <div
                    key={patient.patient_id}
                    onClick={() => handleSelectPatient(patient)}
                    className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md hover:border-cyan-300 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {/* Patient Avatar */}
                        <div className="w-16 h-16 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-full flex items-center justify-center">
                          <User className="w-8 h-8 text-cyan-600" />
                        </div>

                        {/* Patient Info */}
                        <div>
                          <h3 className="font-semibold text-gray-900 text-lg mb-1">{patient.full_name}</h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span>
                              <span className="font-medium">Age:</span> {patient.age}y
                            </span>
                            <span>
                              <span className="font-medium">Gender:</span> {patient.gender}
                            </span>
                            <span>
                              <span className="font-medium">Reg:</span> {patient.registration_number}
                            </span>
                            <span>
                              <span className="font-medium">Last Visit:</span> {patient.last_visit}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Select Button */}
                      <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all shadow-md group-hover:shadow-lg">
                        Select Patient
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No patients found</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
