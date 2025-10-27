import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Activity,
  FileText,
  AlertCircle,
  Pill,
  Stethoscope,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye
} from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'

// Mock consultation history - will be fetched from backend
const mockConsultationHistory = [
  {
    consultation_id: 'CONS202510250001',
    consultation_date: '2025-10-25',
    consultation_time: '09:45 AM',
    chief_complaint: 'Fever and headache',
    diagnosis: 'Viral Fever',
    prescriptions: [
      { medicine: 'Paracetamol 500mg', dosage: '1-1-1', duration: '3 days' },
      { medicine: 'Antihistamine', dosage: '0-0-1', duration: '3 days' },
    ],
    notes: 'Drink plenty of fluids. Complete rest.',
    follow_up_date: '2025-10-28',
    doctor_name: 'Dr. Smith',
  },
  {
    consultation_id: 'CONS202510200001',
    consultation_date: '2025-10-20',
    consultation_time: '02:30 PM',
    chief_complaint: 'Body ache',
    diagnosis: 'Muscle strain',
    prescriptions: [
      { medicine: 'Ibuprofen 400mg', dosage: '1-1-1', duration: '5 days' },
      { medicine: 'Muscle relaxant', dosage: '0-0-1', duration: '3 days' },
    ],
    notes: 'Apply hot compress. Avoid strenuous activities.',
    follow_up_date: null,
    doctor_name: 'Dr. Smith',
  },
  {
    consultation_id: 'CONS202510150002',
    consultation_date: '2025-10-15',
    consultation_time: '11:20 AM',
    chief_complaint: 'Cough and cold',
    diagnosis: 'Upper respiratory tract infection',
    prescriptions: [
      { medicine: 'Azithromycin 500mg', dosage: '1-0-0', duration: '3 days' },
      { medicine: 'Cough syrup', dosage: '2TSP-0-2TSP', duration: '5 days' },
      { medicine: 'Vitamin C', dosage: '1-0-0', duration: '7 days' },
    ],
    notes: 'Avoid cold drinks. Steam inhalation twice daily.',
    follow_up_date: '2025-10-20',
    doctor_name: 'Dr. Smith',
  },
]

