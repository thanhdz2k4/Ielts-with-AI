import { useState } from 'react'
import { Gamepad2, Clock, Trophy, Star, CheckCircle } from 'lucide-react'

const Practice = () => {
  const [selectedQuiz, setSelectedQuiz] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)

  const quizzes = [
    {
      id: 1,
      title: 'Grammar Quiz: Tenses',
      description: 'Kiểm tra kiến thức về các thì trong tiếng Anh',
      difficulty: 'Medium',
      questions: 10,
      time: 15,
      icon: '📝',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      title: 'Vocabulary Challenge',
      description: 'Thử thách từ vựng nâng cao',
      difficulty: 'Hard',
      questions: 20,
      time: 20,
      icon: '📚',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 3,
      title: 'Listening Practice',
      description: 'Luyện nghe hiểu cơ bản',
      difficulty: 'Easy',
      questions: 15,
      time: 25,
      icon: '🎧',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 4,
      title: 'Reading Comprehension',
      description: 'Đọc hiểu văn bản tiếng Anh',
      difficulty: 'Medium',
      questions: 12,
      time: 30,
      icon: '📖',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 5,
      title: 'IELTS Speaking Practice',
      description: 'Luyện tập IELTS Speaking Part 1',
      difficulty: 'Hard',
      questions: 8,
      time: 10,
      icon: '🗣️',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      id: 6,
      title: 'Business English',
      description: 'Tiếng Anh thương mại cơ bản',
      difficulty: 'Medium',
      questions: 15,
      time: 20,
      icon: '💼',
      color: 'from-pink-500 to-rose-500'
    }
  ]

  const sampleQuestions = [
    {
      question: 'She _____ to the gym every morning.',
      options: ['go', 'goes', 'going', 'gone'],
      correct: 1
    },
    {
      question: 'I _____ my homework when you called me.',
      options: ['do', 'did', 'was doing', 'have done'],
      correct: 2
    },
    {
      question: 'They _____ in Paris for 5 years.',
      options: ['live', 'lived', 'have lived', 'are living'],
      correct: 2
    }
  ]

  const handleSelectAnswer = (index) => {
    if (selectedAnswer === null) {
      setSelectedAnswer(index)
      if (index === sampleQuestions[currentQuestion].correct) {
        setScore(score + 1)
      }
      
      setTimeout(() => {
        if (currentQuestion < sampleQuestions.length - 1) {
          setCurrentQuestion(currentQuestion + 1)
          setSelectedAnswer(null)
        } else {
          setShowResult(true)
        }
      }, 1500)
    }
  }

  const startQuiz = (quiz) => {
    setSelectedQuiz(quiz)
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)
  }

  const resetQuiz = () => {
    setSelectedQuiz(null)
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)
  }

  if (showResult) {
    const percentage = (score / sampleQuestions.length) * 100
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card text-center">
            <div className="text-6xl mb-6">
              {percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '💪'}
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {percentage >= 80 ? 'Xuất sắc!' : percentage >= 60 ? 'Tốt lắm!' : 'Cố gắng thêm!'}
            </h2>
            <div className="text-6xl font-bold gradient-text mb-6">{score}/{sampleQuestions.length}</div>
            <p className="text-xl text-gray-600 mb-8">Bạn đã trả lời đúng {percentage.toFixed(0)}%</p>
            
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{score}</div>
                <div className="text-sm text-gray-600">Đúng</div>
              </div>
              <div className="p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{sampleQuestions.length - score}</div>
                <div className="text-sm text-gray-600">Sai</div>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{percentage.toFixed(0)}%</div>
                <div className="text-sm text-gray-600">Tỷ lệ</div>
              </div>
            </div>

            <div className="space-y-3">
              <button onClick={resetQuiz} className="w-full btn-primary">
                Làm bài khác
              </button>
              <button className="w-full btn-outline">
                Xem đáp án chi tiết
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (selectedQuiz) {
    const question = sampleQuestions[currentQuestion]
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-700">
                Câu {currentQuestion + 1}/{sampleQuestions.length}
              </span>
              <span className="text-sm font-semibold text-gray-700">
                Điểm: {score}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-primary-500 to-secondary-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${((currentQuestion + 1) / sampleQuestions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question Card */}
          <div className="card bg-gradient-to-br from-white to-blue-50 border-2 border-primary-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              {question.question}
            </h3>

            <div className="space-y-4">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const isCorrect = index === question.correct
                const showCorrect = selectedAnswer !== null && isCorrect
                const showWrong = selectedAnswer === index && !isCorrect

                return (
                  <button
                    key={index}
                    onClick={() => handleSelectAnswer(index)}
                    disabled={selectedAnswer !== null}
                    className={`w-full p-4 rounded-lg text-left font-medium transition-all ${
                      showCorrect
                        ? 'bg-green-100 border-2 border-green-500 text-green-800'
                        : showWrong
                        ? 'bg-red-100 border-2 border-red-500 text-red-800'
                        : isSelected
                        ? 'bg-primary-100 border-2 border-primary-500'
                        : 'bg-white border-2 border-gray-200 hover:border-primary-300 hover:bg-primary-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {showCorrect && <CheckCircle className="w-6 h-6 text-green-600" />}
                      {showWrong && <span className="text-2xl">❌</span>}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            <span className="gradient-text">Practice</span> & Quiz
          </h1>
          <p className="text-gray-600">Luyện tập và kiểm tra kiến thức tiếng Anh của bạn</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card text-center hover:scale-105 transition-transform">
            <div className="text-4xl mb-2">🎯</div>
            <div className="text-2xl font-bold text-gray-900">24</div>
            <div className="text-sm text-gray-600">Bài đã làm</div>
          </div>
          <div className="card text-center hover:scale-105 transition-transform">
            <div className="text-4xl mb-2">⭐</div>
            <div className="text-2xl font-bold text-gray-900">87%</div>
            <div className="text-sm text-gray-600">Tỷ lệ đúng</div>
          </div>
          <div className="card text-center hover:scale-105 transition-transform">
            <div className="text-4xl mb-2">🔥</div>
            <div className="text-2xl font-bold text-gray-900">12</div>
            <div className="text-sm text-gray-600">Ngày liên tiếp</div>
          </div>
          <div className="card text-center hover:scale-105 transition-transform">
            <div className="text-4xl mb-2">🏆</div>
            <div className="text-2xl font-bold text-gray-900">1,250</div>
            <div className="text-sm text-gray-600">Điểm tích lũy</div>
          </div>
        </div>

        {/* Quiz Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="card hover:scale-105 transition-transform cursor-pointer group"
              onClick={() => startQuiz(quiz)}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${quiz.color} rounded-xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                {quiz.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{quiz.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{quiz.description}</p>
              
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span className="flex items-center">
                  <Gamepad2 className="w-4 h-4 mr-1" />
                  {quiz.questions} câu
                </span>
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {quiz.time} phút
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  quiz.difficulty === 'Hard'
                    ? 'bg-red-100 text-red-700'
                    : quiz.difficulty === 'Medium'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-green-100 text-green-700'
                }`}>
                  {quiz.difficulty}
                </span>
                <button className="text-primary-600 font-semibold text-sm hover:text-primary-700">
                  Bắt đầu →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Leaderboard */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Trophy className="w-6 h-6 mr-2 text-yellow-500" />
              Bảng xếp hạng tuần
            </h2>
            <div className="space-y-3">
              {[
                { rank: 1, name: 'Nguyễn Văn A', score: 2450, avatar: '👑' },
                { rank: 2, name: 'Trần Thị B', score: 2380, avatar: '🥈' },
                { rank: 3, name: 'Lê Hoàng C', score: 2250, avatar: '🥉' },
                { rank: 4, name: 'Bạn', score: 2100, avatar: '😊' },
                { rank: 5, name: 'Phạm Minh D', score: 2050, avatar: '⭐' }
              ].map((user) => (
                <div
                  key={user.rank}
                  className={`flex items-center justify-between p-4 rounded-lg ${
                    user.name === 'Bạn'
                      ? 'bg-gradient-to-r from-primary-100 to-secondary-100 border-2 border-primary-300'
                      : 'bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-gray-700">
                      #{user.rank}
                    </div>
                    <div className="text-3xl">{user.avatar}</div>
                    <div>
                      <h4 className="font-bold text-gray-900">{user.name}</h4>
                      <p className="text-sm text-gray-600">{user.score} điểm</p>
                    </div>
                  </div>
                  {user.rank <= 3 && (
                    <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Practice
