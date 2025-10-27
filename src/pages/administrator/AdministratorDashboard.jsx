import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Users, 
  Calendar, 
  Package, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Activity,
  UserPlus,
  CalendarPlus,
  Stethoscope,
  ShoppingCart,
  ArrowRight
} from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import ActivityFeed from '../../components/ActivityFeed'
import { LineChart, Line, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'

// Mock data for charts
const weeklyData = [
  { day: 'Mon', patients: 45, revenue: 67500 },
  { day: 'Tue', patients: 52, revenue: 78000 },
  { day: 'Wed', patients: 38, revenue: 57000 },
  { day: 'Thu', patients: 61, revenue: 91500 },
  { day: 'Fri', patients: 49, revenue: 73500 },
  { day: 'Sat', patients: 33, revenue: 49500 },
  { day: 'Sun', patients: 27, revenue: 40500 },
]

const recentActivities = [
  { type: 'appointment', message: 'New appointment scheduled with Dr. Smith', time: '5 min ago', icon: Calendar },
  { type: 'staff', message: 'New staff member added: Sarah Johnson', time: '1 hour ago', icon: UserPlus },
  { type: 'revenue', message: 'Payment received: ₹15,000', time: '2 hours ago', icon: DollarSign },
  { type: 'inventory', message: 'Low stock alert: Surgical masks', time: '3 hours ago', icon: Package },
]

export default function AdministratorDashboard() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()

  // Quick action handlers - CTA style
  const quickActions = [
    {
      label: 'Add Staff',
      icon: UserPlus,
      color: 'from-blue-500 to-blue-600',
      action: () => navigate('/administrator/staff'),
    },
    {
      label: 'View Doctors',
      icon: Stethoscope,
      color: 'from-green-500 to-green-600',
      action: () => navigate('/administrator/doctors'),
    },
    {
      label: 'Appointments',
      icon: CalendarPlus,
      color: 'from-purple-500 to-purple-600',
      action: () => navigate('/administrator/appointments'),
    },
    {
      label: 'Inventory',
      icon: ShoppingCart,
      color: 'from-orange-500 to-orange-600',
      action: () => navigate('/administrator/inventory'),
    },
    {
      label: 'Revenue',
      icon: DollarSign,
      color: 'from-cyan-500 to-cyan-600',
      action: () => navigate('/administrator/revenue'),
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      
      <div className={`transition-all duration-300 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <TopNav collapsed={collapsed} role="administrator" />
        
        <div className="pt-16 p-6">
          {/* Welcome Section */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Welcome back, Admin!</h1>
            <p className="text-gray-600">Here's what's happening in your hospital today.</p>
          </div>

          {/* Quick Actions - Slender CTA Buttons */}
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {/* Total Patients */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-green-600 text-sm font-medium flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  +12.5%
                </span>
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Total Patients</h3>
              <p className="text-2xl font-bold text-gray-900">1,234</p>
            </div>

            {/* Appointments Today */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <span className="text-green-600 text-sm font-medium flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  +8.2%
                </span>
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Appointments Today</h3>
              <p className="text-2xl font-bold text-gray-900">56</p>
            </div>

            {/* Total Revenue */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-cyan-600" />
                </div>
                <span className="text-green-600 text-sm font-medium flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  +15.3%
                </span>
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Total Revenue</h3>
              <p className="text-2xl font-bold text-gray-900">₹4.5L</p>
            </div>

            {/* Active Staff */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Activity className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-red-600 text-sm font-medium flex items-center gap-1">
                  <TrendingDown className="w-4 h-4" />
                  -2.1%
                </span>
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Active Staff</h3>
              <p className="text-2xl font-bold text-gray-900">45</p>
            </div>
          </div>

          {/* Charts and Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Patient Flow Chart */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Patient Flow</h2>
                <select className="text-sm border border-gray-300 rounded-lg px-3 py-1">
                  <option>This Week</option>
                  <option>This Month</option>
                  <option>This Year</option>
                </select>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="patients" 
                    stroke="#0891b2" 
                    strokeWidth={2}
                    dot={{ fill: '#0891b2', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Recent Activity */}
            <ActivityFeed activities={recentActivities} />
          </div>

          {/* Revenue Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Weekly Revenue</h2>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip formatter={(value) => `₹${(value / 1000).toFixed(1)}K`} />
                  <Bar dataKey="revenue" fill="#0891b2" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Department Overview */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Department Overview</h2>
              <div className="space-y-4">
                {[
                  { name: 'Cardiology', patients: 45, color: 'bg-blue-500' },
                  { name: 'Neurology', patients: 38, color: 'bg-purple-500' },
                  { name: 'Pediatrics', patients: 52, color: 'bg-green-500' },
                  { name: 'Orthopedics', patients: 41, color: 'bg-orange-500' },
                ].map((dept, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{dept.name}</span>
                      <span className="text-sm text-gray-600">{dept.patients} patients</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`${dept.color} h-2 rounded-full`}
                        style={{ width: `${(dept.patients / 60) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