export default function PatientDetail() {
  const [collapsed, setCollapsed] = useState(false)
  const [expandedConsultation, setExpandedConsultation] = useState(null)
  const location = useLocation()
  const navigate = useNavigate()
  const patient = location.state?.patient

  if (!patient) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Patient not found</p>
          <button
            onClick={() => navigate('/doctor/patients')}
            className="mt-4 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700"
          >
            Back to Patients
          </button>
        </div>
      </div>
    )
  }

  // Toggle consultation details
  const toggleConsultation = (consultationId) => {
    if (expandedConsultation === consultationId) {
      setExpandedConsultation(null)
    } else {
      setExpandedConsultation(consultationId)
    }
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
              onClick={() => navigate('/doctor/patients')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Patients</span>
            </button>
            <h1 className="text-2xl font-bold text-gray-900">Patient Details</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Patient Profile Card - Sticky */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-24">
                <div className="text-center mb-6">
                  <div className="w-24 h-24 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-12 h-12 text-cyan-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">{patient.full_name}</h2>
                  <p className="text-gray-600">{patient.registration_number}</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Demographics</h3>
                    <div className="space-y-2 text-sm">
                      <p className="text-gray-900">
                        <span className="font-medium">Age:</span> {patient.age} years
                      </p>
                      <p className="text-gray-900">
                        <span className="font-medium">Gender:</span> {patient.gender}
                      </p>
                      <p className="text-gray-900">
                        <span className="font-medium">DOB:</span> {patient.date_of_birth}
                      </p>
                      <p className="text-gray-900">
                        <span className="font-medium">Blood Group:</span>{' '}
                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">
                          {patient.blood_group}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Contact</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span>{patient.phone_number}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Mail className="w-4 h-4" />
                        <span className="break-all">{patient.email}</span>
                      </div>
                      <div className="flex items-start gap-2 text-gray-600">
                        <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                        <span>{patient.address}</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Registration</h3>
                    <div className="space-y-2 text-sm">
                      <p className="text-gray-900">
                        <span className="font-medium">Date:</span> {patient.registration_date}
                      </p>
                      <p className="text-gray-900">
                        <span className="font-medium">Last Visit:</span> {patient.last_visit}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Consultation History */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-cyan-600" />
                  Consultation History
                </h2>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex-1 bg-cyan-50 rounded-lg p-4 border border-cyan-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center">
                        <Activity className="w-5 h-5 text-cyan-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total Consultations</p>
                        <p className="text-2xl font-bold text-cyan-600">{mockConsultationHistory.length}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Last Visit</p>
                        <p className="text-sm font-bold text-blue-600">{patient.last_visit}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Consultation List */}
                <div className="space-y-3">
                  {mockConsultationHistory.map((consultation) => (
                    <div
                      key={consultation.consultation_id}
                      className="border border-gray-200 rounded-lg overflow-hidden"
                    >
                      {/* Consultation Header */}
                      <div
                        onClick={() => toggleConsultation(consultation.consultation_id)}
                        className="p-4 bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-gray-900">{consultation.diagnosis}</h3>
                              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                                {consultation.doctor_name}
                              </span>
                            </div>

                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                <span>{consultation.consultation_date}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>{consultation.consultation_time}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Pill className="w-4 h-4" />
                                <span>{consultation.prescriptions.length} medicines</span>
                              </div>
                            </div>
                          </div>

                          <div className="ml-4">
                            {expandedConsultation === consultation.consultation_id ? (
                              <ChevronUp className="w-5 h-5 text-gray-400" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Expanded Details */}
                      {expandedConsultation === consultation.consultation_id && (
                        <div className="p-4 border-t border-gray-200 bg-white">
                          <div className="space-y-4">
                            {/* Chief Complaint */}
                            <div>
                              <h4 className="text-sm font-medium text-gray-500 mb-1">Chief Complaint</h4>
                              <p className="text-sm text-gray-900">{consultation.chief_complaint}</p>
                            </div>

                            {/* Diagnosis */}
                            <div>
                              <h4 className="text-sm font-medium text-gray-500 mb-1">Diagnosis</h4>
                              <p className="text-sm font-semibold text-gray-900">{consultation.diagnosis}</p>
                            </div>

                            {/* Prescriptions */}
                            <div>
                              <h4 className="text-sm font-medium text-gray-500 mb-2">Prescriptions</h4>
                              <div className="space-y-2">
                                {consultation.prescriptions.map((prescription, index) => (
                                  <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                                    <div className="flex items-start justify-between">
                                      <div className="flex-1">
                                        <p className="font-medium text-gray-900 text-sm">{prescription.medicine}</p>
                                        <div className="flex items-center gap-4 mt-1 text-xs text-gray-600">
                                          <span>Dosage: {prescription.dosage}</span>
                                          <span>Duration: {prescription.duration}</span>
                                        </div>
                                      </div>
                                      <Pill className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-1" />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Notes */}
                            <div>
                              <h4 className="text-sm font-medium text-gray-500 mb-1">Notes & Instructions</h4>
                              <p className="text-sm text-gray-900">{consultation.notes}</p>
                            </div>

                            {/* Follow-up */}
                            {consultation.follow_up_date && (
                              <div>
                                <h4 className="text-sm font-medium text-gray-500 mb-1">Follow-up Date</h4>
                                <div className="flex items-center gap-2 text-sm text-cyan-600">
                                  <Calendar className="w-4 h-4" />
                                  <span className="font-medium">{consultation.follow_up_date}</span>
                                </div>
                              </div>
                            )}

                            {/* Consultation ID */}
                            <div className="pt-2 border-t">
                              <p className="text-xs text-gray-500">
                                Consultation ID: {consultation.consultation_id}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Empty State */}
                {mockConsultationHistory.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p>No consultation history found</p>
                    <p className="text-sm text-gray-400 mt-2">
                      This patient has no recorded consultations
                    </p>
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
