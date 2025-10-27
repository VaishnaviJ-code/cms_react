// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { Heart, ArrowLeft, Eye, EyeOff, Loader2 } from 'lucide-react'
// import api from '../api/axios'

// export default function LoginPage() {
//   const navigate = useNavigate()
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [showPassword, setShowPassword] = useState(false)
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)

//   const handleLogin = async (e) => {
//     e.preventDefault()
//     setError('')
//     setLoading(true)

//     try {
//       // Call simple check endpoint (NO authentication required!)
//       const response = await api.post('/authentication/check/', {
//         email,
//         password,
//       })

//       if (response.data.success) {
//         const { user } = response.data
        
//         // Store user data (no tokens needed for now)
//         localStorage.setItem('user', JSON.stringify(user))
        
//         // Navigate based on role
//         const roleRoutes = {
//           'Administrator': '/administrator/dashboard',
//           'Doctor': '/doctor/dashboard',
//           'Receptionist': '/receptionist/dashboard',
//           'Lab Technician': '/lab-technician/dashboard',
//           'Pharmacist': '/pharmacist/dashboard',
//         }

//         const dashboardRoute = roleRoutes[user.role]
//         if (dashboardRoute) {
//           navigate(dashboardRoute)
//         }
//       }
//     } catch (err) {
//       console.error('Login error:', err)
//       if (err.response?.data?.error) {
//         setError(err.response.data.error)
//       } else {
//         setError('Login failed. Please try again.')
//       }
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-white flex items-center justify-center p-4">
//       {/* Back Button */}
//       <button
//         onClick={() => navigate('/')}
//         className="absolute top-6 left-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
//       >
//         <ArrowLeft className="w-5 h-5" />
//         <span className="font-medium">Back</span>
//       </button>

//       {/* Logo */}
//       <div className="absolute top-6 right-6 flex items-center gap-2">
//         <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-2 rounded-lg">
//           <Heart className="w-5 h-5 text-white" fill="white" />
//         </div>
//         <span className="font-bold text-gray-900">Life Care Hospital</span>
//       </div>

//       <div className="w-full max-w-md">
//         <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
//           <div className="flex justify-center mb-6">
//             <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-4 rounded-xl">
//               <Heart className="w-10 h-10 text-white" fill="white" />
//             </div>
//           </div>

//           <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
//             Staff Login
//           </h2>
//           <p className="text-gray-600 text-center mb-8">Enter your credentials to access the system</p>

//           {error && (
//             <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 text-sm">
//               {error}
//             </div>
//           )}

//           <form onSubmit={handleLogin} className="space-y-5">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all"
//                 placeholder="Enter your email"
//                 required
//                 disabled={loading}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Password
//               </label>
//               <div className="relative">
//                 <input
//                   type={showPassword ? 'text' : 'password'}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all pr-12"
//                   placeholder="Enter your password"
//                   required
//                   disabled={loading}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
//                   disabled={loading}
//                 >
//                   {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                 </button>
//               </div>
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition-all shadow-lg hover:shadow-xl disabled:cursor-not-allowed flex items-center justify-center gap-2"
//             >
//               {loading ? (
//                 <>
//                   <Loader2 className="w-5 h-5 animate-spin" />
//                   Logging in...
//                 </>
//               ) : (
//                 'Login'
//               )}
//             </button>
//           </form>
//         </div>

//         <div className="mt-6 bg-white rounded-lg shadow p-4 border border-gray-200">
//           <p className="text-sm font-semibold text-gray-700 mb-2">🔌 Connected to Database</p>
//           <p className="text-xs text-gray-600">Uses real staff records from your database</p>
//         </div>
//       </div>
//     </div>
//   )
// }

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, ArrowLeft, Eye, EyeOff, Loader2 } from 'lucide-react'

// Mock credentials - works without backend
const MOCK_USERS = {
  'admin@hospital.com': { password: 'admin123', role: 'Administrator', name: 'Admin User' },
  'doctor@hospital.com': { password: 'doctor123', role: 'Doctor', name: 'Dr. Smith' },
  'receptionist@hospital.com': { password: 'recept123', role: 'Receptionist', name: 'Jane Doe' },
}

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    setTimeout(() => {
      const user = MOCK_USERS[email]
      
      if (!user || user.password !== password) {
        setError('Invalid email or password')
        setLoading(false)
        return
      }

      localStorage.setItem('user', JSON.stringify({ ...user, email }))

      const routes = {
        'Administrator': '/administrator/dashboard',
        'Doctor': '/doctor/dashboard',
        'Receptionist': '/receptionist/dashboard',
      }

      navigate(routes[user.role] || '/')
      setLoading(false)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-white flex items-center justify-center p-4">
      <button onClick={() => navigate('/')} className="absolute top-6 left-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back</span>
      </button>

      <div className="absolute top-6 right-6 flex items-center gap-2">
        <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-2 rounded-lg">
          <Heart className="w-5 h-5 text-white" fill="white" />
        </div>
        <span className="font-bold text-gray-900">Life Care Hospital</span>
      </div>

      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-4 rounded-xl">
              <Heart className="w-10 h-10 text-white" fill="white" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">Staff Login</h2>
          <p className="text-gray-600 text-center mb-8">Enter your credentials to access the system</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none pr-12"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              {loading ? <><Loader2 className="w-5 h-5 animate-spin" />Logging in...</> : 'Login'}
            </button>
          </form>
        </div>

        <div className="mt-6 bg-white rounded-lg shadow p-4">
          <p className="text-sm font-semibold text-gray-700 mb-2">✨ Demo Mode - Test Credentials:</p>
          <div className="space-y-1 text-xs text-gray-600">
            <p>👨‍💼 admin@hospital.com / admin123</p>
            <p>👨‍⚕️ doctor@hospital.com / doctor123</p>
            <p>👩‍💼 receptionist@hospital.com / recept123</p>
          </div>
        </div>
      </div>
    </div>
  )
}
