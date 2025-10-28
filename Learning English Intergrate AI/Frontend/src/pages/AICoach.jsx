import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Brain, Headphones, Edit3, BookOpen, MessageCircle, CheckCircle, ChevronDown, ChevronUp, Sparkles, Target, Calendar, Volume2, Award } from 'lucide-react'

const AICoach = () => {
  const navigate = useNavigate()
  const [expandedMonth, setExpandedMonth] = useState(1)
  const [expandedWeek, setExpandedWeek] = useState(null)

  const roadmap = [
    {
      month: 1,
      title: 'KÍCH HOẠT NÃO TIẾNG ANH – TỰ TIN NÓI & VIẾT NGẮN',
      color: 'from-purple-500 to-pink-500',
      icon: '🚀',
      sections: [
        {
          id: 1,
          icon: <Headphones className="w-6 h-6" />,
          title: 'NGHE & NÓI HẰNG NGÀY',
          color: 'bg-blue-50 border-blue-200 text-blue-700',
          content: {
            goal: 'Làm quen âm thanh, ngữ điệu, phản xạ miệng',
            tasks: [
              'Nghe mỗi ngày 15 phút kênh dễ hiểu: VOA Learning English, BBC Learning English',
              'Shadowing: nghe và lặp lại theo người nói (5–7 câu/lần)',
              'Hình thành "cơ bắp miệng" để nói tiếng Anh'
            ],
            aiSupport: '"ChatGPT, let\'s practice shadowing. You speak one short sentence, I repeat after you. Correct me if my pronunciation seems wrong."'
          }
        },
        {
          id: 2,
          icon: <Edit3 className="w-6 h-6" />,
          title: 'VIẾT NHẬT KÝ NGẮN (3–5 CÂU MỖI NGÀY)',
          color: 'bg-green-50 border-green-200 text-green-700',
          content: {
            goal: 'Xây dựng thói quen viết hàng ngày',
            tasks: [
              'Chủ đề: ngày hôm nay, cảm xúc, thói quen',
              'Example: "Today I woke up late. I had a quick breakfast and studied English."'
            ],
            aiSupport: '"Please correct my sentences and explain the grammar mistakes."'
          }
        },
        {
          id: 3,
          icon: <BookOpen className="w-6 h-6" />,
          title: 'TỪ VỰNG + CẤU TRÚC',
          color: 'bg-yellow-50 border-yellow-200 text-yellow-700',
          content: {
            goal: 'Mỗi ngày học 5 cụm từ theo chủ đề giao tiếp',
            tasks: [
              'I\'m into ___ = Tôi rất thích ___',
              'I\'m used to ___ = Tôi đã quen với ___',
              'It depends on ___ = Còn tùy vào ___'
            ],
            aiSupport: 'Ghi vào "phrase book" nhỏ và dùng lại trong câu viết/nghe'
          }
        },
        {
          id: 4,
          icon: <MessageCircle className="w-6 h-6" />,
          title: 'BÀI TẬP NÓI NGẮN (mỗi 2 ngày)',
          color: 'bg-purple-50 border-purple-200 text-purple-700',
          content: {
            goal: 'Tập nói với AI, xây dựng tự tin',
            tasks: [
              'Dùng ChatGPT voice mode hoặc TalkAI',
              'Nói 5 phút về một chủ đề yêu thích',
              'Nếu chưa tự tin, đọc lại đoạn viết nhật ký'
            ],
            aiSupport: '"Let\'s talk for 5 minutes about my favorite food. Ask me follow-up questions."'
          }
        }
      ]
    },
    {
      month: 2,
      title: 'XÂY DỰNG PHẢN XẠ – NÓI DÀI HƠN, VIẾT ĐOẠN HOÀN CHỈNH',
      color: 'from-blue-500 to-cyan-500',
      icon: '💪',
      sections: [
        {
          id: 1,
          icon: <Headphones className="w-6 h-6" />,
          title: 'NGHE + SHADOWING 20 PHÚT/NGÀY',
          color: 'bg-blue-50 border-blue-200 text-blue-700',
          content: {
            goal: 'Nâng độ khó, bắt chước ngữ điệu tự nhiên',
            tasks: [
              'EnglishClass101, BBC 6 Minute English, Netflix với phụ đề tiếng Anh',
              'Ghi chú cấu trúc hay: "I\'ve never thought about it that way."',
              'Bắt chước ngữ điệu và nhấn giọng'
            ],
            aiSupport: 'Mục tiêu: bắt chước ngữ điệu và ghi chú cấu trúc hay'
          }
        },
        {
          id: 2,
          icon: <Edit3 className="w-6 h-6" />,
          title: 'VIẾT ĐOẠN (80–100 TỪ)',
          color: 'bg-green-50 border-green-200 text-green-700',
          content: {
            goal: 'Viết đoạn văn hoàn chỉnh với ý chính rõ ràng',
            tasks: [
              'My weekend',
              'The best movie I\'ve seen',
              'How technology changes my life'
            ],
            aiSupport: '"Please rewrite my paragraph in natural English and explain the changes."'
          }
        },
        {
          id: 3,
          icon: <MessageCircle className="w-6 h-6" />,
          title: 'NÓI 10 PHÚT/NGÀY',
          color: 'bg-purple-50 border-purple-200 text-purple-700',
          content: {
            goal: 'Tập paraphrasing (nói lại bằng cách khác)',
            tasks: [
              '"I like watching movies" → "I enjoy spending time watching films."',
              'Mỗi tuần, chọn 1 chủ đề và ghi âm 2 phút',
              'Nghe lại → tự chấm điểm'
            ],
            aiSupport: 'Tập paraphrasing với AI để tăng sự linh hoạt'
          }
        },
        {
          id: 4,
          icon: <BookOpen className="w-6 h-6" />,
          title: 'GRAMMAR THỰC HÀNH',
          color: 'bg-yellow-50 border-yellow-200 text-yellow-700',
          content: {
            goal: 'Tập trung 4 điểm quan trọng',
            tasks: [
              'Thì hiện tại đơn / tiếp diễn / hoàn thành',
              'So sánh hơn – nhất',
              'Mệnh đề quan hệ (who / which / that)',
              'Câu điều kiện loại 1–2'
            ],
            aiSupport: 'Mỗi điểm → viết 3 ví dụ thật của bạn, không học vẹt'
          }
        }
      ]
    },
    {
      month: 3,
      title: 'TỰ TIN GIAO TIẾP & VIẾT MẠCH LẠC',
      color: 'from-green-500 to-emerald-500',
      icon: '🎯',
      sections: [
        {
          id: 1,
          icon: <Target className="w-6 h-6" />,
          title: 'MỤC TIÊU THÁNG 3',
          color: 'bg-indigo-50 border-indigo-200 text-indigo-700',
          content: {
            goal: 'Đạt mức độ tự tin giao tiếp',
            tasks: [
              'Nói tự nhiên 3–5 phút',
              'Viết đoạn luận 120–150 từ',
              'Hiểu ý chính podcast mà không cần dịch'
            ],
            aiSupport: 'Sẵn sàng cho giao tiếp thực tế'
          }
        },
        {
          id: 2,
          icon: <Headphones className="w-6 h-6" />,
          title: 'INPUT CAO CẤP',
          color: 'bg-blue-50 border-blue-200 text-blue-700',
          content: {
            goal: 'Nghe hiểu ý chính, không dịch từng từ',
            tasks: [
              'Podcast: All Ears English, The English We Speak (BBC)',
              'Tập trung nghe hiểu ý chính',
              'Ghi chú cấu trúc: "To be honest, I\'d rather stay home than go out."'
            ],
            aiSupport: 'Tự ghi chú cấu trúc hay và áp dụng vào bài nói/viết'
          }
        },
        {
          id: 3,
          icon: <Edit3 className="w-6 h-6" />,
          title: 'VIẾT LUẬN HOÀN CHỈNH',
          color: 'bg-green-50 border-green-200 text-green-700',
          content: {
            goal: 'Viết bài luận có cấu trúc rõ ràng',
            tasks: [
              'Introduction - Body - Conclusion',
              'Sử dụng linking words (However, Moreover, In addition)',
              'Viết 120-150 từ mỗi bài'
            ],
            aiSupport: '"Please check my essay structure and suggest improvements."'
          }
        },
        {
          id: 4,
          icon: <MessageCircle className="w-6 h-6" />,
          title: 'GIAO TIẾP THỰC TẾ',
          color: 'bg-purple-50 border-purple-200 text-purple-700',
          content: {
            goal: 'Áp dụng vào tình huống thực tế',
            tasks: [
              'Role-play với AI về các tình huống: đặt hàng, phỏng vấn, hỏi đường',
              'Tham gia nhóm học tiếng Anh online',
              'Nói chuyện với người bản xứ (nếu có cơ hội)'
            ],
            aiSupport: '"Let\'s role-play. You are a job interviewer, I am applying for a marketing position."'
          }
        }
      ]
    }
  ]

  const toggleMonth = (monthNum) => {
    setExpandedMonth(expandedMonth === monthNum ? null : monthNum)
  }

  const toggleWeek = (sectionId) => {
    setExpandedWeek(expandedWeek === sectionId ? null : sectionId)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-purple-600 px-6 py-2 rounded-full shadow-md mb-6">
            <Brain className="w-5 h-5 text-white" />
            <span className="text-sm font-semibold text-white tracking-wide">AI COACH - LỘ TRÌNH HỌC 3 THÁNG</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Lộ Trình Học Tiếng Anh Với AI
            </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Kế hoạch chi tiết 3 tháng giúp bạn tự tin giao tiếp và viết tiếng Anh với sự hỗ trợ của AI
          </p>
        </div>

        {/* Progress Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {roadmap.map((month) => (
            <div key={month.month} className={`bg-gradient-to-br ${month.color} rounded-2xl p-6 text-white shadow-lg`}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-5xl">{month.icon}</span>
                <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">Tháng {month.month}</span>
              </div>
              <h3 className="text-lg font-bold mb-2">{month.title}</h3>
              <p className="text-sm opacity-90">{month.sections.length} hoạt động chính</p>
            </div>
          ))}
        </div>

        {/* Detailed Roadmap */}
        <div className="space-y-6">
          {roadmap.map((month) => (
            <div key={month.month} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              {/* Month Header */}
              <button
                onClick={() => toggleMonth(month.month)}
                className={`w-full p-6 flex items-center justify-between bg-gradient-to-r ${month.color} text-white hover:opacity-90 transition-all`}
              >
                <div className="flex items-center space-x-4">
                  <span className="text-4xl">{month.icon}</span>
                  <div className="text-left">
                    <h2 className="text-2xl font-bold">Tháng {month.month}</h2>
                    <p className="text-sm opacity-90">{month.title}</p>
                  </div>
                </div>
                {expandedMonth === month.month ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
              </button>

              {/* Month Content */}
              {expandedMonth === month.month && (
                <div className="p-6 space-y-4">
                  {month.sections.map((section) => (
                    <div key={section.id} className={`border-2 ${section.color} rounded-xl overflow-hidden`}>
                      {/* Section Header */}
                      <button
                        onClick={() => toggleWeek(section.id + '-' + month.month)}
                        className={`w-full p-4 flex items-center justify-between ${section.color} hover:opacity-80 transition-all`}
                      >
                        <div className="flex items-center space-x-3">
                          {section.icon}
                          <h3 className="font-bold text-lg">{section.title}</h3>
                        </div>
                        {expandedWeek === section.id + '-' + month.month ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </button>

                      {/* Section Content */}
                      {expandedWeek === section.id + '-' + month.month && (
                        <div className="p-6 bg-white">
                          <div className="mb-4">
                            <div className="flex items-center space-x-2 mb-2">
                              <Target className="w-5 h-5 text-purple-600" />
                              <h4 className="font-bold text-gray-900">Mục tiêu:</h4>
                            </div>
                            <p className="text-gray-700 ml-7">{section.content.goal}</p>
                          </div>

                          <div className="mb-4">
                            <div className="flex items-center space-x-2 mb-3">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                              <h4 className="font-bold text-gray-900">Nhiệm vụ:</h4>
                            </div>
                            <ul className="space-y-2 ml-7">
                              {section.content.tasks.map((task, idx) => (
                                <li key={idx} className="flex items-start space-x-2">
                                  <span className="text-blue-500 mt-1">▸</span>
                                  <span className="text-gray-700">{task}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-200">
                            <div className="flex items-start space-x-2">
                              <Sparkles className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                              <div>
                                <h4 className="font-bold text-purple-900 mb-1">AI Hỗ trợ:</h4>
                                <p className="text-purple-800 italic">{section.content.aiSupport}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white text-center shadow-xl">
          <Award className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-3">Sẵn sàng bắt đầu hành trình?</h2>
          <p className="text-lg mb-6 opacity-90">Với sự hỗ trợ của AI, bạn sẽ tiến bộ nhanh hơn bạn nghĩ!</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/month1-practice')}
              className="px-8 py-4 bg-white text-purple-700 rounded-xl font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105"
            >
              🚀 Bắt đầu Tháng 1
            </button>
            <button className="px-8 py-4 bg-purple-500 text-white rounded-xl font-bold text-lg hover:bg-purple-400 transition-all border-2 border-white">
              📚 Xem lộ trình đầy đủ
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AICoach
