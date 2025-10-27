import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Package, 
  DollarSign, 
  FileText,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Stethoscope,
  Building2
} from 'lucide-react'

export default function Sidebar({ collapsed, setCollapsed }) {
  const location = useLocation()
  const [activeMenu, setActiveMenu] = useState('staff')

  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu)
  }

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      path: '/administrator/dashboard',
    },
    {
      id: 'staff',
      label: 'Staff',
      icon: Users,
      hasSubmenu: true,
      submenu: [
        { label: 'All Staff', path: '/administrator/staff', icon: Users },
        { label: 'Doctors', path: '/administrator/doctors', icon: Stethoscope },
        { label: 'Departments', path: '/administrator/departments', icon: Building2 },
      ],
    },
    {
      id: 'appointments',
      label: 'Appointments',
      icon: Calendar,
      path: '/administrator/appointments',
    },
    {
      id: 'inventory',
      label: 'Inventory',
      icon: Package,
      path: '/administrator/inventory',
    },
    {
      id: 'revenue',
      label: 'Revenue',
      icon: DollarSign,
      path: '/administrator/revenue',
    },
  ]

  return (
    <div
      className={`fixed left-0 top-0 h-full bg-white border-r border-gray-200 shadow-sm transition-all duration-300 z-40 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Logo & Toggle */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">LC</span>
            </div>
            <span className="font-bold text-gray-900">Life Care</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {collapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => (
          <div key={item.id}>
            {/* Main Menu Item */}
            {item.hasSubmenu ? (
              <button
                onClick={() => toggleMenu(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                  activeMenu === item.id
                    ? 'bg-cyan-50 text-cyan-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5" />
                  {!collapsed && <span className="font-medium">{item.label}</span>}
                </div>
                {!collapsed && (
                  activeMenu === item.id ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )
                )}
              </button>
            ) : (
              <Link
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === item.path
                    ? 'bg-cyan-50 text-cyan-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {!collapsed && <span className="font-medium">{item.label}</span>}
              </Link>
            )}

            {/* Submenu */}
            {item.hasSubmenu && activeMenu === item.id && !collapsed && (
              <div className="ml-4 mt-2 space-y-1">
                {item.submenu.map((subItem, index) => (
                  <Link
                    key={index}
                    to={subItem.path}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm ${
                      location.pathname === subItem.path
                        ? 'bg-cyan-50 text-cyan-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <subItem.icon className="w-4 h-4" />
                    <span>{subItem.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* User Info at Bottom */}
      {!collapsed && (
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
              <span className="text-cyan-700 font-semibold">AD</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Admin User</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
