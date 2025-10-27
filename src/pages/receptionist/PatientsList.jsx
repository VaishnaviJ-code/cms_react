import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users, Search, Filter, Eye, Calendar, UserPlus, ChevronDown, Loader2 } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'

import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000/api/receptionist',
  headers: {
    'Content-Type': 'application/json',
  },
})

const fetchAllPatients = async (api) => {
  let url = '/patients/?page_size=1000';  // Start with a large page size for efficiency
  let allPatients = [];
  while (url) {
    const response = await api.get(url);
    const results = response.data.results || response.data || [];
    allPatients = allPatients.concat(results);
    url = response.data.next;  // Follow next page URL or stop if null
  }
  return allPatients;
};


export default function PatientsList() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [genderFilter, setGenderFilter] = useState('All')
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [nextUrl, setNextUrl] = useState(null);
  const [prevUrl, setPrevUrl] = useState(null);
  
  // ✅ API state
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)

  // ✅ Fetch patients on mount
  useEffect(() => {
    fetchPatients()
  }, [])

  const fetchPatients = async (pageUrl = '/patients/?page=1&page_size=20') => {
  try {
    setLoading(true);
    const response = await api.get(pageUrl);
    setPatients(response.data.results || []);
    setNextUrl(response.data.next);
    setPrevUrl(response.data.previous);
    setTotalPages(Math.ceil(response.data.count / 20));  // Assuming page_size=20
    setLoading(false);
  } catch (error) {
    console.error('Error fetching patients:', error);
    setLoading(false);
  }
};


  const filteredPatients = patients.filter(patient => {
    const matchesSearch = 
      patient.patient_reg_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phone_number?.includes(searchQuery)
    
    const matchesStatus = statusFilter === 'All' || 
      (statusFilter === 'Active' && patient.registration_status === 'Active') ||
      (statusFilter === 'Inactive' && patient.registration_status !== 'Active')
    
    const matchesGender = genderFilter === 'All' || patient.gender === genderFilter
    
    return matchesSearch && matchesStatus && matchesGender
  })

  const getStatusColor = (status) => {
    return status === 'Active' 
      ? 'bg-green-100 text-green-700 border-green-200' 
      : 'bg-gray-100 text-gray-700 border-gray-200'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="receptionist" />
      
      <TopNav collapsed={collapsed} role="receptionist" />
      
      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">Patients List</h1>
                    <p className="text-gray-600">Manage and view all registered patients</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => navigate('/receptionist/register-patient')}
                className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
              >
                <UserPlus className="w-4 h-4" />
                Register New Patient
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Patients</p>
                  <p className="text-2xl font-bold text-gray-900">{patients.length}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Active Patients</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {patients.filter(p => p.registration_status === 'Active').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Male Patients</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {patients.filter(p => p.gender === 'M').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Female Patients</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {patients.filter(p => p.gender === 'F').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-pink-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search Bar */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Search by Patient ID, Name, or Phone..."
                  />
                </div>
              </div>

              {/* Status Filter */}
              <div className="w-full md:w-48">
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                  >
                    <option value="All">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Expired">Expired</option>
                    <option value="Not Registered">Not Registered</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Gender Filter */}
              <div className="w-full md:w-48">
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    value={genderFilter}
                    onChange={(e) => setGenderFilter(e.target.value)}
                    className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                  >
                    <option value="All">All Gender</option>
                    <option value="M">Male</option>
                    <option value="F">Female</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Results Count */}
            <div className="mt-3 pt-3 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Showing <span className="font-semibold text-gray-900">{filteredPatients.length}</span> of{' '}
                <span className="font-semibold text-gray-900">{patients.length}</span> patients
              </p>
            </div>
          </div>

          {/* Patients Table */}
          <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Patient ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Full Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Age / Gender
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Blood Group
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Phone Number
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last Visit
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {loading ? (
                    <tr>
                      <td colSpan="8" className="px-6 py-8 text-center text-gray-500">
                        <div className="flex items-center justify-center gap-2">
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Loading patients...</span>
                        </div>
                      </td>
                    </tr>
                  ) : filteredPatients.length === 0 ? (
                    <tr>
                      <td colSpan="8">
                        <div className="text-center py-12">
                          <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                          <h3 className="text-lg font-medium text-gray-900 mb-2">No patients found</h3>
                          <p className="text-gray-500 mb-4">
                            {searchQuery ? `No patients match "${searchQuery}"` : 'No patients registered yet'}
                          </p>
                          <button
                            onClick={() => navigate('/receptionist/register-patient')}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                          >
                            <UserPlus className="w-4 h-4" />
                            Register First Patient
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredPatients.map(patient => (
                      <tr
                        key={patient.id}
                        onClick={() => navigate(`/receptionist/patients/${patient.id}`)}
                        className="hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        <td className="px-6 py-4">
                          <span className="font-medium text-blue-600">{patient.patient_reg_number}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                              <span className="text-white font-semibold text-sm">
                                {patient.full_name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <span className="font-medium text-gray-900">{patient.full_name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-gray-900">{patient.age} years / {patient.gender === 'M' ? 'Male' : 'Female'}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-sm font-medium">
                            {patient.blood_group}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-gray-900">{patient.phone_number}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-gray-900">{patient.last_visit || 'N/A'}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(patient.registration_status)}`}>
                            {patient.registration_status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                navigate(`/receptionist/patients/${patient.id}`)
                              }}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                navigate(`/receptionist/book-appointment`, { state: { patient } })
                              }}
                              className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                              title="Book Appointment"
                            >
                              <Calendar className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination (optional for future) */}
          <div className="mt-6 flex items-center justify-between">
            <button 
              onClick={() => prevUrl && fetchPatients(prevUrl)}
              disabled={!prevUrl}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span>Page {currentPage} of {totalPages}</span>
            <button 
              onClick={() => nextUrl && fetchPatients(nextUrl)}
              disabled={!nextUrl}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
