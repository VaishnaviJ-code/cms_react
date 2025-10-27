import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FileText,
  Search,
  Calendar,
  User,
  Filter,
  Eye,
  Printer,
  Download,
  Clock,
  Pill,
  Stethoscope,
  ChevronRight
} from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'

// Mock data for consultation history
const mockConsultations = [
  {
    consultation_id: 'CONS202510250001',
    consultation_date: '2025-10-25',
    consultation_time: '09:45 AM',
    patient_name: 'Robert Johnson',
    patient_age: 58,
    patient_gender: 'Male',
    patient_registration_number: 'REG003',
    chief_complaint: 'Back pain',
    diagnosis: 'Lumbar muscle strain',
    prescriptions: [
      { medicine: 'Ibuprofen 400mg', dosage: '1-1-1', duration: '5 days' },
      { medicine: 'Muscle relaxant', dosage: '0-0-1', duration: '3 days' },
    ],
    notes: 'Advised physiotherapy and rest',
    follow_up_date: '2025-11-01',
  },
  {
    consultation_id: 'CONS202510250002',
    consultation_date: '2025-10-25',
    consultation_time: '09:15 AM',
    patient_name: 'Emily Davis',
    patient_age: 28,
    patient_gender: 'Female',
    patient_registration_number: 'REG004',
    chief_complaint: 'Stomach pain',
    diagnosis: 'Gastritis',
    prescriptions: [
      { medicine: 'Omeprazole 20mg', dosage: '1-0-0', duration: '7 days' },
      { medicine: 'Antacid syrup', dosage: '2TSP after meals', duration: '5 days' },
    ],
    notes: 'Avoid spicy food. Follow bland diet.',
    follow_up_date: null,
  },
  {
    consultation_id: 'CONS202510240001',
    consultation_date: '2025-10-24',
    consultation_time: '02:30 PM',
    patient_name: 'John Doe',
    patient_age: 45,
    patient_gender: 'Male',
    patient_registration_number: 'REG001',
    chief_complaint: 'Fever and headache',
    diagnosis: 'Viral Fever',
    prescriptions: [
      { medicine: 'Paracetamol 500mg', dosage: '1-1-1', duration: '3 days' },
      { medicine: 'Antihistamine', dosage: '0-0-1', duration: '3 days' },
    ],
    notes: 'Drink plenty of fluids. Complete rest.',
    follow_up_date: '2025-10-27',
  },
  {
    consultation_id: 'CONS202510240002',
    consultation_date: '2025-10-24',
    consultation_time: '11:20 AM',
    patient_name: 'Jane Smith',
    patient_age: 32,
    patient_gender: 'Female',
    patient_registration_number: 'REG002',
    chief_complaint: 'Persistent cough',
    diagnosis: 'Bronchitis',
    prescriptions: [
      { medicine: 'Azithromycin 500mg', dosage: '1-0-0', duration: '3 days' },
      { medicine: 'Cough syrup', dosage: '2TSP-0-2TSP', duration: '5 days' },
    ],
    notes: 'Avoid cold drinks. Steam inhalation twice daily.',
    follow_up_date: '2025-10-29',
  },
  {
    consultation_id: 'CONS202510230001',
    consultation_date: '2025-10-23',
    consultation_time: '04:15 PM',
    patient_name: 'Michael Brown',
    patient_age: 65,
    patient_gender: 'Male',
    patient_registration_number: 'REG005',
    chief_complaint: 'Diabetes follow-up',
    diagnosis: 'Type 2 Diabetes Mellitus (controlled)',
    prescriptions: [
      { medicine: 'Metformin 500mg', dosage: '1-0-1', duration: '30 days' },
      { medicine: 'Glimepiride 2mg', dosage: '1-0-0', duration: '30 days' },
    ],
    notes: 'Blood sugar levels stable. Continue medication. Regular exercise.',
    follow_up_date: '2025-11-23',
  },
]

