import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Calendar, 
  FileText, 
  Pill, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  User,
  Stethoscope,
  ArrowRight,
  Activity,
  CalendarPlus,
  History,
  AlertCircle
} from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'

// Mock data for appointments
const upcomingAppointments = [
  {
    appointment_id: 'APT20251025001',
    patient_name: 'John Doe',
    patient_age: 45,
    patient_gender: 'Male',
    token_number: 'T001',
    appointment_time: '10:30 AM',
    chief_complaint: 'Fever and headache',
    appointment_type: 'Regular'
  },
  {
    appointment_id: 'APT20251025002',
    patient_name: 'Jane Smith',
    patient_age: 32,
    patient_gender: 'Female',
    token_number: 'T002',
    appointment_time: '11:00 AM',
    chief_complaint: 'Persistent cough',
    appointment_type: 'Follow-up'
  },
]

// Mock data for recent consultations
const recentConsultations = [
  {
    consultation_id: 'CONS202510250001',
    patient_name: 'Robert Johnson',
    consultation_date: '2025-10-25',
    consultation_time: '9:45 AM',
    diagnosis: 'Viral Fever',
    status: 'Completed'
  },
  {
    consultation_id: 'CONS202510250002',
    patient_name: 'Emily Davis',
    consultation_date: '2025-10-25',
    consultation_time: '9:15 AM',
    diagnosis: 'Hypertension',
    status: 'Completed'
  },
]

export default function DoctorDashboard() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()

  const handleStartConsultation = (appointment) => {
    navigate(`/doctor/consultation/${appointment.appointment_id}`, {
      state: { appointment }
    })
  }

  const handleViewConsultation = (consultation) => {
    navigate(`/doctor/consultations/${consultation.consultation_id}`)
  }

  // Quick Actions (styled like receptionist)
  const quickActions = [
    {
      label: 'Start Consultation',
      icon: Stethoscope,
      color: 'from-cyan-500 to-blue-600',
      action: () => navigate('/doctor/start-consultation'),
    },
    {
      label: "Today's Appointments",
      icon: Calendar,
      color: 'from-blue-500 to-indigo-600',
      action: () => navigate('/doctor/appointments'),
    },
    {
      label: 'Write Prescription',
      icon: Pill,
      color: 'from-orange-500 to-red-500',
      action: () => navigate('/doctor/prescription/new'),
    },
    {
      label: 'Consultation History',
      icon: History,
      color: 'from-purple-500 to-pink-500',
      action: () => navigate('/doctor/consultations'),
    },
    {
      label: 'Schedule Follow-up',
      icon: CalendarPlus,
      color: 'from-pink-500 to-rose-500',
      action: () => navigate('/doctor/schedule-followup'),
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="doctor" />
      
      {/* TopNav */}
      <TopNav collapsed={collapsed} role="doctor" />
      
      {/* Main Content */}
      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          {/* Welcome Section */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Welcome back, Dr. Smith!</h1>
            <p className="text-gray-600">Manage consultations and patient care efficiently.</p>
          </div>

          {/* Quick Actions */}
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="flex flex-wrap gap-3">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.action}
                  className={`group flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r ${action.color} text-white rounded-lg shadow hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:scale-105`}
                >
                  <action.icon className="w-4 h-4" />
                  <span className="font-medium text-sm">{action.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -ml-2 group-hover:ml-0 transition-all" />
                </button>
              ))}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* Today's Appointments */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-green-600 text-xs font-medium flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +5%
                </span>
              </div>
              <h3 className="text-gray-600 text-xs font-medium mb-1">Today's Appointments</h3>
              <p className="text-xl font-bold text-gray-900">8</p>
            </div>

            {/* This Week */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                </div>
                <span className="text-green-600 text-xs font-medium flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +12%
                </span>
              </div>
              <h3 className="text-gray-600 text-xs font-medium mb-1">This Week</h3>
              <p className="text-xl font-bold text-gray-900">45</p>
            </div>

            {/* Pending Prescriptions */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Pill className="w-5 h-5 text-orange-600" />
                </div>
                <span className="text-orange-600 text-xs font-medium flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Pending
                </span>
              </div>
              <h3 className="text-gray-600 text-xs font-medium mb-1">Pending Prescriptions</h3>
              <p className="text-xl font-bold text-gray-900">3</p>
            </div>

            {/* Completed Today */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-green-600 text-xs font-medium flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +8%
                </span>
              </div>
              <h3 className="text-gray-600 text-xs font-medium mb-1">Completed Today</h3>
              <p className="text-xl font-bold text-gray-900">5</p>
            </div>
          </div>

          {/* Upcoming Consultations & Recent Consultations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upcoming Consultations */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-cyan-600" />
                  Upcoming Consultations
                </h2>
                <span className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-xs font-medium">
                  {upcomingAppointments.length} Pending
                </span>
              </div>
              <div className="space-y-3">
                {upcomingAppointments.map((appointment) => (
                  <div
                    key={appointment.appointment_id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {/* Token Number */}
                      <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center border border-cyan-200">
                        <span className="text-cyan-700 font-bold text-xs">{appointment.token_number}</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm text-gray-900">{appointment.patient_name}</p>
                        <p className="text-xs text-gray-500">
                          {appointment.appointment_time} • {appointment.chief_complaint}
                        </p>
                      </div>
                    </div>
                    <button
                onClick={() => {
                    // Build appointment object from your current data structure
                    const appointmentData = {
                    appointment_id: appointment.appointment_id,
                    patient_id: appointment.patient_id || '',
                    patient_name: appointment.patient_name,
                    patient_age: appointment.patient_age,
                    patient_gender: appointment.patient_gender,
                    patient_registration_number: appointment.patient_registration_number || 'REG001',
                    token_number: appointment.token_number,
                    appointment_time: appointment.appointment_time,
                    chief_complaint: appointment.chief_complaint,
                    appointment_type: appointment.appointment_type,
                    };
                    
                    navigate('/doctor/consultation/new', {
                    state: { appointment: appointmentData }
                    })
                }}
                className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all flex items-center gap-2"
                >
                <Stethoscope className="w-4 h-4" />
                Start
                </button>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => navigate('/doctor/appointments')}
                className="w-full mt-4 px-4 py-2 text-sm text-cyan-600 hover:text-cyan-700 font-medium border border-cyan-200 rounded-lg hover:bg-cyan-50 transition-colors"
              >
                View All Appointments
              </button>
            </div>

            {/* Recent Consultations */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gray-600" />
                  Recent Consultations
                </h2>
              </div>
              <div className="space-y-3">
                {recentConsultations.map((consultation) => (
                  <div
                    key={consultation.consultation_id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                    onClick={() => handleViewConsultation(consultation)}
                  >
                    <div>
                      <p className="font-medium text-sm text-gray-900">{consultation.patient_name}</p>
                      <p className="text-xs text-gray-500">
                        {consultation.consultation_time} • {consultation.diagnosis}
                      </p>
                    </div>
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      {consultation.status}
                    </span>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => navigate('/doctor/consultations')}
                className="w-full mt-4 px-4 py-2 text-sm text-blue-600 hover:text-blue-700 font-medium border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
              >
                View All Consultations
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
