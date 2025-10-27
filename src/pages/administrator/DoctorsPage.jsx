import { useState } from 'react'
import { Plus, Stethoscope } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import DataTable from '../../components/DataTable'
import StaffFormModal from './StaffFormModal'  // Import the modal

// Mock data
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

const initialDoctors = [
  { id: 1, staff_id: 1, name: 'Dr. John Smith', staff_name: 'Dr. John Smith', email: 'john.smith@hospital.com', role: 'Doctor', specialization: 'Cardiology', department: 'Cardiology', phone: '9876543210', consultationFee: '₹800', status: 'Active', date_of_birth: '1980-05-15', gender: 'Male', address: '123 Main St, City', experience: 10, joining_date: '2015-01-01', is_active: 1, department_id: 1, specialization_id: 1, consultation_fee: 800 },
  { id: 2, staff_id: 2, name: 'Dr. Sarah Williams', staff_name: 'Dr. Sarah Williams', email: 'sarah.w@hospital.com', role: 'Doctor', specialization: 'Pediatrics', department: 'Pediatrics', phone: '9876543211', consultationFee: '₹700', status: 'Active', date_of_birth: '1985-08-22', gender: 'Female', address: '456 Park Ave, City', experience: 8, joining_date: '2017-03-01', is_active: 1, department_id: 3, specialization_id: 4, consultation_fee: 700 },
]

export default function DoctorPage() {
  const [collapsed, setCollapsed] = useState(false)
  const [doctors, setDoctors] = useState(initialDoctors)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const navigate = useNavigate()

  const columns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Specialization', accessor: 'specialization' },
    { header: 'Department', accessor: 'department' },
    { header: 'Phone', accessor: 'phone' },
    { header: 'Consultation Fee', accessor: 'consultationFee' },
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

  const handleView = (row) => {
    // Navigate to staff view since doctors are staff members
    navigate(`/administrator/staff/${row.id}`)
  }

  const handleAddDoctor = () => {
    // Pre-select Doctor role
    setSelectedDoctor({ role: 'Doctor' })
    setIsModalOpen(true)
  }

  const handleDelete = (row) => {
    if (confirm(`Delete Dr. ${row.name}?`)) {
      setDoctors(doctors.filter(d => d.id !== row.id))
    }
  }

  const handleModalSubmit = (formData) => {
    if (formData.staff_id) {
      // Update existing doctor
      setDoctors(doctors.map(d => d.id === formData.staff_id ? {
        ...d,
        ...formData,
        name: formData.staff_name,
        consultationFee: `₹${formData.consultation_fee}`,
        status: formData.is_active ? 'Active' : 'Inactive',
      } : d))
    } else {
      // Add new doctor
      const newDoctor = {
        ...formData,
        id: doctors.length + 1,
        staff_id: doctors.length + 1,
        name: formData.staff_name,
        consultationFee: `₹${formData.consultation_fee}`,
        status: formData.is_active ? 'Active' : 'Inactive',
      }
      setDoctors([...doctors, newDoctor])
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
                <Stethoscope className="w-7 h-7 text-blue-600" />
                Doctors Management
              </h1>
              <p className="text-gray-600">Manage all doctors and their specializations</p>
            </div>
            <button
              onClick={handleAddDoctor}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Doctor
            </button>
          </div>

          <DataTable
            title="All Doctors"
            columns={columns}
            data={doctors}
            onView={handleView}
            onDelete={handleDelete}
            onRowClick={handleView}  // Make rows clickable
            searchPlaceholder="Search doctors by name, specialization..."
          />
        </div>
      </main>

      {/* Staff Form Modal (pre-set with Doctor role) */}
      <StaffFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        staff={selectedDoctor}  // Pass { role: 'Doctor' } to pre-select
        departments={mockDepartments}
        specializations={mockSpecializations}
      />
    </div>
  )
}
