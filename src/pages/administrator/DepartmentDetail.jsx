import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Building2, ArrowLeft, Edit2, Save, X, Users, Activity, AlertCircle, CheckCircle } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'

// Mock departments data (same as in DepartmentsPage)
const mockDepartments = [
  { id: 1, department_id: 1, name: 'Cardiology', head: 'Dr. John Smith', staff: 8, activePatients: 145, status: 'Active', description: 'Heart and cardiovascular care', is_active: 1 },
  { id: 2, department_id: 2, name: 'Neurology', head: 'Dr. Mark Johnson', staff: 6, activePatients: 98, status: 'Active', description: 'Brain and nervous system care', is_active: 1 },
  { id: 3, department_id: 3, name: 'Pediatrics', head: 'Dr. Sarah Williams', staff: 10, activePatients: 203, status: 'Active', description: 'Child healthcare', is_active: 1 },
  { id: 4, department_id: 4, name: 'Orthopedics', head: 'Dr. Robert Brown', staff: 7, activePatients: 167, status: 'Active', description: 'Bone and joint care', is_active: 1 },
  { id: 5, department_id: 5, name: 'General Medicine', head: 'Dr. Emily Davis', staff: 12, activePatients: 289, status: 'Active', description: 'General health care', is_active: 1 },
]

export default function DepartmentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [department, setDepartment] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    is_active: 1,
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    // Find department by ID
    const foundDept = mockDepartments.find(d => d.id === parseInt(id))
    if (foundDept) {
      setDepartment(foundDept)
      setFormData({
        name: foundDept.name,
        description: foundDept.description || '',
        is_active: foundDept.is_active,
      })
    } else {
      // Department not found, redirect
      navigate('/administrator/departments')
    }
  }, [id, navigate])

  const handleEdit = () => {
    setIsEditing(true)
  }

  const handleCancel = () => {
    // Reset form data
    setFormData({
      name: department.name,
      description: department.description || '',
      is_active: department.is_active,
    })
    setIsEditing(false)
    setErrors({})
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Department name is required'
    } else if (formData.name.length > 100) {
      newErrors.name = 'Name must be 100 characters or less'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = () => {
    if (validate()) {
      // Update department (in real app, make API call)
      setDepartment({
        ...department,
        ...formData,
        status: formData.is_active ? 'Active' : 'Inactive',
      })
      setIsEditing(false)
      // Show success message (optional)
      alert('Department updated successfully!')
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  if (!department) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-gray-700">Loading department...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <TopNav collapsed={collapsed} role="administrator" />

      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6 max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <button
              onClick={() => navigate('/administrator/departments')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Departments
            </button>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{department.name}</h1>
                  <p className="text-gray-600">Department Details</p>
                </div>
              </div>

              {!isEditing ? (
                <button
                  onClick={handleEdit}
                  className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit Department
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-lg transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Staff Members</p>
                  <p className="text-2xl font-bold text-gray-900">{department.staff}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Active Patients</p>
                  <p className="text-2xl font-bold text-gray-900">{department.activePatients}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  department.status === 'Active' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  <CheckCircle className={`w-5 h-5 ${
                    department.status === 'Active' ? 'text-green-600' : 'text-red-600'
                  }`} />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Status</p>
                  <p className={`text-lg font-semibold ${
                    department.status === 'Active' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {department.status}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Department Information */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Department Information</h2>
            </div>

            <div className="p-6 space-y-6">
              {/* Department Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Department Name <span className="text-red-500">*</span>
                </label>
                {isEditing ? (
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      maxLength={100}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none ${
                        errors.name ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                ) : (
                  <p className="text-gray-900">{department.name}</p>
                )}
              </div>

              {/* Department Head */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Department Head
                </label>
                <p className="text-gray-900">{department.head}</p>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                {isEditing ? (
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                    placeholder="Enter department description"
                  />
                ) : (
                  <p className="text-gray-900">{department.description || 'No description provided'}</p>
                )}
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status <span className="text-red-500">*</span>
                </label>
                {isEditing ? (
                  <select
                    name="is_active"
                    value={formData.is_active}
                    onChange={(e) => setFormData(prev => ({ ...prev, is_active: parseInt(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                  >
                    <option value={1}>Active</option>
                    <option value={0}>Inactive</option>
                  </select>
                ) : (
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    department.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {department.status}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
