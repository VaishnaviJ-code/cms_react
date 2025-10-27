import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Edit, Trash2, User, Mail, Phone, Calendar, MapPin, Briefcase, Building2, Award, DollarSign } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'

// Mock data (will be replaced with API call)
const mockStaff = {
  1: { id: 1, staff_id: 1, name: 'Dr. John Smith', staff_name: 'Dr. John Smith', email: 'john.smith@hospital.com', role: 'Doctor', specialization: 'Cardiology', status: 'Active', phone: '9876543210', date_of_birth: '1980-05-15', gender: 'Male', address: '123 Main St, City', experience: 10, joining_date: '2015-01-01', is_active: 1, department_id: 1, specialization_id: 1, consultation_fee: 800 },
  2: { id: 2, staff_id: 2, name: 'Dr. Sarah Williams', staff_name: 'Dr. Sarah Williams', email: 'sarah.w@hospital.com', role: 'Doctor', specialization: 'Pediatrics', status: 'Active', phone: '9876543211', date_of_birth: '1985-08-22', gender: 'Female', address: '456 Park Ave, City', experience: 8, joining_date: '2017-03-01', is_active: 1, department_id: 3, specialization_id: 4, consultation_fee: 700 },
  3: { id: 3, staff_id: 3, name: 'Jane Doe', staff_name: 'Jane Doe', email: 'jane.doe@hospital.com', role: 'Receptionist', specialization: '-', status: 'Active', phone: '9876543212', date_of_birth: '1992-03-10', gender: 'Female', address: '789 Oak St, City', experience: 5, joining_date: '2020-06-01', is_active: 1 },
  4: { id: 4, staff_id: 4, name: 'Mark Johnson', staff_name: 'Mark Johnson', email: 'mark.j@hospital.com', role: 'Lab Technician', specialization: 'Pathology', status: 'Active', phone: '9876543213', date_of_birth: '1990-11-05', gender: 'Male', address: '321 Elm St, City', experience: 6, joining_date: '2019-09-01', is_active: 1 },
  5: { id: 5, staff_id: 5, name: 'Emily Brown', staff_name: 'Emily Brown', email: 'emily.b@hospital.com', role: 'Pharmacist', specialization: '-', status: 'Active', phone: '9876543214', date_of_birth: '1988-07-18', gender: 'Female', address: '654 Pine St, City', experience: 7, joining_date: '2018-04-01', is_active: 1 },
}

export default function ViewStaff() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  
  const staff = mockStaff[id]

  if (!staff) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
        <TopNav collapsed={collapsed} role="administrator" />
        <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="p-6">
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-gray-900">Staff not found</h2>
              <button
                onClick={() => navigate('/administrator/staff')}
                className="mt-4 text-cyan-600 hover:text-cyan-700"
              >
                Go back to staff list
              </button>
            </div>
          </div>
        </main>
      </div>
    )
  }

  const handleEdit = () => {
    navigate(`/administrator/staff/edit/${id}`)
  }

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete ${staff.name}?`)) {
      // Delete logic here
      navigate('/administrator/staff')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <TopNav collapsed={collapsed} role="administrator" />

      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <button
              onClick={() => navigate('/administrator/staff')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Staff List
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={handleEdit}
                className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
              >
                <Edit className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>

          {/* Staff Details Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {/* Profile Header */}
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-6 text-white">
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                  <User className="w-12 h-12 text-cyan-600" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">{staff.staff_name || staff.name}</h1>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      staff.role === 'Doctor' ? 'bg-blue-100 text-blue-700' :
                      staff.role === 'Receptionist' ? 'bg-green-100 text-green-700' :
                      staff.role === 'Lab Technician' ? 'bg-purple-100 text-purple-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {staff.role}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      staff.is_active || staff.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {staff.is_active || staff.status === 'Active' ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Email Address</p>
                    <p className="text-gray-900 font-medium">{staff.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Phone Number</p>
                    <p className="text-gray-900 font-medium">{staff.phone}</p>
                  </div>
                </div>

                {staff.date_of_birth && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Date of Birth</p>
                      <p className="text-gray-900 font-medium">
                        {new Date(staff.date_of_birth).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-pink-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-pink-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Gender</p>
                    <p className="text-gray-900 font-medium">{staff.gender}</p>
                  </div>
                </div>

                {staff.experience !== undefined && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Briefcase className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Experience</p>
                      <p className="text-gray-900 font-medium">{staff.experience} years</p>
                    </div>
                  </div>
                )}

                {staff.joining_date && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-cyan-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Joining Date</p>
                      <p className="text-gray-900 font-medium">
                        {new Date(staff.joining_date).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Address */}
              {staff.address && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500 mb-1">Address</p>
                      <p className="text-gray-900 font-medium">{staff.address}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Doctor-Specific Info */}
              {staff.role === 'Doctor' && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Doctor Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {staff.specialization && (
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Building2 className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Department</p>
                          <p className="text-gray-900 font-medium">{staff.specialization}</p>
                        </div>
                      </div>
                    )}

                    {staff.specialization && (
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Award className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Specialization</p>
                          <p className="text-gray-900 font-medium">{staff.specialization}</p>
                        </div>
                      </div>
                    )}

                    {staff.consultation_fee && (
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <DollarSign className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Consultation Fee</p>
                          <p className="text-gray-900 font-medium">₹{staff.consultation_fee}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
