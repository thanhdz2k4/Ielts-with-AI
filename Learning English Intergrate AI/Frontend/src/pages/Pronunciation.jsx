import { useState } from 'react'
import { Mic, Volume2, Award, TrendingUp, Play, Pause } from 'lucide-react'

const Pronunciation = () => {
  const [isRecording, setIsRecording] = useState(false)
  const [selectedWord, setSelectedWord] = useState(0)

  const practiceWords = [
    {
      word: 'Entrepreneurship',
      pronunciation: '/ˌɒntrəprəˈnɜːʃɪp/',
      difficulty: 'Hard',
      tips: 'Nhấn mạnh vào âm tiết thứ 4: entre-pre-NEUR-ship',
      phonetics: [
        { sound: 'en', example: 'enter' },
        { sound: 'trə', example: 'tra' },
        { sound: 'prə', example: 'pre' },
        { sound: 'NEUR', example: 'neuro (nhấn mạnh)' },
        { sound: 'ship', example: 'ship' }
      ]
    },
    {
      word: 'Comfortable',
      pronunciation: '/ˈkʌmftəbl/',
      difficulty: 'Medium',
      tips: 'Lưu ý không phát âm chữ "o" thứ 2, âm "t" gần như bị nuốt',
      phonetics: [
        { sound: 'CUM', example: 'come (nhấn mạnh)' },
        { sound: 'f', example: 'fish' },
        { sound: 'təbl', example: 'table' }
      ]
    },
    {
      word: 'Synchronize',
      pronunciation: '/ˈsɪŋkrənaɪz/',
      difficulty: 'Hard',
      tips: 'Chữ "ch" phát âm là /k/, không phải /tʃ/',
      phonetics: [
        { sound: 'SIN', example: 'sing (nhấn mạnh)' },
        { sound: 'krə', example: 'cra' },
        { sound: 'naiz', example: 'nice' }
      ]
    }
  ]

  const achievements = [
    { score: 85, word: 'Beautiful', status: 'excellent' },
    { score: 72, word: 'Necessary', status: 'good' },
    { score: 95, word: 'Important', status: 'excellent' },
    { score: 68, word: 'Pronunciation', status: 'average' }
  ]

  const currentWord = practiceWords[selectedWord]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            <span className="gradient-text">Pronunciation</span> Practice
          </h1>
          <p className="text-gray-600">Luyện phát âm chuẩn với AI nhận diện giọng nói</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Practice Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Word Card */}
            <div className="card bg-gradient-to-br from-white to-blue-50 border-2 border-primary-200">
              <div className="text-center">
                <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4 ${
                  currentWord.difficulty === 'Hard' 
                    ? 'bg-red-100 text-red-700'
                    : currentWord.difficulty === 'Medium'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-green-100 text-green-700'
                }`}>
                  {currentWord.difficulty}
                </span>
                
                <h2 className="text-5xl font-bold gradient-text mb-4">{currentWord.word}</h2>
                
                <div className="flex items-center justify-center space-x-3 mb-6">
                  <span className="text-2xl text-gray-600">{currentWord.pronunciation}</span>
                  <button className="p-3 bg-primary-500 hover:bg-primary-600 rounded-full transition-colors">
                    <Volume2 className="w-6 h-6 text-white" />
                  </button>
                </div>

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                  <div className="flex items-start">
                    <span className="text-2xl mr-3">💡</span>
                    <div className="text-left">
                      <h4 className="font-bold text-gray-900 mb-1">Mẹo phát âm:</h4>
                      <p className="text-gray-700 text-sm">{currentWord.tips}</p>
                    </div>
                  </div>
                </div>

                {/* Recording Button */}
                <div className="relative inline-block">
                  <button
                    onClick={() => setIsRecording(!isRecording)}
                    className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isRecording
                        ? 'bg-gradient-to-br from-red-500 to-pink-500 animate-pulse shadow-2xl'
                        : 'bg-gradient-to-br from-primary-500 to-secondary-500 hover:shadow-2xl'
                    }`}
                  >
                    <Mic className="w-16 h-16 text-white" />
                  </button>
                  {isRecording && (
                    <div className="absolute inset-0 rounded-full border-4 border-red-400 animate-ping"></div>
                  )}
                </div>
                
                <p className="text-sm text-gray-600 mt-4">
                  {isRecording ? 'Đang nghe... Hãy phát âm từ này' : 'Nhấn để bắt đầu ghi âm'}
                </p>
              </div>
            </div>

            {/* Phonetic Breakdown */}
            <div className="card">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Phân tích âm tiết</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {currentWord.phonetics.map((phonetic, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gradient-to-br from-primary-50 to-secondary-50 rounded-lg border border-primary-200"
                  >
                    <div className="text-2xl font-bold text-primary-600 mb-2">{phonetic.sound}</div>
                    <p className="text-sm text-gray-600">Ví dụ: <span className="font-semibold">{phonetic.example}</span></p>
                  </div>
                ))}
              </div>
            </div>

            {/* Word List */}
            <div className="card">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Danh sách luyện tập</h3>
              <div className="space-y-2">
                {practiceWords.map((word, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedWord(index)}
                    className={`w-full flex items-center justify-between p-4 rounded-lg transition-all ${
                      selectedWord === index
                        ? 'bg-gradient-to-r from-primary-100 to-secondary-100 border-2 border-primary-300'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        word.difficulty === 'Hard' ? 'bg-red-100' : word.difficulty === 'Medium' ? 'bg-yellow-100' : 'bg-green-100'
                      }`}>
                        <span className="text-xl">🎯</span>
                      </div>
                      <div className="text-left">
                        <h4 className="font-bold text-gray-900">{word.word}</h4>
                        <p className="text-sm text-gray-600">{word.pronunciation}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                      word.difficulty === 'Hard' 
                        ? 'bg-red-100 text-red-700'
                        : word.difficulty === 'Medium'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {word.difficulty}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Score */}
            <div className="card bg-gradient-to-br from-primary-500 to-secondary-600 text-white">
              <div className="text-center">
                <Award className="w-12 h-12 mx-auto mb-3" />
                <h3 className="text-lg font-semibold mb-2">Điểm trung bình</h3>
                <div className="text-5xl font-bold mb-2">82</div>
                <div className="flex items-center justify-center space-x-1 text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span>+5% so với tuần trước</span>
                </div>
              </div>
            </div>

            {/* Recent Scores */}
            <div className="card">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Kết quả gần đây</h3>
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-sm">{achievement.word}</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              achievement.status === 'excellent'
                                ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                                : achievement.status === 'good'
                                ? 'bg-gradient-to-r from-blue-500 to-cyan-500'
                                : 'bg-gradient-to-r from-yellow-500 to-orange-500'
                            }`}
                            style={{ width: `${achievement.score}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <span className="text-lg font-bold text-primary-600 ml-3">{achievement.score}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="card bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
              <h3 className="text-lg font-bold text-gray-900 mb-3">🎓 Lời khuyên</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">•</span>
                  <span>Lắng nghe kỹ âm thanh mẫu</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">•</span>
                  <span>Phát âm chậm rãi và rõ ràng</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">•</span>
                  <span>Luyện tập hàng ngày 15-20 phút</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">•</span>
                  <span>Ghi âm và so sánh với bản gốc</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pronunciation
