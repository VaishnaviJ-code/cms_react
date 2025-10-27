import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, Phone, MapPin, User, Stethoscope, Clock, Edit, Loader2, Droplet } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'

import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000/api/receptionist',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add this helper function outside your component
async function fetchAllAppointments(api) {
  let url = '/appointments/?page_size=1000&ordering=-created_at';
  let allAppointments = [];
  while (url) {
    const response = await api.get(url);
    let results = response.data.results || response.data.data || [];
    allAppointments = allAppointments.concat(results);
    url = response.data.next; // DRF provides full next URL or null
  }
  return allAppointments;
}

// Mock patient data with history
const mockPatientDetails = {
  id: 1,
  patientId: 'P00001',
  fullName: 'Rajesh Kumar',
  dateOfBirth: '1978-05-15',
  age: 47,
  gender: 'M',
  bloodGroup: 'B+',
  phoneNumber: '9876543210',
  address: '123 MG Road, Bangalore, Karnataka - 560001',
  registrationDate: '2024-01-15',
  registrationStatus: 'Active',
  lastVisit: '2025-10-20',
  
  // Medical history
  appointments: [
    {
      id: 1,
      date: '2025-10-20',
      time: '10:00 AM',
      doctor: 'Dr. Arun Kumar',
      specialization: 'Cardiologist',
      reason: 'Regular checkup',
      status: 'Completed',
      tokenNumber: '045'
    },
    {
      id: 2,
      date: '2025-09-15',
      time: '02:30 PM',
      doctor: 'Dr. Meera Nair',
      specialization: 'Pediatrician',
      reason: 'Fever and cough',
      status: 'Completed',
      tokenNumber: '023'
    },
    {
      id: 3,
      date: '2025-08-10',
      time: '11:15 AM',
      doctor: 'Dr. Arun Kumar',
      specialization: 'Cardiologist',
      reason: 'Blood pressure check',
      status: 'Completed',
      tokenNumber: '037'
    },
    {
      id: 4,
      date: '2025-07-05',
      time: '04:00 PM',
      doctor: 'Dr. Ramesh Iyer',
      specialization: 'Orthopedic',
      reason: 'Knee pain consultation',
      status: 'Completed',
      tokenNumber: '012'
    },
  ],
  
  // Unique doctors visited
  doctorsVisited: [
    {
      name: 'Dr. Arun Kumar',
      specialization: 'Cardiologist',
      visitCount: 2,
      lastVisit: '2025-10-20'
    },
    {
      name: 'Dr. Meera Nair',
      specialization: 'Pediatrician',
      visitCount: 1,
      lastVisit: '2025-09-15'
    },
    {
      name: 'Dr. Ramesh Iyer',
      specialization: 'Orthopedic',
      visitCount: 1,
      lastVisit: '2025-07-05'
    },
  ]
}

export default function PatientDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const [patient, setPatient] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    fetchPatientDetails()
  }, [id])

  const fetchPatientDetails = async () => {
  try {
    setLoading(true)
    
    // ✅ Fetch patient data
    const response = await api.get(`/patients/${id}/`)
    console.log('Patient details:', response.data)
    
    // ✅ Map backend response to frontend format
    const patientData = {
      id: response.data.id,
      patientId: response.data.patient_reg_number,
      fullName: response.data.full_name,
      dateOfBirth: response.data.date_of_birth_formatted,
      gender: response.data.gender,
      bloodGroup: response.data.blood_group,
      phoneNumber: response.data.phone_number,
      address: response.data.address,
      registrationStatus: response.data.registration_status,
      registrationDate: response.data.created_at,
      lastVisit: response.data.last_visit || 'N/A',
      appointments: [],
      doctorsVisited: []
    }
    
    // ✅ Fetch ALL appointments and filter on frontend
    try {
      const allAppointments = await fetchAllAppointments(api);

      
      // ✅ Filter only this patient's appointments on the frontend
      const patientAppointments = allAppointments.filter(apt => {
        // Try both patient_id and patient field
        const aptPatientId = apt.patient_id || apt.patient
        return aptPatientId === parseInt(id)
      })
      
      console.log(`✅ Filtered ${patientAppointments.length} appointments for patient ID ${id}`)
      console.log('Patient appointments:', patientAppointments)
      
      // Map filtered appointments to frontend format
      patientData.appointments = patientAppointments.map(apt => ({
        id: apt.id,
        date: apt.appointment_date_formatted,
        time: apt.appointment_time_slot || 'N/A',
        doctor: apt.doctor_name || 'No doctor assigned',
        specialization: apt.doctor_specialization || 'N/A',
        reason: apt.reason || 'N/A',
        tokenNumber: apt.token_number,
        status: apt.status
      }))
      
      // Calculate unique doctors from patient's appointments
      const uniqueDoctors = {}
      patientAppointments.forEach(apt => {
        if (apt.doctor_name) {
          if (!uniqueDoctors[apt.doctor_name]) {
            uniqueDoctors[apt.doctor_name] = {
              name: apt.doctor_name,
              specialization: apt.doctor_specialization || 'N/A',
              visitCount: 0,
              lastVisit: null
            }
          }
          uniqueDoctors[apt.doctor_name].visitCount++
          if (!uniqueDoctors[apt.doctor_name].lastVisit || 
              new Date(apt.appointment_date) > new Date(uniqueDoctors[apt.doctor_name].lastVisit)) {
            uniqueDoctors[apt.doctor_name].lastVisit = apt.appointment_date_formatted
          }
        }
      })
      
      patientData.doctorsVisited = Object.values(uniqueDoctors)
      
      // Set last visit from most recent appointment
      if (patientAppointments.length > 0) {
        patientData.lastVisit = patientAppointments[0].appointment_date_formatted
      }
      
    } catch (appointmentError) {
      console.log('Could not fetch appointments:', appointmentError)
    }
    
    setPatient(patientData)
    setLoading(false)
    
  } catch (error) {
    console.error('Error fetching patient details:', error)
    setLoading(false)
  }
}

