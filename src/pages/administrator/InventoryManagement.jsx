import { useState } from 'react'
import { Package, AlertTriangle, TrendingDown, TrendingUp } from 'lucide-react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import DataTable from '../../components/DataTable'

// Mock inventory data
const mockInventory = [
  { id: 1, name: 'Paracetamol 500mg', category: 'Pain Relief', quantity: 450, minStock: 200, price: 2.50, status: 'In Stock', supplier: 'MedSupply Co' },
  { id: 2, name: 'Amoxicillin 250mg', category: 'Antibiotic', quantity: 35, minStock: 50, price: 8.75, status: 'Low Stock', supplier: 'PharmaCare Ltd' },
  { id: 3, name: 'Insulin Injection', category: 'Diabetes', quantity: 120, minStock: 100, price: 25.00, status: 'In Stock', supplier: 'BioPharma Inc' },
  { id: 4, name: 'Surgical Gloves (Box)', category: 'Medical Supplies', quantity: 15, minStock: 30, price: 12.00, status: 'Critical', supplier: 'MedEquip Ltd' },
  { id: 5, name: 'Blood Pressure Monitor', category: 'Equipment', quantity: 8, minStock: 10, price: 450.00, status: 'Low Stock', supplier: 'TechMed Solutions' },
  { id: 6, name: 'Bandages (Roll)', category: 'First Aid', quantity: 200, minStock: 100, price: 1.50, status: 'In Stock', supplier: 'MedSupply Co' },
  { id: 7, name: 'Syringes (Pack)', category: 'Medical Supplies', quantity: 5, minStock: 50, price: 18.00, status: 'Critical', supplier: 'MedEquip Ltd' },
]

export default function InventoryManagement() {
  const [collapsed, setCollapsed] = useState(false)
  const [inventory, setInventory] = useState(mockInventory)

  // Calculate stats
  const totalItems = inventory.length
  const lowStockItems = inventory.filter(i => i.status === 'Low Stock' || i.status === 'Critical').length
  const totalValue = inventory.reduce((sum, item) => sum + (item.quantity * item.price), 0)

  const columns = [
    { header: 'Medicine/Item', accessor: 'name' },
    { header: 'Category', accessor: 'category' },
    { 
      header: 'Quantity', 
      accessor: 'quantity',
      render: (row) => (
        <div className="flex items-center gap-2">
          <span className="font-medium">{row.quantity}</span>
          {row.quantity < row.minStock && (
            <AlertTriangle className="w-4 h-4 text-red-500" />
          )}
        </div>
      )
    },
    { header: 'Min Stock', accessor: 'minStock' },
    { 
      header: 'Price', 
      accessor: 'price',
      render: (row) => `₹${row.price.toFixed(2)}`
    },
    { 
      header: 'Status', 
      accessor: 'status',
      render: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          row.status === 'In Stock' ? 'bg-green-100 text-green-700' :
          row.status === 'Low Stock' ? 'bg-orange-100 text-orange-700' :
          'bg-red-100 text-red-700'
        }`}>
          {row.status}
        </span>
      )
    },
    { header: 'Supplier', accessor: 'supplier' },
  ]

  const handleAdd = () => {
    alert('Add new inventory item')
  }

  const handleEdit = (row) => {
    alert(`Edit ${row.name}`)
  }

  const handleDelete = (row) => {
    if (confirm(`Delete ${row.name}?`)) {
      setInventory(inventory.filter(i => i.id !== row.id))
    }
  }

  const handleView = (row) => {
    alert(`View details for ${row.name}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <div className={`transition-all duration-300 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <TopNav collapsed={collapsed} role="administrator" />

        <div className="pt-16 p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Inventory Management</h1>
            <p className="text-gray-600">Track and manage hospital inventory</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <Package className="w-10 h-10 text-cyan-600" />
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Total Items</h3>
              <p className="text-2xl font-bold text-gray-900">{totalItems}</p>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <AlertTriangle className="w-10 h-10 text-red-600" />
                <TrendingDown className="w-5 h-5 text-red-600" />
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Low Stock Alerts</h3>
              <p className="text-2xl font-bold text-red-600">{lowStockItems}</p>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <Package className="w-10 h-10 text-green-600" />
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">Total Inventory Value</h3>
              <p className="text-2xl font-bold text-gray-900">₹{(totalValue / 1000).toFixed(1)}K</p>
            </div>
          </div>

          {/* Inventory Table */}
          <DataTable
            title="Inventory Items"
            columns={columns}
            data={inventory}
            onView={handleView}
            searchPlaceholder="Search by name, category, or supplier..."
        />
        </div>
      </div>
    </div>
  )
}
