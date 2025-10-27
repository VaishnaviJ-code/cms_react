import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000/api'

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// ==================== PATIENT APIS ====================

export const patientAPI = {
  // Get all patients
  getAll: (params = {}) => {
    return api.get('/receptionist/patients/', { params })
  },

  // Get single patient
  getById: (id) => {
    return api.get(`/receptionist/patients/${id}/`)
  },

  // Register new patient
  register: (data) => {
    return api.post('/receptionist/patients/', data)
  },

  // Update patient
  update: (id, data) => {
    return api.put(`/receptionist/patients/${id}/`, data)
  },

  // Search patients
  search: (query) => {
    return api.get('/receptionist/patients/search/', { params: { q: query } })
  },
}

// ==================== APPOINTMENT APIS ====================

export const appointmentAPI = {
  // Get all appointments
  getAll: (params = {}) => {
    return api.get('/receptionist/appointments/', { params })
  },

  // Get single appointment
  getById: (id) => {
    return api.get(`/receptionist/appointments/${id}/`)
  },

  // Book appointment
  book: (data) => {
    return api.post('/receptionist/appointments/', data)
  },

  // Update appointment
  update: (id, data) => {
    return api.put(`/receptionist/appointments/${id}/`, data)
  },

  // Cancel appointment
  cancel: (id) => {
    return api.patch(`/receptionist/appointments/${id}/cancel/`)
  },

  // Confirm appointment
  confirm: (id) => {
    return api.patch(`/receptionist/appointments/${id}/confirm/`)
  },

  // Get available time slots
  getAvailableSlots: (doctorId, date) => {
    return api.get('/receptionist/appointments/available-slots/', {
      params: { doctor_id: doctorId, date }
    })
  },
}

// ==================== BILLING APIS ====================

// Billing API Module - This resolves the "billingAPI is not defined" error
const billingAPI = {
  // Fetch all bills with optional filters (date, status, patient_id, etc.)
  getBills: async (filters = {}) => {
    try {
      const params = new URLSearchParams()
      if (filters.date) params.append('date', filters.date)
      if (filters.status && filters.status !== 'all') params.append('status', filters.status)
      if (filters.patient_id) params.append('patient_id', filters.patient_id)
      if (filters.bill_type) params.append('bill_type', filters.bill_type)

      const response = await api.get('/receptionist/bills/', { params })
      return response
    } catch (error) {
      console.error('Error fetching bills:', error)
      throw error
    }
  },

  // Get a single bill by ID
  getBill: async (billId) => {
    try {
      const response = await api.get(`/receptionist/bills/${billId}/`)
      return response
    } catch (error) {
      console.error('Error fetching bill:', error)
      throw error
    }
  },

  // Create a new bill (integrates with GenerateBill.jsx)
  createBill: async (billData) => {
    try {
      const response = await api.post('/receptionist/bills/', billData)
      return response
    } catch (error) {
      console.error('Error creating bill:', error)
      throw error
    }
  },

  // Update bill (e.g., add items, change status)
  updateBill: async (billId, updateData) => {
    try {
      const response = await api.patch(`/receptionist/bills/${billId}/`, updateData)
      return response
    } catch (error) {
      console.error('Error updating bill:', error)
      throw error
    }
  },

  // Mark bill as paid (uses your BillViewSet @action('pay'))
  payBill: async (billId, paymentData = {}) => {
    try {
      const response = await api.post(`/receptionist/bills/${billId}/pay/`, paymentData)
      return response
    } catch (error) {
      console.error('Error paying bill:', error)
      throw error
    }
  },

  // Cancel bill (uses your BillViewSet @action('cancel'))
  cancelBill: async (billId, cancelData = { reason: '' }) => {
    try {
      const response = await api.post(`/receptionist/bills/${billId}/cancel/`, cancelData)
      return response
    } catch (error) {
      console.error('Error cancelling bill:', error)
      throw error
    }
  },

  // Generate PDF for printing/viewing (if backend endpoint exists; otherwise, handle client-side)
  generatePDF: async (billId) => {
    try {
      const response = await api.get(`/receptionist/bills/${billId}/pdf/`, { responseType: 'blob' })
      // Create downloadable blob URL if needed
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `bill-${billId}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      return response
    } catch (error) {
      console.error('Error generating PDF:', error)
      throw error
    }
  },

  // Fetch bill items for a specific bill
  getBillItems: async (billId) => {
    try {
      const response = await api.get(`/receptionist/bills/${billId}/items/`)
      return response
    } catch (error) {
      console.error('Error fetching bill items:', error)
      throw error
    }
  },
  // Add to billingAPI
  getBillByAppointment: async (appointmentId) => {
    try {
      const params = new URLSearchParams();
      params.append('appointment', appointmentId);
      const response = await api.get('/receptionist/bills/', { params });
      return response;
    } catch (error) {
      console.error('Error fetching bill by appointment:', error);
      throw error;
    }
  }

  
}



// ==================== DASHBOARD APIS ====================

export const dashboardAPI = {
  // Get dashboard stats
  getStats: () => {
    return api.get('/receptionist/dashboard/stats/')
  },

  // Get recent activity
  getActivity: () => {
    return api.get('/receptionist/dashboard/activity/')
  },
}

// ==================== DOCTOR APIS ====================

export const doctorAPI = {
  // Get all doctors
  getAll: (params = {}) => {
    return api.get('/receptionist/doctors/', { params })
  },

  // Get available doctors
  getAvailable: () => {
    return api.get('/receptionist/doctors/available/')
  },
}

export default {
  patient: patientAPI,
  appointment: appointmentAPI,
  billing: billingAPI,
  dashboard: dashboardAPI,
  doctor: doctorAPI,
}

export const billApi = billingAPI 