import { useNavigate } from 'react-router-dom'
import { Heart, Calendar, Users, Activity, Phone, Mail, MapPin, ArrowRight } from 'lucide-react'

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-2.5 rounded-xl">
              <Heart className="w-6 h-6 text-white" fill="white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Life Care Hospital</h1>
              <p className="text-xs text-gray-500">Compassionate Care, Advanced Medicine</p>
            </div>
          </div>
          <button 
            onClick={() => navigate('/login')}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-medium py-2.5 px-6 rounded-lg transition-all shadow-sm hover:shadow-md flex items-center gap-2"
          >
            Staff Login
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-50 via-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Your Health,<br />Our Priority
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Providing exceptional healthcare services with state-of-the-art facilities 
              and compassionate medical professionals dedicated to your wellbeing.
            </p>
            <div className="flex gap-4 justify-center">
              <button className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all shadow-lg hover:shadow-xl">
                Book Appointment
              </button>
              <button className="bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-8 rounded-lg transition-all border-2 border-gray-200 hover:border-gray-300">
                Emergency
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-cyan-100 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-cyan-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">50+</div>
              <div className="text-gray-600">Expert Doctors</div>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Activity className="w-7 h-7 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">15+</div>
              <div className="text-gray-600">Specialities</div>
            </div>
            <div className="text-center">
              <div className="bg-cyan-100 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-7 h-7 text-cyan-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">24/7</div>
              <div className="text-gray-600">Emergency Care</div>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-7 h-7 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">10K+</div>
              <div className="text-gray-600">Patients Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-3">Our Services</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive healthcare solutions tailored to meet your medical needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { title: 'Emergency Care', desc: '24/7 immediate medical attention', icon: Activity },
              { title: 'Outpatient Services', desc: 'Consultations & diagnostic services', icon: Calendar },
              { title: 'Surgery & ICU', desc: 'Advanced surgical & critical care', icon: Heart },
              { title: 'Laboratory', desc: 'Comprehensive diagnostic testing', icon: Activity },
              { title: 'Pharmacy', desc: 'Full-service medication dispensing', icon: Heart },
              { title: 'Preventive Care', desc: 'Health screenings & wellness programs', icon: Users },
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-gray-200 hover:border-cyan-300 hover:shadow-lg transition-all">
                <service.icon className="w-10 h-10 text-cyan-600 mb-4" />
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h4>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-3">Get In Touch</h3>
              <p className="text-gray-600">We're here to help you with any questions or concerns</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                <p className="text-gray-600 text-sm">+91 1800-123-4567</p>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                <p className="text-gray-600 text-sm">info@lifecare.hospital</p>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Location</h4>
                <p className="text-gray-600 text-sm">123 Health Street, Medical District</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">&copy; 2025 Life Care Hospital. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
