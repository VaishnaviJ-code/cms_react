import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Receipt, DollarSign, Printer, Eye, ChevronLeft, ChevronRight } from 'lucide-react'  // Added pagination icons
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import { billApi } from '@/services/receptionistApi'

export default function BillingPage() {
  const [collapsed, setCollapsed] = useState(false)
  const [filterDate, setFilterDate] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)  // New: Track page
  const [bills, setBills] = useState([])  // Will be array from results
  const [totalPages, setTotalPages] = useState(1)  // New: From count
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  // Fetch bills data with pagination
  useEffect(() => {
    const fetchBills = async () => {
      setLoading(true)
      setError('')
      setCurrentPage(1)  // Reset to page 1 on filter change
      try {
        const params = {
          page: currentPage,
          date: filterDate || undefined,
          status: filterStatus !== 'all' ? filterStatus : undefined
        }
        console.log('🔄 Fetching bills with params:', params)
        const response = await billApi.getBills(params)
        console.log('📥 Full API Response:', response)
        const apiData = response.data
        console.log('📊 API Data:', apiData, 'Is results array?', Array.isArray(apiData.results))
        
        // Extract results array and calculate total pages (assume page_size=20; adjust if different)
        const results = apiData.results || []
        setBills(results)
        const count = apiData.count || 0
        const pageSize = 20  // Match your DRF PAGE_SIZE (check settings.py or view)
        setTotalPages(Math.ceil(count / pageSize))
        
        if (results.length === 0) {
          console.log('⚠️ No bills in this page; total count:', count)
        }
      } catch (err) {
        console.error('❌ Failed to fetch bills:', err)
        setError('Failed to load bills data')
        setBills([])
        setTotalPages(1)
      } finally {
        setLoading(false)
      }
    }

    fetchBills()
  }, [currentPage, filterDate, filterStatus])  // Depend on page too

  // Safe filtering (now bills is always array)
  const filteredBills = bills.filter(bill => {
    const matchesDate = !filterDate || bill.date === filterDate
    const matchesStatus = filterStatus === 'all' || bill.status === filterStatus
    return matchesDate && matchesStatus
  })

  // Safe totals (parseFloat for safety)
  const totalRevenue = filteredBills
    .filter(b => b.status === 'Paid')
    .reduce((sum, b) => sum + (parseFloat(b.final_amount) || parseFloat(b.final) || 0), 0)
  const totalPending = filteredBills
    .filter(b => b.status === 'Pending')
    .reduce((sum, b) => sum + (parseFloat(b.final_amount) || parseFloat(b.final) || 0), 0)

  const handleViewBill = (billId) => {
    navigate(`/receptionist/generate-bill/${billId}`, { state: { billId } })
  }

  const handlePrintBill = (billId) => {
    window.open(`/receptionist/print-bill/${billId}`, '_blank')
  }

  // Pagination handlers
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading bills...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="receptionist" />
      
      {/* TopNav */}
      <TopNav collapsed={collapsed} role="receptionist" />
      
      {/* Main Content */}
      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center">
                <Receipt className="w-6 h-6 text-cyan-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Billing</h1>
                <p className="text-gray-600">{filteredBills.length} bills found (Page {currentPage} of {totalPages})</p>
              </div>
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-green-600">₹{totalRevenue.toLocaleString()}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending Payments</p>
                  <p className="text-2xl font-bold text-orange-600">₹{totalPending.toLocaleString()}</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Receipt className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Bills</p>
                  <p className="text-2xl font-bold text-blue-600">{filteredBills.length} (of {bills.length})</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Receipt className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Bills Table */}
          <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bill Number</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date & Time</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Discount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Final</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredBills.map((bill) => (
                    <tr key={bill.id || bill.bill_number} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-medium text-gray-900">{bill.bill_number || bill.id}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          bill.bill_type === 'Registration' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {bill.bill_type || bill.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <p className="font-medium text-gray-900">{bill.patient_name || bill.patientName}</p>
                          <p className="text-xs text-gray-500">{bill.patient_id || bill.patientId}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <p className="text-gray-900">{bill.date || bill.created_at?.split('T')[0]}</p>
                          <p className="text-xs text-gray-500">{bill.time || bill.created_at?.split('T')[1]?.slice(0,5)}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-gray-900">₹{bill.amount || bill.subtotal || 0}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-red-600">-₹{bill.discount_amount || bill.discount || 0}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-semibold text-gray-900">₹{bill.final_amount || bill.final || bill.grand_total || 0}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            bill.payment_status === 'Paid' ? 'bg-green-100 text-green-700' :
                            bill.payment_status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {bill.payment_status}
                          </span>
                          {bill.payment_mode && (
                            <p className="text-xs text-gray-500 mt-1">{bill.payment_mode}</p>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => handleViewBill(bill.id || bill.bill_number)}
                            className="p-1.5 hover:bg-blue-50 rounded-lg" 
                            title="View"
                          >
                            <Eye className="w-4 h-4 text-blue-600" />
                          </button>
                          <button 
                            onClick={() => handlePrintBill(bill.id || bill.bill_number)}
                            className="p-1.5 hover:bg-purple-50 rounded-lg" 
                            title="Print"
                          >
                            <Printer className="w-4 h-4 text-purple-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredBills.length === 0 && (
                    <tr>
                      <td colSpan="9" className="px-6 py-4 text-center text-gray-500">
                        No bills found matching the filters. {error && <span className="text-red-500 block">{error}</span>}
                        <br />
                        <small>Total bills in system: {totalPages * 20} (check Generate Bill or admin panel).</small>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Basic Pagination Controls (below table) */}
            {totalPages > 1 && (
              <div className="bg-gray-50 px-6 py-3 flex items-center justify-between border-t border-gray-200">
                <div className="text-sm text-gray-700">
                  Showing page {currentPage} of {totalPages} (Bills {((currentPage - 1) * 20) + 1} to {Math.min(currentPage * 20, totalPages * 20)})
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 rounded-lg"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-3 py-2 text-sm font-medium">Page {currentPage}</span>
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 rounded-lg"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
