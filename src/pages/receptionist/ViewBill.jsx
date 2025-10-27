import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Printer, Receipt, User, Calendar, Stethoscope } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import TopNav from '../../components/TopNav';

export default function ViewBill() {
  const location = useLocation();
  const printRef = useRef();
  const [bill, setBill] = useState(location.state?.bill || null);
  const [loading, setLoading] = useState(!bill);

  useEffect(() => {
    if (!bill) {
      // Fetch if no state (from table click)
      const billId = location.pathname.split('/').pop();  // Extract ID
      fetchBill(billId);
    }
  }, []);

  const fetchBill = async (id) => {
    setLoading(true);
    try {
      const response = await billApi.getBill(id);  // Add to api: get(`/receptionist/bills/${id}/`)
      setBill(response.data);
    } catch (err) {
      console.error('Failed to fetch bill');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    setTimeout(() => window.print(), 100);
  };

  if (loading) return <div>Loading bill...</div>;
  if (!bill) return <div>Bill not found.</div>;

  // Render similar to GenerateBill.jsx but read-only (no inputs/edit)
  // Use bill.billitems for table, bill.finalamount, etc.
  // Include print styles like in GenerateBill.

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} role="receptionist" />
      <TopNav collapsed={collapsed} role="receptionist" />
      <main className={`transition-all duration-300 pt-20 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <div className="p-6">
          {/* Header with Print button */}
          <div className="flex justify-between mb-6">
            <h1 className="text-2xl font-bold">View Bill: {bill.billnumber}</h1>
            <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg">
              <Printer className="w-4 h-4" /> Print
            </button>
          </div>
          {/* Bill content ref={printRef} - copy structure from GenerateBill but static */}
          <div ref={printRef} className="bg-white p-8 rounded-lg shadow"> {/* Hospital header, details, table, totals */} </div>
        </div>
      </main>
      {/* Print styles in <style media="print">... </style> */}
    </div>
  );
}
