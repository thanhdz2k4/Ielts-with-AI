import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Home, Headphones, BookOpen, PenTool, Mic, BarChart3, GraduationCap, Layers, BookMarked } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    { name: 'Trang chủ', href: '/', icon: Home },
    { name: 'AI Coach', href: '/ai-coach', icon: GraduationCap },
    { name: 'Chủ đề', href: '/topics', icon: Layers },
    { name: 'Từ vựng', href: '/vocabulary', icon: BookMarked },
    { name: 'Listening', href: '/listening', icon: Headphones },
    { name: 'Reading', href: '/reading', icon: BookOpen },
    { name: 'Writing', href: '/writing', icon: PenTool },
    { name: 'Speaking', href: '/speaking', icon: Mic },
    { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
  ]

  return (
    <nav className="bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md">
                <GraduationCap className="w-7 h-7 text-purple-600" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white">IELTS</span>
                <span className="text-xs text-purple-200">AI Smart Learning</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-purple-700 shadow-md font-semibold'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{item.name}</span>
                </Link>
              )
            })}
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <button className="px-5 py-2 text-white text-sm font-medium hover:bg-white/10 rounded-lg transition-all">Đăng nhập</button>
            <button className="px-5 py-2 bg-white text-purple-700 text-sm font-semibold rounded-lg hover:shadow-lg transition-all">Đăng ký</button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary-600 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-purple-700 border-t border-purple-500/30">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-purple-700 shadow-md font-semibold'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.name}</span>
                </Link>
              )
            })}
            <div className="pt-4 space-y-2">
              <button className="w-full px-4 py-2 text-white text-sm font-medium bg-white/10 rounded-lg hover:bg-white/20 transition-all">Đăng nhập</button>
              <button className="w-full px-4 py-2 bg-white text-purple-700 text-sm font-semibold rounded-lg hover:shadow-lg transition-all">Đăng ký</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
