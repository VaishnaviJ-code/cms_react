import { useState, useEffect } from 'react'
import Modal from '../../components/Modal'

export default function StaffFormModal({ isOpen, onClose, onSubmit, staff = null, departments = [], specializations = [] }) {
  const [formData, setFormData] = useState({
    staff_name: '',
    date_of_birth: '',
    email: '',
    phone: '',
    gender: 'Male',
    address: '',
    experience: 0,
    joining_date: new Date().toISOString().split('T')[0],
    role: 'Doctor',
    is_active: 1,
    password: '',
    // Doctor-specific fields
    department_id: '',
    specialization_id: '',
    consultation_fee: '',
  })

  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)

  useEffect(() => {
    if (staff) {
      setFormData({
        staff_name: staff.staff_name || '',
        date_of_birth: staff.date_of_birth || '',
        email: staff.email || '',
        phone: staff.phone || '',
        gender: staff.gender || 'Male',
        address: staff.address || '',
        experience: staff.experience || 0,
        joining_date: staff.joining_date || new Date().toISOString().split('T')[0],
        role: staff.role || 'Doctor',
        is_active: staff.is_active !== undefined ? staff.is_active : 1,
        password: '', // Don't populate password on edit
        department_id: staff.department_id || '',
        specialization_id: staff.specialization_id || '',
        consultation_fee: staff.consultation_fee || '',
      })
    } else {
      setFormData({
        staff_name: '',
        date_of_birth: '',
        email: '',
        phone: '',
        gender: 'Male',
        address: '',
        experience: 0,
        joining_date: new Date().toISOString().split('T')[0],
        role: 'Doctor',
        is_active: 1,
        password: '',
        department_id: '',
        specialization_id: '',
        consultation_fee: '',
      })
    }
    setErrors({})
  }, [staff, isOpen])

  const validate = () => {
    const newErrors = {}

    // Staff Name (max 20 chars)
    if (!formData.staff_name.trim()) {
      newErrors.staff_name = 'Name is required'
    } else if (formData.staff_name.length > 20) {
      newErrors.staff_name = 'Name must be 20 characters or less'
    }

    // Date of Birth
    if (!formData.date_of_birth) {
      newErrors.date_of_birth = 'Date of birth is required'
    } else {
      const today = new Date()
      const dob = new Date(formData.date_of_birth)
      const age = today.getFullYear() - dob.getFullYear()
      if (age < 18) {
        newErrors.date_of_birth = 'Must be at least 18 years old'
      }
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }

    // Phone (exactly 10 digits)
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required'
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone must be exactly 10 digits'
    }

    // Address
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required'
    }

    // Experience
    if (formData.experience < 0) {
      newErrors.experience = 'Experience cannot be negative'
    }

    // Joining Date
    if (!formData.joining_date) {
      newErrors.joining_date = 'Joining date is required'
    }

    // Password (only for new staff)
    if (!staff && !formData.password) {
      newErrors.password = 'Password is required for new staff'
    } else if (!staff && formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    // Doctor-specific validation
    if (formData.role === 'Doctor') {
      if (!formData.department_id) {
        newErrors.department_id = 'Department is required for doctors'
      }
      if (!formData.specialization_id) {
        newErrors.specialization_id = 'Specialization is required for doctors'
      }
      if (!formData.consultation_fee || formData.consultation_fee <= 0) {
        newErrors.consultation_fee = 'Valid consultation fee is required'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validate()) {
      onSubmit({
        ...formData,
        staff_id: staff?.staff_id || undefined,
      })
      onClose()
    }
  }

  const handleChange = (e) => {
    const { name, value, type } = e.target
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'number' ? parseFloat(value) || 0 : value 
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={staff ? 'Edit Staff Member' : 'Add New Staff Member'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Staff Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="staff_name"
              value={formData.staff_name}
              onChange={handleChange}
              maxLength={20}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none ${
                errors.staff_name ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter full name (max 20 chars)"
            />
            {errors.staff_name && <p className="text-red-500 text-xs mt-1">{errors.staff_name}</p>}
          </div>

          {/* Date of Birth */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date of Birth <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="date_of_birth"
              value={formData.date_of_birth}
              onChange={handleChange}
              max={new Date().toISOString().split('T')[0]}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none ${
                errors.date_of_birth ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.date_of_birth && <p className="text-red-500 text-xs mt-1">{errors.date_of_birth}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="email@example.com"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              maxLength={10}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none ${
                errors.phone ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="10-digit phone number"
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gender <span className="text-red-500">*</span>
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Others">Others</option>
            </select>
          </div>

          {/* Role */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role <span className="text-red-500">*</span>
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
            >
              <option value="Admin">Admin</option>
              <option value="Doctor">Doctor</option>
              <option value="Pharmacist">Pharmacist</option>
              <option value="Receptionist">Receptionist</option>
            </select>
          </div>

          {/* Experience */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Experience (Years) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              min={0}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none ${
                errors.experience ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.experience && <p className="text-red-500 text-xs mt-1">{errors.experience}</p>}
          </div>

          {/* Joining Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Joining Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="joining_date"
              value={formData.joining_date}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none ${
                errors.joining_date ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.joining_date && <p className="text-red-500 text-xs mt-1">{errors.joining_date}</p>}
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status <span className="text-red-500">*</span>
            </label>
            <select
              name="is_active"
              value={formData.is_active}
              onChange={(e) => setFormData(prev => ({ ...prev, is_active: parseInt(e.target.value) }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
            >
              <option value={1}>Active</option>
              <option value={0}>Inactive</option>
            </select>
          </div>

          {/* Password (only for new staff) */}
          {!staff && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none ${
                  errors.password ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Minimum 6 characters"
              />
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>
          )}
        </div>

        {/* Address - Full Width */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Address <span className="text-red-500">*</span>
          </label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows={3}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none ${
              errors.address ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter full address"
          />
          {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
        </div>

        {/* Doctor-Specific Fields */}
        {formData.role === 'Doctor' && (
          <div className="border-t border-gray-200 pt-4 mt-4">
            <h3 className="text-md font-semibold text-gray-900 mb-3">Doctor Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Department */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Department <span className="text-red-500">*</span>
                </label>
                <select
                  name="department_id"
                  value={formData.department_id}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none ${
                    errors.department_id ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                  ))}
                </select>
                {errors.department_id && <p className="text-red-500 text-xs mt-1">{errors.department_id}</p>}
              </div>

              {/* Specialization */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Specialization <span className="text-red-500">*</span>
                </label>
                <select
                  name="specialization_id"
                  value={formData.specialization_id}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none ${
                    errors.specialization_id ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Specialization</option>
                  {specializations.map(spec => (
                    <option key={spec.id} value={spec.id}>{spec.name}</option>
                  ))}
                </select>
                {errors.specialization_id && <p className="text-red-500 text-xs mt-1">{errors.specialization_id}</p>}
              </div>

              {/* Consultation Fee */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Consultation Fee (₹) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="consultation_fee"
                  value={formData.consultation_fee}
                  onChange={handleChange}
                  min={0}
                  step="0.01"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none ${
                    errors.consultation_fee ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="0.00"
                />
                {errors.consultation_fee && <p className="text-red-500 text-xs mt-1">{errors.consultation_fee}</p>}
              </div>
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-lg transition-colors"
          >
            {staff ? 'Update Staff' : 'Add Staff'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
