import { useState } from 'react'
import { Search, Eye, Calendar, FileText, AlertCircle } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'

export default function SearchPatient() {
  const [collapsed, setCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [selectedPatient, setSelectedPatient] = useState(null)

  // Mock patient database
  const mockPatients = [
    { 
      id: 'P00001', name: 'Raj Kumar', age: 45, gender: 'M', phone: '9876543210', 
      bloodGroup: 'O+', address: '123 MG Road, Bangalore', 
      registrationStatus: 'Active', regExpiry: '2025-12-15',
      lastVisit: '2025-10-15', totalVisits: 12
    },
    { 
      id: 'P00002', name: 'Priya Sharma', age: 32, gender: 'F', phone: '9876543211', 
      bloodGroup: 'A+', address: '456 Park Street, Mumbai',
      registrationStatus: 'Active', regExpiry: '2025-11-20',
      lastVisit: '2025-10-20', totalVisits: 8
    },
    { 
      id: 'P00003', name: 'Amit Patel', age: 28, gender: 'M', phone: '9876543212', 
      bloodGroup: 'B+', address: '789 Gandhi Nagar, Delhi',
      registrationStatus: 'Expired', regExpiry: '2025-09-10',
      lastVisit: '2025-09-05', totalVisits: 5
    },
  ]

  const handleSearch = () => {
    if (searchQuery.length >= 3) {
      const results = mockPatients.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.phone.includes(searchQuery)
      )
      setSearchResults(results)
      setSelectedPatient(null)
    }
  }

  const selectPatient = (patient) => {
    setSelectedPatient(patient)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="receptionist" />
      
      <div className={`transition-all duration-300 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <TopNav collapsed={collapsed} role="receptionist" />
        
        <div className="pt-16 p-6">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Search className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Search Patient</h1>
                <p className="text-gray-600">Find patient records quickly</p>
              </div>
            </div>
          </div>

          {/* Search Box */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6 mb-6">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Search by Patient ID, Name, or Phone Number"
                />
              </div>
              <button
                onClick={handleSearch}
                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
              >
                Search
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">Enter at least 3 characters to search</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Search Results */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-900 mb-4">Search Results ({searchResults.length})</h3>
                
                {searchResults.length === 0 && (
                  <div className="text-center py-8">
                    <Search className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-500 text-sm">No results yet</p>
                    <p className="text-gray-400 text-xs">Start searching for patients</p>
                  </div>
                )}

                <div className="space-y-2">
                  {searchResults.map(patient => (
                    <button
                      key={patient.id}
                      onClick={() => selectPatient(patient)}
                      className={`w-full text-left p-3 rounded-lg border transition-colors ${
                        selectedPatient?.id === patient.id 
                          ? 'bg-blue-50 border-blue-300' 
                          : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      <p className="font-medium text-gray-900">{patient.name}</p>
                      <p className="text-xs text-gray-500">{patient.id} • {patient.phone}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Patient Details */}
            <div className="lg:col-span-2">
              {selectedPatient ? (
                <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedPatient.name}</h2>
                      <p className="text-gray-600">{selectedPatient.id}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      selectedPatient.registrationStatus === 'Active' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {selectedPatient.registrationStatus}
                    </span>
                  </div>

                  {/* Personal Info */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-3">Personal Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Age</p>
                        <p className="font-medium text-gray-900">{selectedPatient.age} years</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Gender</p>
                        <p className="font-medium text-gray-900">{selectedPatient.gender === 'M' ? 'Male' : 'Female'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Blood Group</p>
                        <p className="font-medium text-red-600">{selectedPatient.bloodGroup}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Phone</p>
                        <p className="font-medium text-gray-900">{selectedPatient.phone}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-sm text-gray-500">Address</p>
                        <p className="font-medium text-gray-900">{selectedPatient.address}</p>
                      </div>
                    </div>
                  </div>

                  {/* Registration Info */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-3">Registration Details</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Expiry Date</p>
                        <p className="font-medium text-gray-900">{selectedPatient.regExpiry}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Last Visit</p>
                        <p className="font-medium text-gray-900">{selectedPatient.lastVisit}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Total Visits</p>
                        <p className="font-medium text-gray-900">{selectedPatient.totalVisits} visits</p>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100">
                      <Calendar className="w-4 h-4" />
                      Book Appointment
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100">
                      <FileText className="w-4 h-4" />
                      View History
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow border border-gray-200 p-12 text-center">
                  <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium">No patient selected</p>
                  <p className="text-gray-400 text-sm">Search and select a patient to view details</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
