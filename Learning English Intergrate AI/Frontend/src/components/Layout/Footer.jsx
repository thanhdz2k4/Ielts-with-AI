import { Link } from 'react-router-dom'
import { GraduationCap, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">IELTS AI</span>
            </div>
            <p className="text-sm">
              Nền tảng luyện thi IELTS thông minh với công nghệ AI tiên tiến, 
              giúp bạn đạt band điểm mục tiêu nhanh chóng và hiệu quả.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">IELTS Skills</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-primary-400 transition-colors">Trang chủ</Link></li>
              <li><Link to="/listening" className="hover:text-primary-400 transition-colors">Listening</Link></li>
              <li><Link to="/reading" className="hover:text-primary-400 transition-colors">Reading</Link></li>
              <li><Link to="/writing" className="hover:text-primary-400 transition-colors">Writing</Link></li>
              <li><Link to="/speaking" className="hover:text-primary-400 transition-colors">Speaking</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Tài nguyên</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary-400 transition-colors">IELTS Tips</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Band Score Guide</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Practice Tests</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Mock Exams</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Liên hệ</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Mail className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-sm">contact@ieltsai.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-sm">+84 123 456 789</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-sm">Hà Nội, Việt Nam</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} IELTS AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
