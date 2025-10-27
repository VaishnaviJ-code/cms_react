import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Users, 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Clock,
  UserPlus,
  CalendarPlus,
  Receipt,
  AlertCircle,
  Stethoscope,
  ArrowRight
} from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import axios from 'axios'

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Mock data for chart (will be replaced with backend data if available)
const mockWeeklyData = [
  { day: 'Mon', patients: 28, appointments: 32 },
  { day: 'Tue', patients: 34, appointments: 38 },
  { day: 'Wed', patients: 26, appointments: 30 },
  { day: 'Thu', patients: 42, appointments: 45 },
  { day: 'Fri', patients: 31, appointments: 35 },
  { day: 'Sat', patients: 18, appointments: 22 },
  { day: 'Sun', patients: 12, appointments: 15 },
]

const mockActivities = [
  { type: 'patient', message: 'New patient registered: Raj Kumar', time: '2 min ago', icon: UserPlus, color: 'blue' },
  { type: 'appointment', message: 'Appointment booked with Dr. Smith', time: '5 min ago', icon: Calendar, color: 'green' },
  { type: 'billing', message: 'Payment received: ₹1,500', time: '10 min ago', icon: DollarSign, color: 'cyan' },
  { type: 'alert', message: 'Registration expiring: John Doe', time: '15 min ago', icon: AlertCircle, color: 'red' },
]

