import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Users,
  Search,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Filter,
  Eye,
  FileText,
  Activity,
  AlertCircle
} from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'

// Mock data - will be fetched from Receptionist app via backend
const mockPatients = [
  {
    id: 1,
    registration_number: 'REG001',
    full_name: 'John Doe',
    age: 45,
    gender: 'Male',
    date_of_birth: '1980-03-15',
    phone_number: '9876543210',
    email: 'john.doe@email.com',
    address: '123 Main Street, City',
    blood_group: 'O+',
    registration_date: '2025-01-15',
    total_consultations: 5,
    last_visit: '2025-10-24',
  },
  {
    id: 2,
    registration_number: 'REG002',
    full_name: 'Jane Smith',
    age: 32,
    gender: 'Female',
    date_of_birth: '1993-07-22',
    phone_number: '9876543211',
    email: 'jane.smith@email.com',
    address: '456 Park Avenue, City',
    blood_group: 'A+',
    registration_date: '2025-02-10',
    total_consultations: 3,
    last_visit: '2025-10-24',
  },
  {
    id: 3,
    registration_number: 'REG003',
    full_name: 'Robert Johnson',
    age: 58,
    gender: 'Male',
    date_of_birth: '1967-11-08',
    phone_number: '9876543212',
    email: 'robert.j@email.com',
    address: '789 Oak Street, City',
    blood_group: 'B+',
    registration_date: '2024-12-05',
    total_consultations: 8,
    last_visit: '2025-10-25',
  },
  {
    id: 4,
    registration_number: 'REG004',
    full_name: 'Emily Davis',
    age: 28,
    gender: 'Female',
    date_of_birth: '1997-04-18',
    phone_number: '9876543213',
    email: 'emily.davis@email.com',
    address: '321 Elm Street, City',
    blood_group: 'AB+',
    registration_date: '2025-03-20',
    total_consultations: 2,
    last_visit: '2025-10-25',
  },
  {
    id: 5,
    registration_number: 'REG005',
    full_name: 'Michael Brown',
    age: 65,
    gender: 'Male',
    date_of_birth: '1960-09-30',
    phone_number: '9876543214',
    email: 'michael.b@email.com',
    address: '654 Pine Avenue, City',
    blood_group: 'O-',
    registration_date: '2024-11-10',
    total_consultations: 12,
    last_visit: '2025-10-23',
  },
]

export default function DoctorPatients() {
  const [collapsed, setCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [genderFilter, setGenderFilter] = useState('All')
  const [selectedPatient, setSelectedPatient] = useState(null)
  const navigate = useNavigate()

  // Filter patients
  const filteredPatients = mockPatients.filter((patient) => {
    const matchesSearch =
      patient.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.registration_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phone_number.includes(searchQuery)

    const matchesGender = genderFilter === 'All' || patient.gender === genderFilter

    return matchesSearch && matchesGender
  })

  // Handle view patient details
  const handleViewDetails = (patient) => {
    navigate(`/doctor/patients/${patient.id}`, { state: { patient } })
  }

  // Stats
  const stats = {
    total: mockPatients.length,
    male: mockPatients.filter((p) => p.gender === 'Male').length,
    female: mockPatients.filter((p) => p.gender === 'Female').length,
    newThisMonth: mockPatients.filter((p) => p.registration_date >= '2025-10-01').length,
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
              <Users className="w-7 h-7 text-cyan-600" />
              Patients Directory
            </h1>
            <p className="text-gray-600">View registered patient records and history</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Patients</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-cyan-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Male</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.male}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Female</p>
                  <p className="text-2xl font-bold text-pink-600">{stats.female}</p>
                </div>
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                  <User className="w-6 h-6 text-pink-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">New This Month</p>
                  <p className="text-2xl font-bold text-green-600">{stats.newThisMonth}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-green-600" />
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
                    placeholder="Search by name, registration number, or phone..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                  />
                </div>
              </div>

              {/* Gender Filter */}
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-600" />
                <select
                  value={genderFilter}
                  onChange={(e) => setGenderFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                >
                  <option value="All">All Genders</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Patients Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {filteredPatients.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Patient
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Contact
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Blood Group
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Consultations
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Last Visit
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredPatients.map((patient) => (
                      <tr key={patient.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
                              <User className="w-5 h-5 text-cyan-600" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{patient.full_name}</p>
                              <p className="text-sm text-gray-500">
                                {patient.registration_number} • {patient.age}y, {patient.gender}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-1 text-sm">
                            <div className="flex items-center gap-2 text-gray-600">
                              <Phone className="w-4 h-4" />
                              <span>{patient.phone_number}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                              <Mail className="w-4 h-4" />
                              <span className="truncate max-w-[200px]">{patient.email}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                            {patient.blood_group}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Activity className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-900 font-medium">{patient.total_consultations}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar className="w-4 h-4" />
                            <span>{patient.last_visit}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleViewDetails(patient)}
                            className="flex items-center gap-2 px-3 py-2 text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                            <span className="text-sm font-medium">View</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No patients found</p>
                <p className="text-gray-400 text-sm">Try adjusting your search or filters</p>
              </div>
            )}
          </div>

          {/* Info Note */}
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Read-Only Access</p>
              <p>
                Patient records are managed by the Reception team. You can view patient history and details here.
                New patient registration is done through the Reception module.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
