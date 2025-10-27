import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, LogOut, User, Search } from 'lucide-react'

export default function TopNav({ collapsed, role = 'receptionist' }) {
  const [showSearchDropdown, setShowSearchDropdown] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const navigate = useNavigate()

  const searchRef = useRef(null)
  const profileRef = useRef(null)
  const notificationRef = useRef(null)

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchDropdown(false)
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false)
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Role-based configuration
  const config = {
    receptionist: {
      searchTypes: ['patients', 'appointments'],
      placeholder: 'Search patients by name, ID, or phone...',
    },
    doctor: {
      searchTypes: ['patients', 'appointments'],
      placeholder: 'Search patients or appointments...',
    },
    pharmacist: {
      searchTypes: ['medicines', 'prescriptions'],
      placeholder: 'Search medicines or prescriptions...',
    },
    labtech: {
      searchTypes: ['tests', 'reports'],
      placeholder: 'Search tests or reports...',
    },
    administrator: {
      searchTypes: ['users', 'patients', 'staff'],
      placeholder: 'Search users, patients, or staff...',
    },
  }

  const currentConfig = config[role] || config.receptionist

  // Mock search results
  const mockSearchResults = {
    patients: [
      { id: 1, name: 'John Doe', regNo: 'P00123', phone: '9876543210' },
      { id: 2, name: 'Jane Smith', regNo: 'P00456', phone: '9876543211' },
    ],
    appointments: [
      { id: 1, patientName: 'John Doe', doctor: 'Dr. Smith', time: '10:00 AM' },
      { id: 2, patientName: 'Jane Smith', doctor: 'Dr. Williams', time: '11:00 AM' },
    ],
  }

  // Mock notifications
  const notifications = [
    { id: 1, message: 'New patient registered', time: '2 min ago', unread: true },
    { id: 2, message: 'Appointment confirmed', time: '10 min ago', unread: true },
    { id: 3, message: 'Payment received', time: '1 hour ago', unread: false },
  ]

  const unreadCount = notifications.filter(n => n.unread).length

  const handleLogout = () => {
    // Add logout logic here
    navigate('/login')
  }

  const handleSearch = (query) => {
    setSearchQuery(query)
    setShowSearchDropdown(query.trim().length > 0)
  }

  return (
    <>
      {/* TopNav - FULL WIDTH background, no left margin */}
      <nav className="fixed top-0 right-0 left-0 bg-white border-b border-gray-200 z-40 h-16">
        {/* Content wrapper WITH sidebar margin */}
        <div className={`transition-all duration-300 h-full ${collapsed ? 'ml-16' : 'ml-64'} px-6 flex items-center`}>
          <div className="flex items-center justify-between w-full gap-4">
            {/* Search Bar with Dropdown */}
            <div className="flex-1 max-w-md relative" ref={searchRef}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder={currentConfig.placeholder}
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  onFocus={() => setShowSearchDropdown(searchQuery.trim().length > 0)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>

              {/* Search Dropdown */}
              {showSearchDropdown && (
                <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-200 max-h-96 overflow-y-auto z-50">
                  {currentConfig.searchTypes.includes('patients') && (
                    <div className="p-2">
                      <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase">Patients</div>
                      {mockSearchResults.patients.map((patient) => (
                        <button
                          key={patient.id}
                          onClick={() => {
                            navigate(`/receptionist/patients/${patient.id}`)
                            setShowSearchDropdown(false)
                            setSearchQuery('')
                          }}
                          className="w-full px-3 py-2 text-left hover:bg-gray-50 rounded-lg flex items-center justify-between group"
                        >
                          <div>
                            <p className="text-sm font-medium text-gray-900">{patient.name}</p>
                            <p className="text-xs text-gray-500">{patient.regNo} • {patient.phone}</p>
                          </div>
                          <User className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                        </button>
                      ))}
                    </div>
                  )}

                  {currentConfig.searchTypes.includes('appointments') && (
                    <div className="p-2 border-t border-gray-100">
                      <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase">Appointments</div>
                      {mockSearchResults.appointments.map((apt) => (
                        <button
                          key={apt.id}
                          onClick={() => {
                            navigate(`/receptionist/appointments/${apt.id}`)
                            setShowSearchDropdown(false)
                            setSearchQuery('')
                          }}
                          className="w-full px-3 py-2 text-left hover:bg-gray-50 rounded-lg"
                        >
                          <p className="text-sm font-medium text-gray-900">{apt.patientName}</p>
                          <p className="text-xs text-gray-500">{apt.doctor} • {apt.time}</p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* Notifications */}
              <div className="relative" ref={notificationRef}>
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </button>

                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                    <div className="p-4 border-b border-gray-200">
                      <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                            notification.unread ? 'bg-blue-50' : ''
                          }`}
                        >
                          <p className="text-sm text-gray-900">{notification.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 border-t border-gray-200 text-center">
                      <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                        View all notifications
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Profile Menu */}
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">JD</span>
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-sm font-medium text-gray-900">Jane Doe</p>
                    <p className="text-xs text-gray-500 capitalize">{role}</p>
                  </div>
                </button>

                {/* Profile Dropdown */}
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                    <div className="p-4 border-b border-gray-200">
                      <p className="text-sm font-medium text-gray-900">Jane Doe</p>
                      <p className="text-xs text-gray-500 capitalize">{role}</p>
                    </div>
                    <div className="p-2">
                      <button
                        onClick={() => {
                          navigate('/profile')
                          setShowProfileMenu(false)
                        }}
                        className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 rounded-lg flex items-center gap-2"
                      >
                        <User className="w-4 h-4" />
                        Profile Settings
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 rounded-lg flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