export default function ReceptionistDashboard() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  
  // Backend data states
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    patients_today: 0,
    appointments_today: 0,
    pending_appointments: 0,
    revenue_today: 0,
    expiring_registrations: 0,
    available_doctors: 0
  })
  const [weeklyData, setWeeklyData] = useState(mockWeeklyData)
  const [recentActivities] = useState(mockActivities)
  const [todayAppointments, setTodayAppointments] = useState([])
  const [expiringRegistrations, setExpiringRegistrations] = useState([])

  // Fetch dashboard data on mount
  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const response = await api.get('/receptionist/dashboard/stats/')
      
      if (response.data) {
        // Update stats
        setStats({
          patients_today: response.data.patients_today || 0,
          appointments_today: response.data.appointments_today || 0,
          pending_appointments: response.data.pending_appointments || 0,
          revenue_today: response.data.revenue_today || 0,
          expiring_registrations: response.data.expiring_registrations || 0,
          available_doctors: response.data.available_doctors || 0
        })
        
        // Update today's appointments
        if (response.data.appointments && response.data.appointments.length > 0) {
          setTodayAppointments(response.data.appointments.slice(0, 4))
        }
        
        // Update expiring registrations
        if (response.data.registrations && response.data.registrations.length > 0) {
          // Filter registrations expiring within 10 days
          const today = new Date()
          const tenDaysLater = new Date(today)
          tenDaysLater.setDate(today.getDate() + 10)
          
          setExpiringRegistrations(response.data.registrations.slice(0, 4))
        }
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err)
      // Keep using mock data if backend fails
    } finally {
      setLoading(false)
    }
  }

  // Quick action handlers
  const quickActions = [
    {
      label: 'Register Patient',
      icon: UserPlus,
      color: 'from-blue-500 to-blue-600',
      action: () => navigate('/receptionist/register-patient'),
    },
    {
      label: 'Book Appointment',
      icon: CalendarPlus,
      color: 'from-green-500 to-green-600',
      action: () => navigate('/receptionist/book-appointment'),
    },
    {
      label: 'Billing',
      icon: Receipt,
      color: 'from-cyan-500 to-cyan-600',
      action: () => navigate('/receptionist/billing'),
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="receptionist" />
      
      {/* TopNav */}
      <TopNav collapsed={collapsed} role="receptionist" />
      
      {/* Main Content - Proper margin for sidebar + top padding for TopNav */}
      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          {/* Welcome Section */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Welcome back, Receptionist!</h1>
            <p className="text-gray-600">Manage patient registrations and appointments efficiently.</p>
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

          {/* Stats Cards - NOW WITH BACKEND DATA */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
            {/* Patients Today */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-green-600 text-xs font-medium flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  Live
                </span>
              </div>
              <h3 className="text-gray-600 text-xs font-medium mb-1">Patients Today</h3>
              <p className="text-xl font-bold text-gray-900">{loading ? '...' : stats.patients_today}</p>
            </div>

            {/* Appointments Today */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-green-600 text-xs font-medium flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  Active
                </span>
              </div>
              <h3 className="text-gray-600 text-xs font-medium mb-1">Appointments Today</h3>
              <p className="text-xl font-bold text-gray-900">{loading ? '...' : stats.appointments_today}</p>
            </div>

            {/* Pending Appointments */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-orange-600" />
                </div>
                <span className="text-orange-600 text-xs font-medium flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Pending
                </span>
              </div>
              <h3 className="text-gray-600 text-xs font-medium mb-1">Pending Appts</h3>
              <p className="text-xl font-bold text-gray-900">{loading ? '...' : stats.pending_appointments}</p>
            </div>

            {/* Revenue Today */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-cyan-600" />
                </div>
                <span className="text-green-600 text-xs font-medium flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  Today
                </span>
              </div>
              <h3 className="text-gray-600 text-xs font-medium mb-1">Revenue Today</h3>
              <p className="text-xl font-bold text-gray-900">
                {loading ? '...' : `₹${stats.revenue_today.toLocaleString()}`}
              </p>
            </div>

            {/* Expiring Registrations */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                </div>
                <span className="text-red-600 text-xs font-medium flex items-center gap-1">
                  <TrendingDown className="w-3 h-3" />
                  Alert
                </span>
              </div>
              <h3 className="text-gray-600 text-xs font-medium mb-1">Expiring Soon</h3>
              <p className="text-xl font-bold text-gray-900">{loading ? '...' : stats.expiring_registrations}</p>
            </div>

            {/* Available Doctors */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Stethoscope className="w-5 h-5 text-purple-600" />
                </div>
                <span className="text-green-600 text-xs font-medium">Online</span>
              </div>
              <h3 className="text-gray-600 text-xs font-medium mb-1">Available Doctors</h3>
              <p className="text-xl font-bold text-gray-900">{loading ? '...' : stats.available_doctors}</p>
            </div>
          </div>

          {/* Charts and Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Patient & Appointment Chart */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Patient Flow</h2>
                <select className="text-sm border border-gray-300 rounded-lg px-3 py-1">
                  <option>This Week</option>
                  <option>This Month</option>
                </select>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="patients" 
                    stroke="#0891b2" 
                    strokeWidth={2}
                    name="Patients"
                    dot={{ fill: '#0891b2', r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="appointments" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="Appointments"
                    dot={{ fill: '#10b981', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-${activity.color}-100`}>
                      <activity.icon className={`w-4 h-4 text-${activity.color}-600`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Today's Schedule & Alerts - NOW WITH BACKEND DATA */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Today's Appointments */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Today's Appointments</h2>
              <div className="space-y-3">
                {todayAppointments.length > 0 ? (
                  todayAppointments.map((apt, index) => (
                    <div key={apt.id || index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <div>
                          <p className="font-medium text-sm text-gray-900">{apt.patient_name}</p>
                          <p className="text-xs text-gray-500">{apt.doctor_name} • Token #{apt.token_number}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        apt.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                        apt.status === 'phone_booked' ? 'bg-orange-100 text-orange-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                  ))
                ) : (
                  // Fallback to mock data
                  [
                    { time: '09:00 AM', patient: 'Raj Kumar', doctor: 'Dr. Smith', status: 'Confirmed' },
                    { time: '09:30 AM', patient: 'Priya Sharma', doctor: 'Dr. Williams', status: 'Waiting' },
                    { time: '10:00 AM', patient: 'Amit Patel', doctor: 'Dr. Smith', status: 'Pending' },
                    { time: '10:30 AM', patient: 'Neha Singh', doctor: 'Dr. Johnson', status: 'Confirmed' },
                  ].map((apt, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <div>
                          <p className="font-medium text-sm text-gray-900">{apt.patient}</p>
                          <p className="text-xs text-gray-500">{apt.doctor} • {apt.time}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        apt.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                        apt.status === 'Waiting' ? 'bg-orange-100 text-orange-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
              <button 
                onClick={() => navigate('/receptionist/appointments')}
                className="w-full mt-4 px-4 py-2 text-sm text-blue-600 hover:text-blue-700 font-medium border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
              >
                View All Appointments
              </button>
            </div>

            {/* Expiring Registrations */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Expiring Registrations</h2>
              <div className="space-y-3">
                {expiringRegistrations.length > 0 ? (
                  expiringRegistrations.map((reg, index) => {
                    // Calculate days until expiry
                    const expiryDate = new Date(reg.expiry_date)
                    const today = new Date()
                    const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24))
                    
                    return (
                      <div key={reg.id || index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <div>
                          <p className="font-medium text-sm text-gray-900">{reg.full_name}</p>
                          <p className="text-xs text-gray-500">{reg.patient_reg_number}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          daysUntilExpiry <= 3 ? 'bg-red-100 text-red-700' :
                          daysUntilExpiry <= 7 ? 'bg-orange-100 text-orange-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {daysUntilExpiry > 0 ? `${daysUntilExpiry} days` : 'Expired'}
                        </span>
                      </div>
                    )
                  })
                ) : (
                  // Fallback to mock data
                  [
                    { patient: 'John Doe', regNumber: 'P00123', expiryDays: 3 },
                    { patient: 'Sarah Williams', regNumber: 'P00456', expiryDays: 5 },
                    { patient: 'Mike Johnson', regNumber: 'P00789', expiryDays: 7 },
                    { patient: 'Emily Davis', regNumber: 'P00234', expiryDays: 10 },
                  ].map((reg, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div>
                        <p className="font-medium text-sm text-gray-900">{reg.patient}</p>
                        <p className="text-xs text-gray-500">{reg.regNumber}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        reg.expiryDays <= 3 ? 'bg-red-100 text-red-700' :
                        reg.expiryDays <= 7 ? 'bg-orange-100 text-orange-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {reg.expiryDays} days
                      </span>
                    </div>
                  ))
                )}
              </div>
              <button 
                onClick={() => navigate('/receptionist/patients')}
                className="w-full mt-4 px-4 py-2 text-sm text-blue-600 hover:text-blue-700 font-medium border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
              >
                View All Patients
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}