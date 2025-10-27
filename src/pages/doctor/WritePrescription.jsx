import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Pill,
  Search,
  User,
  Plus,
  X,
  Save,
  Printer,
  ArrowLeft,
  AlertCircle,
  Calendar,
  CheckCircle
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
  },
  {
    id: 2,
    registration_number: 'REG002',
    full_name: 'Jane Smith',
    age: 32,
    gender: 'Female',
    phone_number: '9876543211',
  },
  {
    id: 3,
    registration_number: 'REG003',
    full_name: 'Robert Johnson',
    age: 58,
    gender: 'Male',
    phone_number: '9876543212',
  },
]

export default function WritePrescription() {
  const [collapsed, setCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [diagnosis, setDiagnosis] = useState('')
  const [notes, setNotes] = useState('')
  const [prescriptions, setPrescriptions] = useState([
    { medicine: '', dosage: '', duration: '', instructions: '' },
  ])
  const [successMessage, setSuccessMessage] = useState(false)
  const navigate = useNavigate()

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

  // Add prescription row
  const handleAddPrescription = () => {
    setPrescriptions([...prescriptions, { medicine: '', dosage: '', duration: '', instructions: '' }])
  }

  // Remove prescription row
  const handleRemovePrescription = (index) => {
    const updated = prescriptions.filter((_, i) => i !== index)
    setPrescriptions(updated)
  }

  // Update prescription field
  const handlePrescriptionChange = (index, field, value) => {
    const updated = [...prescriptions]
    updated[index][field] = value
    setPrescriptions(updated)
  }

  // Save prescription
  const handleSave = () => {
    if (!selectedPatient) {
      alert('Please select a patient')
      return
    }

    if (!diagnosis.trim()) {
      alert('Please enter diagnosis')
      return
    }

    const validPrescriptions = prescriptions.filter((p) => p.medicine.trim() !== '')

    if (validPrescriptions.length === 0) {
      alert('Please add at least one medicine')
      return
    }

    // TODO: Send to backend
    console.log({
      patient: selectedPatient,
      diagnosis,
      notes,
      prescriptions: validPrescriptions,
    })

    // Show success message
    setSuccessMessage(true)
    setTimeout(() => {
      navigate('/doctor/dashboard')
    }, 2000)
  }

  // Print prescription
  const handlePrint = () => {
    alert('Print functionality will be implemented')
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
              <Pill className="w-7 h-7 text-cyan-600" />
              Write Prescription
            </h1>
            <p className="text-gray-600">Create standalone prescription for patients</p>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <p className="text-green-800 font-medium">Prescription saved successfully!</p>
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
                    <div className="text-sm text-gray-700">
                      <p>Age: {selectedPatient.age}y • Gender: {selectedPatient.gender}</p>
                      <p>Phone: {selectedPatient.phone_number}</p>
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

            {/* Prescription Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Prescription Details</h2>

                {selectedPatient ? (
                  <div className="space-y-6">
                    {/* Diagnosis */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Diagnosis <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={diagnosis}
                        onChange={(e) => setDiagnosis(e.target.value)}
                        placeholder="Enter diagnosis..."
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                      />
                    </div>

                    {/* Prescriptions */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <label className="block text-sm font-medium text-gray-700">
                          Medicines <span className="text-red-500">*</span>
                        </label>
                        <button
                          onClick={handleAddPrescription}
                          className="flex items-center gap-2 text-sm text-cyan-600 hover:text-cyan-700 font-medium"
                        >
                          <Plus className="w-4 h-4" />
                          Add Medicine
                        </button>
                      </div>

                      <div className="space-y-3">
                        {prescriptions.map((prescription, index) => (
                          <div key={index} className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-start justify-between mb-3">
                              <span className="text-sm font-medium text-gray-700">Medicine {index + 1}</span>
                              {prescriptions.length > 1 && (
                                <button
                                  onClick={() => handleRemovePrescription(index)}
                                  className="text-red-500 hover:text-red-700"
                                >
                                  <X className="w-5 h-5" />
                                </button>
                              )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <div className="md:col-span-2">
                                <input
                                  type="text"
                                  placeholder="Medicine name"
                                  value={prescription.medicine}
                                  onChange={(e) =>
                                    handlePrescriptionChange(index, 'medicine', e.target.value)
                                  }
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-sm"
                                />
                              </div>

                              <input
                                type="text"
                                placeholder="Dosage (e.g., 1-1-1)"
                                value={prescription.dosage}
                                onChange={(e) =>
                                  handlePrescriptionChange(index, 'dosage', e.target.value)
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-sm"
                              />

                              <input
                                type="text"
                                placeholder="Duration (e.g., 5 days)"
                                value={prescription.duration}
                                onChange={(e) =>
                                  handlePrescriptionChange(index, 'duration', e.target.value)
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-sm"
                              />

                              <div className="md:col-span-2">
                                <input
                                  type="text"
                                  placeholder="Special instructions (optional)"
                                  value={prescription.instructions}
                                  onChange={(e) =>
                                    handlePrescriptionChange(index, 'instructions', e.target.value)
                                  }
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-sm"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Additional Notes
                      </label>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Additional instructions or notes..."
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none resize-none"
                      />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t">
                      <button
                        onClick={() => navigate('/doctor/dashboard')}
                        className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handlePrint}
                        className="flex items-center gap-2 px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                      >
                        <Printer className="w-4 h-4" />
                        Print
                      </button>
                      <button
                        onClick={handleSave}
                        className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all shadow-md"
                      >
                        <Save className="w-4 h-4" />
                        Save Prescription
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-400">
                    <AlertCircle className="w-12 h-12 mx-auto mb-4" />
                    <p>Select a patient to create prescription</p>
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