const calculateAge = (dateString) => {
  if (!dateString) return 0
  
  let birthDate
  
  // Check if date is in DD-MM-YYYY format
  if (dateString.includes('-') && dateString.split('-')[0].length === 2) {
    const [day, month, year] = dateString.split('-')
    birthDate = new Date(`${year}-${month}-${day}`)
  } else {
    // Assume YYYY-MM-DD format
    birthDate = new Date(dateString)
  }
  
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  
  return age
}



  const getStatusColor = (status) => {
    const colors = {
      'Active': 'bg-green-100 text-green-700 border-green-200',
      'Inactive': 'bg-gray-100 text-gray-700 border-gray-200',
      'Completed': 'bg-blue-100 text-blue-700 border-blue-200',
      'Cancelled': 'bg-red-100 text-red-700 border-red-200',
    }
    return colors[status] || 'bg-gray-100 text-gray-700 border-gray-200'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="receptionist" />
      
      <TopNav collapsed={collapsed} role="receptionist" />
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          <span className="ml-2">Loading patient details...</span>
        </div>
      ) : patient ? (
      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          {/* Back Button */}
          <button
            onClick={() => navigate('/receptionist/patients')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Patients</span>
          </button>

          {/* Patient Header Card */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6 mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-6">
                {/* Avatar */}
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <User className="w-12 h-12 text-white" />
                </div>

                {/* Patient Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-2xl font-bold text-gray-900">{patient.fullName}</h1>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(patient.registrationStatus)}`}>
                      {patient.registrationStatus}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mt-4">
                    <div>
                      <p className="text-gray-500">Patient ID</p>
                      <p className="font-semibold text-gray-900">{patient.patientId}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Age / Gender</p>
                      <p className="font-semibold text-gray-900">{calculateAge(patient.dateOfBirth)} years / {patient.gender === 'M' ? 'Male' : 'Female'}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Blood Group</p>
                      <p className="font-semibold text-gray-900">{patient.bloodGroup}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Last Visit</p>
                      <p className="font-semibold text-gray-900">{patient.lastVisit}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigate(`/receptionist/book-appointment`, { state: { patient } })}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                </button>
                <button 
                    onClick={() => navigate(`/receptionist/patients/${id}/edit`)}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200"
                >
                    <Edit className="w-4 h-4" />
                    Edit
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-6">
            <div className="border-b border-gray-200">
              <nav className="flex gap-6">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'overview'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('appointments')}
                  className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'appointments'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Appointment History ({patient.appointments.length})
                </button>
                <button
                  onClick={() => setActiveTab('doctors')}
                  className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'doctors'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Doctors Visited ({patient.doctorsVisited.length})
                </button>
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Contact Information */}
              <div className="lg:col-span-2 bg-white rounded-lg shadow border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Phone Number</p>
                      <p className="font-medium text-gray-900">{patient.phoneNumber}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Address</p>
                      <p className="font-medium text-gray-900">{patient.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Date of Birth</p>
                      <p className="font-medium text-gray-900">{patient.dateOfBirth}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Droplet className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Blood Group</p>
                      <p className="font-medium text-gray-900">{patient.bloodGroup}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="space-y-4">
                <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{patient.appointments.length}</p>
                      <p className="text-sm text-gray-500">Total Visits</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Stethoscope className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{patient.doctorsVisited.length}</p>
                      <p className="text-sm text-gray-500">Doctors Visited</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Registered Since</p>
                      <p className="text-sm text-gray-500">{patient.registrationDate}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'appointments' && (
            <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date & Time
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Doctor
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Reason
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Token
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {patient.appointments.map(appointment => (
                      <tr key={appointment.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900">{appointment.date}</p>
                            <p className="text-sm text-gray-500">{appointment.time}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900">{appointment.doctor}</p>
                            <p className="text-sm text-gray-500">{appointment.specialization}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-900">{appointment.reason}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                            #{appointment.tokenNumber}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(appointment.status)}`}>
                            {appointment.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'doctors' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {patient.doctorsVisited.map((doctor, index) => (
                <div key={index} className="bg-white rounded-lg shadow border border-gray-200 p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Stethoscope className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{doctor.name}</h4>
                      <p className="text-sm text-gray-500 mb-3">{doctor.specialization}</p>
                      <div className="flex items-center justify-between text-sm">
                        <div>
                          <p className="text-gray-500">Visits</p>
                          <p className="font-semibold text-gray-900">{doctor.visitCount}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-gray-500">Last Visit</p>
                          <p className="font-semibold text-gray-900">{doctor.lastVisit}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500">Patient not found</p>
        </div>
      )}
    </div>
  )
}
