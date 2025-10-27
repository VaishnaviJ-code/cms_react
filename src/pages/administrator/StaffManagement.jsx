import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import DataTable from '../../components/DataTable'
import StaffFormModal from './StaffFormModal'  // Import the modal

// Mock staff data
const mockDepartments = [
  { id: 1, name: 'Cardiology' },
  { id: 2, name: 'Neurology' },
  { id: 3, name: 'Pediatrics' },
  { id: 4, name: 'Orthopedics' },
  { id: 5, name: 'General Medicine' },
]

const mockSpecializations = [
  { id: 1, name: 'Cardiac Surgery' },
  { id: 2, name: 'Interventional Cardiology' },
  { id: 3, name: 'Neurosurgery' },
  { id: 4, name: 'Child Healthcare' },
  { id: 5, name: 'Bone Surgery' },
]

const initialStaff = [
  { id: 1, staff_id: 1, name: 'Dr. John Smith', staff_name: 'Dr. John Smith', email: 'john.smith@hospital.com', role: 'Doctor', specialization: 'Cardiology', status: 'Active', phone: '9876543210', date_of_birth: '1980-05-15', gender: 'Male', address: '123 Main St, City', experience: 10, joining_date: '2015-01-01', is_active: 1, department_id: 1, specialization_id: 1, consultation_fee: 800 },
  { id: 2, staff_id: 2, name: 'Dr. Sarah Williams', staff_name: 'Dr. Sarah Williams', email: 'sarah.w@hospital.com', role: 'Doctor', specialization: 'Pediatrics', status: 'Active', phone: '9876543211', date_of_birth: '1985-08-22', gender: 'Female', address: '456 Park Ave, City', experience: 8, joining_date: '2017-03-01', is_active: 1, department_id: 3, specialization_id: 4, consultation_fee: 700 },
  { id: 3, staff_id: 3, name: 'Jane Doe', staff_name: 'Jane Doe', email: 'jane.doe@hospital.com', role: 'Receptionist', specialization: '-', status: 'Active', phone: '9876543212', date_of_birth: '1992-03-10', gender: 'Female', address: '789 Oak St, City', experience: 5, joining_date: '2020-06-01', is_active: 1 },
  { id: 4, staff_id: 4, name: 'Mark Johnson', staff_name: 'Mark Johnson', email: 'mark.j@hospital.com', role: 'Lab Technician', specialization: 'Pathology', status: 'Active', phone: '9876543213', date_of_birth: '1990-11-05', gender: 'Male', address: '321 Elm St, City', experience: 6, joining_date: '2019-09-01', is_active: 1 },
  { id: 5, staff_id: 5, name: 'Emily Brown', staff_name: 'Emily Brown', email: 'emily.b@hospital.com', role: 'Pharmacist', specialization: '-', status: 'Active', phone: '9876543214', date_of_birth: '1988-07-18', gender: 'Female', address: '654 Pine St, City', experience: 7, joining_date: '2018-04-01', is_active: 1 },
]

export default function StaffManagement() {
  const [collapsed, setCollapsed] = useState(false)
  const [staff, setStaff] = useState(initialStaff)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedStaff, setSelectedStaff] = useState(null)
  const navigate = useNavigate()

  const columns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Email', accessor: 'email' },
    { header: 'Role', accessor: 'role',
      render: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          row.role === 'Doctor' ? 'bg-blue-100 text-blue-700' :
          row.role === 'Receptionist' ? 'bg-green-100 text-green-700' :
          row.role === 'Lab Technician' ? 'bg-purple-100 text-purple-700' :
          'bg-orange-100 text-orange-700'
        }`}>
          {row.role}
        </span>
      )
    },
    { header: 'Specialization', accessor: 'specialization' },
    { header: 'Phone', accessor: 'phone' },
    { header: 'Status', accessor: 'status',
      render: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          row.status === 'Active' ? 'bg-green-100 text-green-700' : 
          row.status === 'On Leave' ? 'bg-orange-100 text-orange-700' : 
          'bg-red-100 text-red-700'
        }`}>
          {row.status}
        </span>
      )
    },
  ]

const handleAdd = () => {
    setSelectedStaff(null)  // Clear selection
    setIsModalOpen(true)    // Open modal
  }

  const handleView = (row) => {
    navigate(`/administrator/staff/${row.id}`)
  }

  const handleDelete = (row) => {
    if (confirm(`Delete ${row.name}?`)) {
      setStaff(staff.filter(s => s.id !== row.id))
    }
  }

  const handleModalSubmit = (formData) => {
    if (formData.staff_id) {
      // Update existing staff
      setStaff(staff.map(s => s.id === formData.staff_id ? { ...s, ...formData } : s))
    } else {
      // Add new staff
      const newStaff = {
        ...formData,
        id: staff.length + 1,
        staff_id: staff.length + 1,
        name: formData.staff_name,
        status: formData.is_active ? 'Active' : 'Inactive',
        specialization: formData.role === 'Doctor' ? 'Cardiology' : '-'  // You'd get this from API
      }
      setStaff([...staff, newStaff])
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
              <h1 className="text-2xl font-bold text-gray-900">Staff Management</h1>
              <p className="text-gray-600">Manage all hospital staff members</p>
            </div>
            <button
              onClick={handleAdd}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Staff
            </button>
          </div>

          <DataTable
            title="All Staff Members"
            columns={columns}
            data={staff}
            onView={handleView}
            onDelete={handleDelete}
            onRowClick={handleView}  // ADD THIS
            searchPlaceholder="Search by name, email, or role..."
          />

          {/* Staff Form Modal */}
          <StaffFormModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSubmit={handleModalSubmit}
            staff={selectedStaff}
            departments={mockDepartments}
            specializations={mockSpecializations}
          />
        </div>
      </main>
    </div>
  )
}
