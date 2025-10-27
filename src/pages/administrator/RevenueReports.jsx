import { useState } from 'react'
import { DollarSign, TrendingUp, Calendar, FileText, Download } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'

// Mock revenue data
const monthlyRevenue = [
  { month: 'Jan', revenue: 145000, expenses: 98000 },
  { month: 'Feb', revenue: 162000, expenses: 105000 },
  { month: 'Mar', revenue: 158000, expenses: 102000 },
  { month: 'Apr', revenue: 181000, expenses: 112000 },
  { month: 'May', revenue: 175000, expenses: 108000 },
  { month: 'Jun', revenue: 197000, expenses: 115000 },
]

const revenueByDepartment = [
  { name: 'Consultation', value: 450000, color: '#0891b2' },
  { name: 'Surgery', value: 320000, color: '#8b5cf6' },
  { name: 'Laboratory', value: 180000, color: '#10b981' },
  { name: 'Pharmacy', value: 250000, color: '#f59e0b' },
  { name: 'Emergency', value: 150000, color: '#ef4444' },
]

const recentTransactions = [
  { id: 1, patient: 'John Doe', type: 'Consultation', amount: 5000, date: '2025-10-24', status: 'Completed' },
  { id: 2, patient: 'Emma Watson', type: 'Surgery', amount: 45000, date: '2025-10-24', status: 'Completed' },
  { id: 3, patient: 'Mike Ross', type: 'Laboratory', amount: 2500, date: '2025-10-23', status: 'Completed' },
  { id: 4, patient: 'Rachel Green', type: 'Pharmacy', amount: 1200, date: '2025-10-23', status: 'Pending' },
  { id: 5, patient: 'Harvey Specter', type: 'Emergency', amount: 8000, date: '2025-10-23', status: 'Completed' },
]

export default function RevenueReports() {
  const [collapsed, setCollapsed] = useState(false)

  const totalRevenue = monthlyRevenue.reduce((sum, m) => sum + m.revenue, 0)
  const totalExpenses = monthlyRevenue.reduce((sum, m) => sum + m.expenses, 0)
  const netProfit = totalRevenue - totalExpenses

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <div className={`transition-all duration-300 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <TopNav collapsed={collapsed} role="administrator" />

        <div className="pt-16 p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Revenue & Reports</h1>
              <p className="text-gray-600">Financial overview and analytics</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors">
              <Download className="w-4 h-4" />
              Export Report
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <DollarSign className="w-10 h-10 text-green-600" />
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Total Revenue</h3>
              <p className="text-2xl font-bold text-gray-900">₹{(totalRevenue / 100000).toFixed(1)}L</p>
              <p className="text-xs text-green-600 mt-1">+12.5% from last period</p>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <DollarSign className="w-10 h-10 text-red-600" />
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Total Expenses</h3>
              <p className="text-2xl font-bold text-gray-900">₹{(totalExpenses / 100000).toFixed(1)}L</p>
              <p className="text-xs text-red-600 mt-1">+8.2% from last period</p>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <DollarSign className="w-10 h-10 text-cyan-600" />
                <TrendingUp className="w-5 h-5 text-cyan-600" />
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Net Profit</h3>
              <p className="text-2xl font-bold text-gray-900">₹{(netProfit / 100000).toFixed(1)}L</p>
              <p className="text-xs text-cyan-600 mt-1">+18.3% from last period</p>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Revenue vs Expenses */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-cyan-600" />
                Revenue vs Expenses
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => `₹${(value / 1000).toFixed(0)}K`} />
                  <Legend />
                  <Bar dataKey="revenue" fill="#0891b2" name="Revenue" />
                  <Bar dataKey="expenses" fill="#ef4444" name="Expenses" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Revenue by Department */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-600" />
                Revenue by Department
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={revenueByDepartment}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {revenueByDepartment.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `₹${(value / 1000).toFixed(0)}K`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white rounded-lg shadow border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Recent Transactions</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recentTransactions.map((transaction) => (
                    <tr key={transaction.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {transaction.patient}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {transaction.type}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                        ₹{transaction.amount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {new Date(transaction.date).toLocaleDateString('en-IN')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          transaction.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                        }`}>
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
