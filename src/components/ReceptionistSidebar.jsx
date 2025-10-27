import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Receipt, 
  Menu,
  X,
  UserPlus,
  FileText,
  CalendarPlus
} from 'lucide-react'

export default function Sidebar({ collapsed, setCollapsed, role = 'receptionist' }) {
  const location = useLocation()

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      path: '/receptionist/dashboard',
    },
    {
      id: 'patients',
      label: 'Patients',
      icon: Users,
      path: '/receptionist/patients',
    },
    {
      id: 'register',
      label: 'Registration',
      icon: UserPlus,
      path: '/receptionist/register-patient',
    },
    {
      id: 'appointments',
      label: 'Appointments',
      icon: Calendar,
      path: '/receptionist/appointments',
    },
    {
      id: 'book',
      label: 'Book Appointment',
      icon: CalendarPlus,
      path: '/receptionist/book-appointment',
    },
    {
      id: 'billing',
      label: 'Billing',
      icon: Receipt,
      path: '/receptionist/billing',
    },
  ]

  return (
    <div
      className={`fixed left-0 top-0 h-full bg-white border-r border-gray-200 shadow-sm transition-all duration-300 z-50 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Logo & Toggle */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 h-16">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">LC</span>
            </div>
            <div>
              <span className="font-bold text-gray-900 text-lg">Life Care</span>
              <p className="text-xs text-gray-500">Hospital</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md mx-auto">
            <span className="text-white font-bold text-sm">LC</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`p-1.5 hover:bg-gray-100 rounded-lg transition-colors ${collapsed ? 'hidden' : 'block'}`}
        >
          {collapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
        </button>
      </div>

      {/* Toggle Button When Collapsed */}
      {collapsed && (
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full p-2 hover:bg-gray-100 transition-colors flex items-center justify-center"
        >
          <Menu className="w-5 h-5 text-gray-600" />
        </button>
      )}

      {/* Navigation */}
      <nav className="p-3 space-y-1 overflow-y-auto" style={{ height: 'calc(100vh - 180px)' }}>
        {menuItems.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
              location.pathname === item.path
                ? 'bg-cyan-50 text-cyan-700 shadow-sm'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
            title={collapsed ? item.label : ''}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!collapsed && <span className="font-medium">{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* User Info at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white">
        {!collapsed ? (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-cyan-700 font-semibold text-sm">RC</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">Receptionist</p>
              <p className="text-xs text-gray-500 truncate">Front Desk</p>
            </div>
          </div>
        ) : (
          <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center mx-auto">
            <span className="text-cyan-700 font-semibold text-sm">RC</span>
          </div>
        )}
      </div>
    </div>
  )
}
