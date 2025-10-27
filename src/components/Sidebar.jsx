import AdministratorSidebar from './AdministratorSidebar'
import ReceptionistSidebar from './ReceptionistSidebar'
import DoctorSidebar from './DoctorSidebar'

export default function Sidebar({ collapsed, setCollapsed, role = 'administrator' }) {
  if (role === 'receptionist') {
    return <ReceptionistSidebar collapsed={collapsed} setCollapsed={setCollapsed} />
  }

  if (role === 'doctor') {  // ← ADD THIS
    return <DoctorSidebar collapsed={collapsed} setCollapsed={setCollapsed} />
  }
  
  // Default to administrator
  return <AdministratorSidebar collapsed={collapsed} setCollapsed={setCollapsed} />
}
