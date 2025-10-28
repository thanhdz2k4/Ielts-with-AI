import { Link } from 'react-router-dom'
import { Headphones, BookOpen, PenTool, Mic, TrendingUp, Sparkles, Brain, Target, Users, Award, ArrowRight, CheckCircle, GraduationCap } from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: Headphones,
      title: 'IELTS Listening',
      description: 'Luyện nghe với hàng trăm bài test thực tế, AI phân tích lỗi sai chi tiết',
      color: 'from-blue-500 to-cyan-500',
      href: '/listening'
    },
    {
      icon: BookOpen,
      title: 'IELTS Reading',
      description: 'Chiến lược đọc hiểu hiệu quả, học cách quản lý thời gian tối ưu',
      color: 'from-purple-500 to-pink-500',
      href: '/reading'
    },
    {
      icon: PenTool,
      title: 'IELTS Writing',
      description: 'AI chấm bài Writing Task 1 & 2, feedback chi tiết về từ vựng và ngữ pháp',
      color: 'from-green-500 to-emerald-500',
      href: '/writing'
    },
    {
      icon: Mic,
      title: 'IELTS Speaking',
      description: 'Luyện tập với AI giám khảo, mô phỏng bài thi thực tế 3 parts',
      color: 'from-orange-500 to-red-500',
      href: '/speaking'
    }
  ]

  const benefits = [
    { icon: Brain, text: 'AI phân tích điểm yếu cá nhân' },
    { icon: Target, text: 'Lộ trình học theo band điểm mục tiêu' },
    { icon: Users, text: 'Cộng đồng 50K+ thí sinh' },
    { icon: Award, text: 'Cam kết đạt band điểm đầu ra' }
  ]

  const testimonials = [
    {
      name: 'Nguyễn Minh Anh',
      role: 'IELTS 8.0 Overall',
      avatar: '🎓',
      content: 'Nhờ IELTS AI mà mình từ 6.0 lên 8.0 chỉ sau 3 tháng. Phần Writing và Speaking cải thiện rõ rệt!',
      rating: 5,
      band: '8.0'
    },
    {
      name: 'Trần Hoàng Nam',
      role: 'IELTS 7.5 Overall',
      avatar: '�‍💼',
      content: 'AI feedback chi tiết giúp mình biết chính xác lỗi sai và cách sửa. Reading 8.5, Listening 8.0!',
      rating: 5,
      band: '7.5'
    },
    {
      name: 'Lê Thu Hà',
      role: 'IELTS 7.0 Overall',
      avatar: '�‍🎓',
      content: 'Luyện Speaking với AI examiner rất thực tế. Không còn lo sợ khi nói với giám khảo thật nữa!',
      rating: 5,
      band: '7.0'
    }
  ]

  const stats = [
    { number: '50K+', label: 'Thí sinh' },
    { number: '10K+', label: 'Bài test' },
    { number: '95%', label: 'Đạt mục tiêu' },
    { number: '7.5+', label: 'Band TB' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-secondary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md mb-6 animate-slide-up">
              <Sparkles className="w-5 h-5 text-yellow-500" />
              <span className="text-sm font-semibold text-gray-700">AI-Powered IELTS Preparation</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 animate-fade-in">
              Chinh phục IELTS
              <br />
              <span className="gradient-text">Cùng Công Nghệ AI</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Nền tảng luyện thi IELTS thông minh với AI, giúp bạn đạt band điểm mục tiêu 
              nhanh hơn 3 lần so với phương pháp truyền thống.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <Link to="/listening" className="btn-primary inline-flex items-center space-x-2">
                <span>Bắt đầu luyện thi</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/dashboard" className="btn-outline inline-flex items-center space-x-2">
                <span>Kiểm tra trình độ</span>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              4 Kỹ Năng IELTS
            </h2>
            <p className="text-xl text-gray-600">
              Luyện tập toàn diện với công nghệ AI tiên tiến
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Link
                  key={index}
                  to={feature.href}
                  className="card group hover:scale-105 transition-transform duration-300"
                >
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 mb-4">{feature.description}</p>
                  <span className="text-primary-600 font-semibold text-sm group-hover:text-primary-700">
                    Luyện tập ngay →
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-primary-500 to-secondary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Tại sao chọn IELTS AI?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Chúng tôi kết hợp công nghệ AI tiên tiến với kinh nghiệm từ các giám khảo IELTS 
                để mang đến phương pháp luyện thi hiệu quả nhất.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon
                  return (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-lg">{benefit.text}</span>
                    </div>
                  )
                })}
              </div>
              <button className="mt-8 px-8 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Tìm hiểu thêm
              </button>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Học phí hợp lý</h4>
                      <p className="text-gray-600">Chỉ từ 199.000đ/tháng, luyện thi không giới hạn</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Giám khảo AI</h4>
                      <p className="text-gray-600">Chấm điểm chính xác như giám khảo IELTS thật</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Cam kết đầu ra</h4>
                      <p className="text-gray-600">Hoàn tiền 100% nếu không đạt band điểm cam kết</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Thành công của học viên
            </h2>
            <p className="text-xl text-gray-600">
              Hàng nghìn thí sinh đã đạt band điểm mục tiêu
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-4xl">{testimonial.avatar}</div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <div className="mt-1 px-3 py-1 bg-gradient-to-r from-yellow-100 to-orange-100 text-orange-700 rounded-full text-xs font-bold inline-block">
                      Band {testimonial.band}
                    </div>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Sẵn sàng chinh phục IELTS?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Bắt đầu hành trình đạt band điểm mục tiêu cùng 50.000+ thí sinh khác
          </p>
          <Link to="/listening" className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-xl">
            <GraduationCap className="w-6 h-6" />
            <span>Bắt đầu luyện thi miễn phí</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
