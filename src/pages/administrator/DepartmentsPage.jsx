import { useState } from 'react'
import { Building2, Plus, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import DataTable from '../../components/DataTable'
import DepartmentFormModal from './DepartmentFormModal'

// Mock departments data
const initialDepartments = [
  { id: 1, department_id: 1, name: 'Cardiology', head: 'Dr. John Smith', staff: 8, activePatients: 145, status: 'Active', description: 'Heart and cardiovascular care', floor_number: '2', phone: '9876543210', is_active: 1 },
  { id: 2, department_id: 2, name: 'Neurology', head: 'Dr. Mark Johnson', staff: 6, activePatients: 98, status: 'Active', description: 'Brain and nervous system care', floor_number: '3', phone: '9876543211', is_active: 1 },
  { id: 3, department_id: 3, name: 'Pediatrics', head: 'Dr. Sarah Williams', staff: 10, activePatients: 203, status: 'Active', description: 'Child healthcare', floor_number: '1', phone: '9876543212', is_active: 1 },
  { id: 4, department_id: 4, name: 'Orthopedics', head: 'Dr. Robert Brown', staff: 7, activePatients: 167, status: 'Active', description: 'Bone and joint care', floor_number: '4', phone: '9876543213', is_active: 1 },
  { id: 5, department_id: 5, name: 'General Medicine', head: 'Dr. Emily Davis', staff: 12, activePatients: 289, status: 'Active', description: 'General health care', floor_number: '1', phone: '9876543214', is_active: 1 },
]

export default function DepartmentsPage() {
  const [collapsed, setCollapsed] = useState(false)
  const [departments, setDepartments] = useState(initialDepartments)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedDepartment, setSelectedDepartment] = useState(null)
  const navigate = useNavigate()

  const columns = [
    { header: 'Department Name', accessor: 'name' },
    { header: 'Department Head', accessor: 'head' },
    { 
      header: 'Staff Members', 
      accessor: 'staff',
      render: (row) => (
        <div className="flex items-center gap-1">
          <Users className="w-4 h-4 text-gray-400" />
          {row.staff}
        </div>
      )
    },
    { header: 'Active Patients', accessor: 'activePatients' },
    { 
      header: 'Status', 
      accessor: 'status',
      render: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          row.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {row.status}
        </span>
      )
    },
  ]

  const handleAdd = () => {
    setSelectedDepartment(null)
    setIsModalOpen(true)
  }

  const handleView = (row) => {
    navigate(`/administrator/departments/${row.id}`)
  }

  const handleDelete = (row) => {
    if (confirm(`Delete ${row.name} department?`)) {
      setDepartments(departments.filter(d => d.id !== row.id))
    }
  }

  const handleModalSubmit = (formData) => {
    if (formData.department_id) {
      // Update existing department
      setDepartments(departments.map(d => d.id === formData.department_id ? {
        ...d,
        ...formData,
        status: formData.is_active ? 'Active' : 'Inactive',
      } : d))
    } else {
      // Add new department
      const newDept = {
        ...formData,
        id: departments.length + 1,
        department_id: departments.length + 1,
        head: 'TBD',  // To be assigned
        staff: 0,
        activePatients: 0,
        status: formData.is_active ? 'Active' : 'Inactive',
      }
      setDepartments([...departments, newDept])
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <TopNav collapsed={collapsed} role="administrator" />

      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Building2 className="w-7 h-7 text-cyan-600" />
                Departments Management
              </h1>
              <p className="text-gray-600">Manage all hospital departments</p>
            </div>
            <button
              onClick={handleAdd}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Department
            </button>
          </div>

          <DataTable
            title="All Departments"
            columns={columns}
            data={departments}
            onView={handleView}
            onDelete={handleDelete}
            onRowClick={handleView}  // Make rows clickable
            searchPlaceholder="Search departments..."
          />
        </div>
      </main>

      {/* Department Form Modal */}
      <DepartmentFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        department={selectedDepartment}
      />
    </div>
  )
}