export default function ConsultationHistory() {
  const [collapsed, setCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [dateFilter, setDateFilter] = useState('All')
  const [selectedConsultation, setSelectedConsultation] = useState(null)
  const navigate = useNavigate()

  // Filter consultations
  const filteredConsultations = mockConsultations.filter((consultation) => {
    const matchesSearch =
      consultation.patient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      consultation.consultation_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      consultation.diagnosis.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesDate =
      dateFilter === 'All' ||
      (dateFilter === 'Today' && consultation.consultation_date === '2025-10-25') ||
      (dateFilter === 'Yesterday' && consultation.consultation_date === '2025-10-24') ||
      (dateFilter === 'This Week' && consultation.consultation_date >= '2025-10-20')

    return matchesSearch && matchesDate
  })

  // Handle view details
  const handleViewDetails = (consultation) => {
    setSelectedConsultation(consultation)
  }

  // Handle print
  const handlePrint = (consultation) => {
    alert(`Printing consultation: ${consultation.consultation_id}`)
    // Implement print logic
  }

  // Stats
  const stats = {
    today: mockConsultations.filter((c) => c.consultation_date === '2025-10-25').length,
    thisWeek: mockConsultations.filter((c) => c.consultation_date >= '2025-10-20').length,
    total: mockConsultations.length,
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
              <FileText className="w-7 h-7 text-cyan-600" />
              Consultation History
            </h1>
            <p className="text-gray-600">View and manage past consultations and prescriptions</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Today</p>
                  <p className="text-2xl font-bold text-cyan-600">{stats.today}</p>
                </div>
                <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-cyan-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">This Week</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.thisWeek}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Stethoscope className="w-6 h-6 text-gray-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by patient name, consultation ID, or diagnosis..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                  />
                </div>
              </div>

              {/* Date Filter */}
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-600" />
                <select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                >
                  <option value="All">All Time</option>
                  <option value="Today">Today</option>
                  <option value="Yesterday">Yesterday</option>
                  <option value="This Week">This Week</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Consultations List */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {filteredConsultations.length > 0 ? (
                  <div className="divide-y divide-gray-200">
                    {filteredConsultations.map((consultation) => (
                      <div
                        key={consultation.consultation_id}
                        className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer ${
                          selectedConsultation?.consultation_id === consultation.consultation_id
                            ? 'bg-cyan-50 border-l-4 border-l-cyan-600'
                            : ''
                        }`}
                        onClick={() => handleViewDetails(consultation)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-gray-900">{consultation.patient_name}</h3>
                              <span className="text-xs text-gray-500">
                                {consultation.patient_age}y, {consultation.patient_gender}
                              </span>
                            </div>

                            <div className="space-y-1 text-sm text-gray-600 mb-2">
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                <span>
                                  {consultation.consultation_date} at {consultation.consultation_time}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Stethoscope className="w-4 h-4" />
                                <span className="font-medium text-gray-900">{consultation.diagnosis}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Pill className="w-4 h-4" />
                                <span>{consultation.prescriptions.length} medicines prescribed</span>
                              </div>
                            </div>

                            <p className="text-xs text-gray-500">ID: {consultation.consultation_id}</p>
                          </div>

                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg">No consultations found</p>
                    <p className="text-gray-400 text-sm">Try adjusting your search or filters</p>
                  </div>
                )}
              </div>
            </div>

            {/* Details Panel */}
            <div className="lg:col-span-1">
              {selectedConsultation ? (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-24">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-gray-900">Consultation Details</h2>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handlePrint(selectedConsultation)}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Print"
                      >
                        <Printer className="w-5 h-5" />
                      </button>
                      <button
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Download"
                      >
                        <Download className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {/* Patient Info */}
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-2">Patient Information</h3>
                      <div className="space-y-1 text-sm">
                        <p className="font-semibold text-gray-900">{selectedConsultation.patient_name}</p>
                        <p className="text-gray-600">
                          {selectedConsultation.patient_age}y, {selectedConsultation.patient_gender}
                        </p>
                        <p className="text-gray-600">Reg: {selectedConsultation.patient_registration_number}</p>
                      </div>
                    </div>

                    {/* Consultation Info */}
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-2">Consultation</h3>
                      <div className="space-y-1 text-sm">
                        <p className="text-gray-600">
                          Date: {selectedConsultation.consultation_date} at {selectedConsultation.consultation_time}
                        </p>
                        <p className="text-gray-600">ID: {selectedConsultation.consultation_id}</p>
                      </div>
                    </div>

                    {/* Chief Complaint */}
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-2">Chief Complaint</h3>
                      <p className="text-sm text-gray-900">{selectedConsultation.chief_complaint}</p>
                    </div>

                    {/* Diagnosis */}
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-2">Diagnosis</h3>
                      <p className="text-sm font-semibold text-gray-900">{selectedConsultation.diagnosis}</p>
                    </div>

                    {/* Prescriptions */}
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-2">Prescriptions</h3>
                      <div className="space-y-2">
                        {selectedConsultation.prescriptions.map((prescription, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded-lg text-sm">
                            <p className="font-medium text-gray-900">{prescription.medicine}</p>
                            <p className="text-gray-600">Dosage: {prescription.dosage}</p>
                            <p className="text-gray-600">Duration: {prescription.duration}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-2">Notes</h3>
                      <p className="text-sm text-gray-900">{selectedConsultation.notes}</p>
                    </div>

                    {/* Follow-up */}
                    {selectedConsultation.follow_up_date && (
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-2">Follow-up</h3>
                        <div className="flex items-center gap-2 text-sm text-cyan-600">
                          <Calendar className="w-4 h-4" />
                          <span>{selectedConsultation.follow_up_date}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center sticky top-24">
                  <Eye className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Select a consultation to view details</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
