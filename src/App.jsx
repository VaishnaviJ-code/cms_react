import { Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'

import AdministratorDashboard from './pages/administrator/AdministratorDashboard'
import StaffManagement from './pages/administrator/StaffManagement'
import InventoryManagement from './pages/administrator/InventoryManagement'
import AppointmentsManagement from './pages/administrator/AppointmentsManagement'
import RevenueReports from './pages/administrator/RevenueReports'
import DoctorsPage from './pages/administrator/DoctorsPage'
import DepartmentsPage from './pages/administrator/DepartmentsPage'
import ViewStaff from './pages/administrator/ViewStaff'
import DepartmentDetail from './pages/administrator/DepartmentDetail'

import ReceptionistDashboard from './pages/receptionist/ReceptionistDashboard'
import AppointmentsList from './pages/receptionist/AppointmentsList'
import BillingPage from './pages/receptionist/BillingPage'
import BookAppointment from './pages/receptionist/BookAppointment'
import PatientRegistration from './pages/receptionist/PatientRegistration'
// import SearchPatient from './pages/receptionist/SearchPatient'
import PatientsList from './pages/receptionist/PatientsList'
import PatientDetails from './pages/receptionist/PatientDetails'
import EditPatient from './pages/receptionist/EditPatient'
import GenerateBill from './pages/receptionist/GenerateBill'
import ViewAppointmentDetails from './pages/receptionist/ViewAppointmentDetails'
import EditAppointment from './pages/receptionist/EditAppointment'

import DoctorDashboard from './pages/doctor/DoctorDashboard'
import StartConsultation from './pages/doctor/StartConsultation'
import SelectPatient from './pages/doctor/SelectPatient'
import DoctorAppointments from './pages/doctor/DoctorAppointments'
import ConsultationHistory from './pages/doctor/ConsultationHistory'
import DoctorPatients from './pages/doctor/DoctorPatients'
import PatientDetail from './pages/doctor/PatientDetail'
import WritePrescription from './pages/doctor/WritePrescription'
import ScheduleFollowup from './pages/doctor/ScheduleFollowup'


function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />

      {/* administrator */}
      <Route path="/administrator/dashboard" element={<AdministratorDashboard />} />
      <Route path="/administrator/staff" element={<StaffManagement />} />
      <Route path="/administrator/inventory" element={<InventoryManagement />} />
      <Route path="/administrator/appointments" element={<AppointmentsManagement />} />
      <Route path="/administrator/revenue" element={<RevenueReports />} />
      <Route path="/administrator/doctors" element={<DoctorsPage />} />
      <Route path="/administrator/departments" element={<DepartmentsPage />} />
      <Route path="/administrator/departments/:id" element={<DepartmentDetail />} />
      <Route path="/administrator/staff/:id" element={<ViewStaff />} />

      {/* // Receptionist Routes */}
      <Route path="/receptionist/dashboard" element={<ReceptionistDashboard />} />
      <Route path="/receptionist/patients" element={<PatientsList />} />
      <Route path="/receptionist/register-patient" element={<PatientRegistration />} />
      <Route path="/receptionist/appointments" element={<AppointmentsList />} />
      <Route path="/receptionist/book-appointment" element={<BookAppointment />} />
      <Route path="/receptionist/billing" element={<BillingPage />} />
      {/* <Route path="/receptionist/search" element={<SearchPatient />} /> */}
      <Route path="/receptionist/patients/:id" element={<PatientDetails />} />
      <Route path="/receptionist/patients/:id/edit" element={<EditPatient />} />
      <Route path="/receptionist/generate-bill" element={<GenerateBill />} />
      <Route path="/receptionist/appointments/:id" element={<ViewAppointmentDetails />} />  {/* ✅ NEW */}
      <Route path="/receptionist/appointments/edit/:id" element={<EditAppointment />} />  {/* ✅ NEW */}

      {/* Doctor routes */}
      <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
      <Route path="/doctor/start-consultation" element={<SelectPatient />} />      {/* ✅ Patient selection page */}
      <Route path="/doctor/consultation/new" element={<StartConsultation />} />
      <Route path="/doctor/appointments" element={<DoctorAppointments />} />
      <Route path="/doctor/consultations" element={<ConsultationHistory />} />
      <Route path="/doctor/patients" element={<DoctorPatients />} />
      <Route path="/doctor/patients/:id" element={<PatientDetail />} />
      <Route path="/doctor/prescription/new" element={<WritePrescription />} />
      <Route path="/doctor/schedule-followup" element={<ScheduleFollowup />} />


    </Routes>
  )
}

export default App
