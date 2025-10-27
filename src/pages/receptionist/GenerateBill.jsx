import { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Printer, Download, CheckCircle, X, DollarSign, Receipt, Edit2 } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import { billApi } from '@/services/receptionistApi'

export default function GenerateBill() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const printRef = useRef()

  const [billType, setBillType] = useState('consultation');  // Default to consultation
  const [relatedId, setRelatedId] = useState(null);  // Will be set from selectors (e.g., dropdown or input for ID)

  // Additional states for bill creation and preview
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentBill, setCurrentBill] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [paymentMode, setPaymentMode] = useState('cash');  // Default payment mode
  const [options, setOptions] = useState([]);  // For appointments/registrations dropdown

  // Get appointment and patient data from navigation state
  const appointmentData = location.state?.appointment || {}
  const patientData = location.state?.patient || {}
  
  // Bill data with editable charges
  const [billData, setBillData] = useState({
    billNumber: `BILL${Date.now()}`,
    billDate: new Date().toISOString().split('T')[0],
    patient: {
      id: patientData.patientId || 'P00001',
      name: patientData.fullName || 'Rajesh Kumar',
      phone: patientData.phoneNumber || '9876543210',
      age: patientData.age || 47,
      gender: patientData.gender || 'M'
    },
    appointment: {
      doctor: appointmentData.doctor || 'Dr. Arun Kumar',
      specialization: appointmentData.specialization || 'Cardiologist',
      date: appointmentData.date || new Date().toISOString().split('T')[0],
      time: appointmentData.time || '10:00 AM',
      tokenNumber: appointmentData.tokenNumber || '045'
    },
    charges: {
      registrationFee: patientData.isFirstVisit ? 500 : 0,
      consultationFee: 800,
      discount: 0,
      discountPercent: 0
    }
  })

  // Fetch options based on billType
  useEffect(() => {
    const fetchOptions = async () => {
      setLoading(true);
      try {
        let data;
        if (billType === 'consultation') {
          // Assume API to fetch completed appointments
          const response = await billApi.getAppointments({ status: 'completed' });
          data = response.data || [];
        } else if (billType === 'registration') {
          // Assume API to fetch active registrations
          const response = await billApi.getRegistrations({ is_active: true });
          data = response.data || [];
        }
        setOptions(data);
        setRelatedId(null);  // Reset selection on type change
      } catch (err) {
        console.error('Failed to fetch options:', err);
        setError('Failed to load options');
      } finally {
        setLoading(false);
      }
    };

    if (billType) {
      fetchOptions();
    }
  }, [billType]);

  const handleCreateBill = async () => {
    if (!relatedId) {
      setError('Please select a related appointment or registration');
      return;
    }
    setLoading(true);
    setError('');  // Clear previous errors
    try {
      let response;
      if (billType === 'consultation') {
        response = await billApi.createFromAppointment(relatedId);
      } else if (billType === 'registration') {
        response = await billApi.createFromRegistration(relatedId);
      } else {
        throw new Error('Invalid bill type selected');
      }
      const billDataResponse = response.data.data;  // Matches backend response structure
      
      // Optional: Generate items if not auto-done (your model likely handles this in save())
      // await billApi.generateItems(billDataResponse.id);
      
      // Preview and optionally process payment
      setCurrentBill(billDataResponse);
      setShowPreview(true);
      
      // Auto-process payment if immediate (e.g., cash)
      if (paymentMode) {
        await billApi.processPayment(billDataResponse.id, paymentMode);
        // Refresh or notify
      }
      
      console.log('Bill created:', billDataResponse);  // For debugging
    } catch (error) {
      console.error('Bill creation error:', error.response?.data?.message || error.message);
      setError('Failed to create bill: ' + (error.response?.data?.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const [isEditMode, setIsEditMode] = useState(false)

  // Calculate totals
  const subtotal = billData.charges.registrationFee + billData.charges.consultationFee
  const discountAmount = (subtotal * billData.charges.discountPercent) / 100 + billData.charges.discount
  const total = subtotal - discountAmount
  const tax = total * 0.18 // 18% GST
  const grandTotal = total + tax

  const handleChargeChange = (field, value) => {
    const numValue = parseFloat(value) || 0
    setBillData(prev => ({
      ...prev,
      charges: {
        ...prev.charges,
        [field]: numValue
      }
    }))
  }

  const handlePrint = () => {
    // Hide print button and edit mode before printing
    setIsEditMode(false)
    
    setTimeout(() => {
      window.print()
    }, 100)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="receptionist" />
      
      <TopNav collapsed={collapsed} role="receptionist" />
      
      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between print:hidden">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Receipt className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Generate Bill</h1>
                <p className="text-gray-600">Appointment billing details</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsEditMode(!isEditMode)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                  isEditMode 
                    ? 'bg-orange-100 text-orange-700 border border-orange-300' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Edit2 className="w-4 h-4" />
                {isEditMode ? 'Done Editing' : 'Edit Amounts'}
              </button>
              <button
                onClick={handleCreateBill}
                disabled={loading || !relatedId}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                  loading || !relatedId
                    ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                    : 'bg-green-500 text-white hover:bg-green-600'
                }`}
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  <Receipt className="w-4 h-4" />
                )}
                {loading ? 'Generating...' : 'Generate Bill'}
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
              >
                <Printer className="w-4 h-4" />
                Print Bill
              </button>
              <button
                onClick={() => navigate('/receptionist/appointments')}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <X className="w-4 h-4" />
                Close
              </button>
            </div>
          </div>

          {/* Bill Type and Related ID Selection (Non-printable) */}
          <div className="max-w-4xl mx-auto mb-6 print:hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 rounded-lg shadow border">
              <div>
                <label htmlFor="billType" className="block text-sm font-medium text-gray-700 mb-2">
                  Bill Type
                </label>
                <select
                  id="billType"
                  value={billType}
                  onChange={(e) => setBillType(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={loading}
                >
                  <option value="consultation">Consultation (from Appointment)</option>
                  <option value="registration">Registration/Renewal (from Registration)</option>
                </select>
              </div>

              <div>
                <label htmlFor="relatedId" className="block text-sm font-medium text-gray-700 mb-2">
                  Select {billType === 'consultation' ? 'Appointment' : 'Registration'}
                </label>
                <select
                  id="relatedId"
                  value={relatedId || ''}
                  onChange={(e) => setRelatedId(e.target.value ? parseInt(e.target.value) : null)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={loading || options.length === 0}
                  required
                >
                  <option value="">-- Select {billType === 'consultation' ? 'Appointment' : 'Registration'} --</option>
                  {options.map((option) => (
                    <option key={option.id} value={option.id}>
                      {billType === 'consultation' 
                        ? `${option.patient?.full_name || 'Unknown'} - ${option.appointment_date} ${option.appointment_time_slot}`
                        : `${option.patient?.full_name || 'Unknown'} - Reg: ${option.patient_reg_number || option.id}`
                      }
                    </option>
                  ))}
                </select>
                {loading && options.length === 0 && <p className="text-sm text-gray-500 mt-1">Loading options...</p>}
                {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
              </div>

              {/* Payment Mode Selector */}
              <div className="md:col-span-2">
                <label htmlFor="paymentMode" className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Mode (Optional for auto-processing)
                </label>
                <select
                  id="paymentMode"
                  value={paymentMode}
                  onChange={(e) => setPaymentMode(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="cash">Cash</option>
                  <option value="card">Card</option>
                  <option value="upi">UPI</option>
                </select>
              </div>
            </div>
          </div>

          {/* Edit Mode Notice */}
          {isEditMode && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-start gap-3 print:hidden">
              <Edit2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-orange-900">Edit Mode Active</p>
                <p className="text-sm text-orange-700 mt-1">
                  You can now modify charges. Changes will reflect in the final bill.
                </p>
              </div>
            </div>
          )}

          {/* Bill Preview - Printable */}
          <div id="bill-content" ref={printRef} className="bg-white rounded-lg shadow border border-gray-200 p-8 print:shadow-none print:border-0">
            {/* Hospital Header */}
            <div className="text-center mb-8 pb-6 border-b-2 border-gray-200">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Life Care Hospital</h1>
              <p className="text-gray-600">123 MG Road, Bangalore, Karnataka - 560001</p>
              <p className="text-gray-600">Phone: +91 80 1234 5678 | Email: info@lifecare.com</p>
              <p className="text-sm text-gray-500 mt-2">GST No: 29XXXXX1234X1ZX</p>
            </div>

            {/* Bill Details */}
            <div className="flex justify-between mb-8">
              <div>
                <p className="text-sm text-gray-500 mb-1">Bill Number</p>
                <p className="text-lg font-bold text-gray-900">{billData.billNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 mb-1">Bill Date</p>
                <p className="text-lg font-semibold text-gray-900">
                  {new Date(billData.billDate).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                  })}
                </p>
              </div>
            </div>

            {/* Patient & Appointment Info */}
            <div className="grid grid-cols-2 gap-6 mb-8 p-4 bg-gray-50 rounded-lg print:bg-gray-100">
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Patient Details</h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-500">ID:</span>
                    <span className="ml-2 font-semibold text-gray-900">{billData.patient.id}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Name:</span>
                    <span className="ml-2 font-semibold text-gray-900">{billData.patient.name}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Age/Gender:</span>
                    <span className="ml-2 font-semibold text-gray-900">
                      {billData.patient.age} years / {billData.patient.gender === 'M' ? 'Male' : 'Female'}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Phone:</span>
                    <span className="ml-2 font-semibold text-gray-900">{billData.patient.phone}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Appointment Details</h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-500">Doctor:</span>
                    <span className="ml-2 font-semibold text-gray-900">{billData.appointment.doctor}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Specialization:</span>
                    <span className="ml-2 font-semibold text-gray-900">{billData.appointment.specialization}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Date:</span>
                    <span className="ml-2 font-semibold text-gray-900">
                      {new Date(billData.appointment.date).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Time:</span>
                    <span className="ml-2 font-semibold text-gray-900">{billData.appointment.time}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Token:</span>
                    <span className="ml-2 font-semibold text-gray-900">#{billData.appointment.tokenNumber}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bill Items Table */}
            <div className="mb-8">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Amount (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {billData.charges.registrationFee > 0 && (
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-900">
                        Registration Fee
                        <span className="ml-2 text-xs text-gray-500">(First Visit)</span>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-right">
                        {isEditMode ? (
                          <input
                            type="number"
                            value={billData.charges.registrationFee}
                            onChange={(e) => handleChargeChange('registrationFee', e.target.value)}
                            className="w-32 px-3 py-1 border border-gray-300 rounded text-right print:border-0"
                            step="50"
                          />
                        ) : (
                          `₹${billData.charges.registrationFee.toFixed(2)}`
                        )}
                      </td>
                    </tr>
                  )}
                  <tr>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      Consultation Fee - {billData.appointment.specialization}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 text-right">
                      {isEditMode ? (
                        <input
                          type="number"
                          value={billData.charges.consultationFee}
                          onChange={(e) => handleChargeChange('consultationFee', e.target.value)}
                          className="w-32 px-3 py-1 border border-gray-300 rounded text-right print:border-0"
                          step="50"
                        />
                      ) : (
                        `₹${billData.charges.consultationFee.toFixed(2)}`
                      )}
                    </td>
                  </tr>
                </tbody>
                <tfoot className="border-t-2 border-gray-300">
                  <tr>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900">Subtotal</td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900 text-right">
                      ₹{subtotal.toFixed(2)}
                    </td>
                  </tr>
                  <tr className="text-green-600">
                    <td className="px-4 py-2 text-sm">
                      Discount
                      {isEditMode && (
                        <div className="flex gap-2 mt-2">
                          <input
                            type="number"
                            value={billData.charges.discount}
                            onChange={(e) => handleChargeChange('discount', e.target.value)}
                            placeholder="Fixed ₹"
                            className="w-24 px-2 py-1 border border-gray-300 rounded text-gray-900 print:border-0"
                          />
                          <input
                            type="number"
                            value={billData.charges.discountPercent}
                            onChange={(e) => handleChargeChange('discountPercent', e.target.value)}
                            placeholder="%"
                            max="100"
                            className="w-20 px-2 py-1 border border-gray-300 rounded text-gray-900 print:border-0"
                          />
                        </div>
                      )}
                      {!isEditMode && billData.charges.discountPercent > 0 && ` (${billData.charges.discountPercent}%)`}
                    </td>
                    <td className="px-4 py-2 text-sm text-right">
                      {discountAmount > 0 ? `-₹${discountAmount.toFixed(2)}` : '-'}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 text-sm text-gray-900">Tax (GST 18%)</td>
                    <td className="px-4 py-2 text-sm text-gray-900 text-right">
                      ₹{tax.toFixed(2)}
                    </td>
                  </tr>
                  <tr className="bg-blue-50">
                    <td className="px-4 py-4 text-lg font-bold text-gray-900">Grand Total</td>
                    <td className="px-4 py-4 text-lg font-bold text-blue-600 text-right">
                      ₹{grandTotal.toFixed(2)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Footer */}
            <div className="pt-6 border-t border-gray-200">
              <div className="text-center space-y-2">
                <p className="text-sm text-gray-600">Thank you for choosing Life Care Hospital!</p>
                <p className="text-xs text-gray-500">
                  This is a computer-generated bill and does not require a signature.
                </p>
                <p className="text-xs text-gray-500 mt-4">
                  For any queries, please contact: <a href="mailto:billing@lifecare.com">billing@lifecare.com</a>
                </p>
              </div>
            </div>

            {/* Authorized Signature (Print only) */}
            <div className="mt-12 pt-6 border-t border-gray-200 hidden print:block">
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-8">Received By:</p>
                  <div className="border-t border-gray-400 w-48 pt-2">
                    <p className="text-xs text-gray-500">Patient Signature</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-8">Authorized By:</p>
                  <div className="border-t border-gray-400 w-48 pt-2">
                    <p className="text-xs text-gray-500">Receptionist Signature</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Success Message or Preview */}
          {showPreview && currentBill ? (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3 print:hidden mt-4">
              <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-blue-900">Bill Preview Ready!</p>
                <p className="text-sm text-blue-700 mt-1">
                  Bill ID: {currentBill.id} | Total: ₹{currentBill.grand_total || grandTotal.toFixed(2)} | Payment: {paymentMode}.
                  You can now edit, print, or process further.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3 print:hidden">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-green-900">Ready to Generate Bill!</p>
                <p className="text-sm text-green-700 mt-1">
                  Select bill type, related item, and payment mode. Then click Generate Bill to create and preview.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Print Styles */}
      <style>{`
        @media print {
          /* Reset all body styles for print */
          body {
            margin: 0 !important;
            padding: 0 !important;
          }
          
          /* Hide everything except bill */
          body * {
            visibility: hidden;
          }
          
          /* Show only the bill content */
          #bill-content,
          #bill-content * {
            visibility: visible !important;
          }
          
          /* Position bill at top-left of page */
          #bill-content {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 20mm !important;
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
          }
          
          /* Hide print-specific hidden elements */
          .print\\:hidden {
            display: none !important;
            visibility: hidden !important;
          }
          
          /* Show print-specific visible elements */
          .print\\:block {
            display: block !important;
            visibility: visible !important;
          }
          
          /* Remove shadows and borders */
          .print\\:shadow-none {
            box-shadow: none !important;
          }
          
          .print\\:border-0 {
            border: 0 !important;
          }
          
          /* Preserve background colors */
          .print\\:bg-gray-100 {
            background-color: #f3f4f6 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color-adjust: exact !important;
          }
          
          /* Ensure tables print properly */
          table {
            page-break-inside: avoid;
            width: 100% !important;
          }
          
          thead {
            display: table-header-group;
          }
          
          tr {
            page-break-inside: avoid;
          }
        }
        
        /* Page settings */
        @page {
          size: A4 portrait;
          margin: 15mm 15mm 15mm 15mm;
        }
      `}</style>
    </div>
  )
}
