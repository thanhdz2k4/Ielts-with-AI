import { useState, useEffect } from 'react'
import { BookMarked, Volume2, RotateCw, ChevronLeft, ChevronRight, Headphones, Brain, Trophy, BookOpen, Calendar, Sparkles } from 'lucide-react'

const Vocabulary = () => {
  const [mode, setMode] = useState('flashcard')
  const [currentCard, setCurrentCard] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [userInput, setUserInput] = useState('')
  const [isCorrect, setIsCorrect] = useState(null)
  const [showAnswer, setShowAnswer] = useState(false)
  const [dictationScore, setDictationScore] = useState({ correct: 0, total: 0 })
  const [hasPlayedAudio, setHasPlayedAudio] = useState(false)
  const [learnedWords, setLearnedWords] = useState([])
  
  useEffect(() => {
    const saved = localStorage.getItem('learnedWords')
    if (saved) {
      setLearnedWords(JSON.parse(saved))
    }
  }, [])
  
  const saveLearnedWords = (words) => {
    setLearnedWords(words)
    localStorage.setItem('learnedWords', JSON.stringify(words))
  }

  const vocabularyCards = [
    { id: 1, word: 'Achievement', pronunciation: '/əˈtʃiːvmənt/', meaning: 'Thành tích, thành tựu', type: 'noun', example: 'Winning the championship was a great achievement.', exampleTranslation: 'Chiến thắng giải vô địch là một thành tích lớn.', synonyms: ['accomplishment', 'success', 'attainment'], image: '🏆' },
    { id: 2, word: 'Ambitious', pronunciation: '/æmˈbɪʃəs/', meaning: 'Tham vọng, có tham vọng', type: 'adjective', example: 'She is very ambitious and wants to become a CEO.', exampleTranslation: 'Cô ấy rất có tham vọng và muốn trở thành CEO.', synonyms: ['determined', 'driven', 'aspiring'], image: '🎯' },
    { id: 3, word: 'Environment', pronunciation: '/ɪnˈvaɪrənmənt/', meaning: 'Môi trường', type: 'noun', example: 'We need to protect the environment.', exampleTranslation: 'Chúng ta cần bảo vệ môi trường.', synonyms: ['surroundings', 'habitat'], image: '🌍' },
    { id: 4, word: 'Significant', pronunciation: '/sɪɡˈnɪfɪkənt/', meaning: 'Quan trọng, đáng kể', type: 'adjective', example: 'There has been a significant improvement in air quality.', exampleTranslation: 'Đã có sự cải thiện đáng kể về chất lượng không khí.', synonyms: ['important', 'considerable', 'substantial'], image: '⭐' },
    { id: 5, word: 'Persuade', pronunciation: '/pərˈsweɪd/', meaning: 'Thuyết phục', type: 'verb', example: 'She persuaded him to change his mind.', exampleTranslation: 'Cô ấy thuyết phục anh ấy thay đổi suy nghĩ.', synonyms: ['convince', 'influence', 'sway'], image: '💬' },
  ]

  const currentVocab = vocabularyCards[currentCard]

  const levels = [
    { level: 0, name: 'Chưa học', color: 'bg-gray-200 text-gray-600', icon: '📝', description: 'Từ mới' },
    { level: 1, name: 'Mới gặp', color: 'bg-red-200 text-red-600', icon: '🌱', description: 'Vừa học lần đầu' },
    { level: 2, name: 'Đang học', color: 'bg-orange-200 text-orange-600', icon: '🌿', description: 'Đang ghi nhớ' },
    { level: 3, name: 'Quen thuộc', color: 'bg-yellow-200 text-yellow-700', icon: '🌻', description: 'Khá nhớ' },
    { level: 4, name: 'Thuộc lòng', color: 'bg-green-200 text-green-700', icon: '🌳', description: 'Nhớ tốt' },
    { level: 5, name: 'Thành thạo', color: 'bg-blue-200 text-blue-700', icon: '🏆', description: 'Hoàn hảo' },
  ]

  const playAudio = () => {
    const utterance = new SpeechSynthesisUtterance(currentVocab.word)
    utterance.lang = 'en-US'
    utterance.rate = 0.8
    window.speechSynthesis.speak(utterance)
    setHasPlayedAudio(true)
  }

  const checkDictation = () => {
    const correct = userInput.trim().toLowerCase() === currentVocab.word.toLowerCase()
    setIsCorrect(correct)
    setShowAnswer(true)
    if (correct) {
      setDictationScore(prev => ({ correct: prev.correct + 1, total: prev.total + 1 }))
      updateWordLevel(currentVocab.id, 1)
    } else {
      setDictationScore(prev => ({ ...prev, total: prev.total + 1 }))
    }
  }

  const updateWordLevel = (wordId, increment = 1) => {
    const existingWord = learnedWords.find(w => w.id === wordId)
    let newLearnedWords = [...learnedWords]
    
    if (existingWord) {
      const newLevel = Math.min(existingWord.level + increment, 5)
      newLearnedWords = learnedWords.map(w => 
        w.id === wordId 
          ? { ...w, level: newLevel, lastReviewed: new Date().toISOString() }
          : w
      )
    } else {
      const word = vocabularyCards.find(v => v.id === wordId)
      newLearnedWords.push({
        ...word,
        level: 1,
        lastReviewed: new Date().toISOString()
      })
    }
    saveLearnedWords(newLearnedWords)
  }

  const getWordLevel = (wordId) => {
    const word = learnedWords.find(w => w.id === wordId)
    return word ? word.level : 0
  }

  const handleNext = () => {
    setIsFlipped(false)
    setUserInput('')
    setIsCorrect(null)
    setShowAnswer(false)
    setHasPlayedAudio(false)
    setCurrentCard((prev) => (prev + 1) % vocabularyCards.length)
  }

  const handlePrev = () => {
    setIsFlipped(false)
    setUserInput('')
    setIsCorrect(null)
    setShowAnswer(false)
    setHasPlayedAudio(false)
    setCurrentCard((prev) => (prev - 1 + vocabularyCards.length) % vocabularyCards.length)
  }

  const getWordsByLevel = (level) => {
    return learnedWords.filter(w => w.level === level)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 bg-purple-600 px-6 py-2 rounded-full shadow-md mb-6">
            <Sparkles className="w-4 h-4 text-white" />
            <span className="text-sm font-semibold text-white tracking-wide">SMART VOCABULARY SYSTEM</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Học Từ Vựng Thông Minh
            </span>
          </h1>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Ghi nhớ từ vựng hiệu quả với hệ thống 5 cấp độ và theo dõi tiến trình chi tiết
          </p>
        </div>

        {/* Mode Selection */}
        <div className="max-w-5xl mx-auto mb-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => { setMode('flashcard'); setIsFlipped(false) }}
            className={`relative overflow-hidden rounded-2xl p-6 transition-all duration-300 ${
              mode === 'flashcard' ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-xl scale-105' : 'bg-white text-gray-700 shadow-md hover:shadow-lg hover:scale-102'
            }`}
          >
            <div className="flex flex-col items-center space-y-2">
              <BookMarked className="w-10 h-10" />
              <h3 className="text-base font-bold">Flash Cards</h3>
              <p className="text-xs opacity-80">Học qua thẻ lật</p>
            </div>
          </button>

          <button
            onClick={() => { setMode('dictation'); setIsFlipped(false) }}
            className={`relative overflow-hidden rounded-2xl p-6 transition-all duration-300 ${
              mode === 'dictation' ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-xl scale-105' : 'bg-white text-gray-700 shadow-md hover:shadow-lg hover:scale-102'
            }`}
          >
            <div className="flex flex-col items-center space-y-2">
              <Headphones className="w-10 h-10" />
              <h3 className="text-base font-bold">Dictation</h3>
              <p className="text-xs opacity-80">Nghe và viết</p>
            </div>
          </button>

          <button
            onClick={() => setMode('notebook')}
            className={`relative overflow-hidden rounded-2xl p-6 transition-all duration-300 ${
              mode === 'notebook' ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-xl scale-105' : 'bg-white text-gray-700 shadow-md hover:shadow-lg hover:scale-102'
            }`}
          >
            <div className="flex flex-col items-center space-y-2">
              <BookOpen className="w-10 h-10" />
              <h3 className="text-base font-bold">Sổ tay</h3>
              <p className="text-xs opacity-80">Từ đã học</p>
            </div>
          </button>

          <button
            onClick={() => setMode('review')}
            className={`relative overflow-hidden rounded-2xl p-6 transition-all duration-300 ${
              mode === 'review' ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-xl scale-105' : 'bg-white text-gray-700 shadow-md hover:shadow-lg hover:scale-102'
            }`}
          >
            <div className="flex flex-col items-center space-y-2">
              <Brain className="w-10 h-10" />
              <h3 className="text-base font-bold">Ôn tập</h3>
              <p className="text-xs opacity-80">Kiểm tra lại</p>
            </div>
          </button>
        </div>

        <div className="max-w-5xl mx-auto">
          {mode === 'flashcard' && (
            <div>
              <div className="mb-6 text-center">
                <div className={`inline-flex items-center space-x-2 px-5 py-2 rounded-full ${levels[getWordLevel(currentVocab.id)].color} shadow-sm`}>
                  <span className="text-xl">{levels[getWordLevel(currentVocab.id)].icon}</span>
                  <span className="font-semibold text-sm">{levels[getWordLevel(currentVocab.id)].name}</span>
                </div>
              </div>

              <div className="perspective-1000 mb-8">
                <div
                  onClick={() => setIsFlipped(!isFlipped)}
                  className={`relative w-full h-[450px] cursor-pointer transition-all duration-700 ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div 
                    className={`absolute inset-0 w-full h-full ${isFlipped ? 'invisible' : 'visible'}`}
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div className="h-full bg-white rounded-3xl shadow-lg border border-gray-100 p-12">
                      <div className="h-full flex flex-col items-center justify-center">
                        <div className="text-7xl mb-6">{currentVocab.image}</div>
                        <h2 className="text-5xl font-bold text-gray-900 mb-4">{currentVocab.word}</h2>
                        <div className="flex items-center space-x-3 mb-3">
                          <p className="text-xl text-gray-500">{currentVocab.pronunciation}</p>
                          <button onClick={(e) => { e.stopPropagation(); playAudio() }} className="p-2 bg-blue-500 hover:bg-blue-600 rounded-full transition-all">
                            <Volume2 className="w-5 h-5 text-white" />
                          </button>
                        </div>
                        <span className="px-4 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">{currentVocab.type}</span>
                        <div className="mt-8 text-gray-400 text-sm">Click để xem nghĩa và ví dụ</div>
                      </div>
                    </div>
                  </div>

                  <div 
                    className={`absolute inset-0 w-full h-full ${!isFlipped ? 'invisible' : 'visible'}`}
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  >
                    <div className="h-full bg-white rounded-3xl shadow-lg border border-gray-100 p-10 overflow-y-auto">
                      <div className="text-center mb-6 pb-4 border-b border-gray-200">
                        <h3 className="text-4xl font-bold text-gray-900 mb-2">{currentVocab.word}</h3>
                        <p className="text-2xl font-semibold text-blue-600">{currentVocab.meaning}</p>
                      </div>
                      <div className="space-y-4">
                        <div className="bg-gray-50 rounded-xl p-5">
                          <h4 className="font-bold text-gray-900 mb-2">Ví dụ:</h4>
                          <p className="text-gray-800 italic mb-2">&quot;{currentVocab.example}&quot;</p>
                          <p className="text-gray-600 text-sm">🇻🇳 {currentVocab.exampleTranslation}</p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-5">
                          <h4 className="font-bold text-gray-900 mb-2">Từ đồng nghĩa:</h4>
                          <div className="flex flex-wrap gap-2">
                            {currentVocab.synonyms.map((synonym, idx) => (
                              <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">{synonym}</span>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-2 pt-2">
                          <button onClick={(e) => { e.stopPropagation(); updateWordLevel(currentVocab.id, 1) }} className="flex-1 px-4 py-2.5 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 text-sm">✅ Đã nhớ</button>
                          <button onClick={(e) => { e.stopPropagation(); if(getWordLevel(currentVocab.id) > 0) updateWordLevel(currentVocab.id, -1) }} className="flex-1 px-4 py-2.5 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 text-sm">🔄 Cần ôn</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <button onClick={handlePrev} className="flex items-center space-x-2 px-6 py-3 bg-white rounded-xl shadow-md hover:shadow-lg transition-all">
                  <ChevronLeft className="w-5 h-5 text-gray-700" />
                  <span className="font-semibold text-gray-700">Trước</span>
                </button>
                <div className="flex items-center space-x-2">
                  {vocabularyCards.map((_, index) => (
                    <div key={index} className={`h-2 rounded-full transition-all ${index === currentCard ? 'w-8 bg-blue-500' : 'w-2 bg-gray-300'}`}></div>
                  ))}
                </div>
                <button onClick={handleNext} className="flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-xl shadow-md hover:shadow-lg transition-all">
                  <span className="font-semibold">Tiếp</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {mode === 'dictation' && (
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-10">
              <div className="text-center py-8">
                <div className="text-6xl mb-6">👂</div>
                <h2 className="text-2xl font-bold mb-6 text-gray-900">Nghe và viết lại từ</h2>
                <button onClick={playAudio} className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-8 hover:scale-110 transition shadow-lg">
                  <Volume2 className="w-10 h-10 text-white" />
                </button>
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !showAnswer && checkDictation()}
                  disabled={showAnswer}
                  placeholder="Nhập từ bạn nghe được..."
                  className="w-full max-w-md mx-auto px-6 py-4 text-center text-xl border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 mb-6"
                />
                {showAnswer && (
                  <div className={`p-6 rounded-xl mb-6 ${isCorrect ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
                    <h3 className="text-2xl font-bold mb-3">{isCorrect ? '✅ Chính xác!' : '❌ Chưa đúng'}</h3>
                    {!isCorrect && <p className="mb-2 text-gray-600">Bạn viết: <span className="line-through font-semibold">{userInput}</span></p>}
                    <p className="text-xl font-bold text-green-700">{currentVocab.word}</p>
                    <p className="text-gray-600">{currentVocab.meaning}</p>
                  </div>
                )}
                <div className="flex justify-center space-x-4">
                  {!showAnswer ? (
                    <button onClick={checkDictation} disabled={!userInput.trim() || !hasPlayedAudio} className="px-8 py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all">Kiểm tra</button>
                  ) : (
                    <button onClick={handleNext} className="px-8 py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-all">Từ tiếp theo</button>
                  )}
                </div>
                {dictationScore.total > 0 && (
                  <div className="mt-8 p-5 bg-blue-50 rounded-xl border border-blue-200">
                    <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                    <p className="font-bold text-lg">Điểm: {dictationScore.correct}/{dictationScore.total}</p>
                    <p className="text-sm text-gray-600">Độ chính xác: {Math.round((dictationScore.correct / dictationScore.total) * 100)}%</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {mode === 'notebook' && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2 text-gray-900">📚 Sổ Tay Từ Vựng</h2>
                <p className="text-gray-600">Tổng số từ đã học: <span className="font-bold text-blue-600">{learnedWords.length}</span></p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {levels.slice(1).map((levelInfo) => {
                  const wordsAtLevel = getWordsByLevel(levelInfo.level)
                  return (
                    <div key={levelInfo.level} className="bg-white rounded-2xl p-4 shadow-md border border-gray-100">
                      <div className="text-center mb-4">
                        <div className="text-4xl mb-2">{levelInfo.icon}</div>
                        <h3 className="font-bold text-base text-gray-900">{levelInfo.name}</h3>
                        <p className="text-xs text-gray-500">{levelInfo.description}</p>
                        <div className={`mt-2 px-3 py-1 rounded-full text-sm font-bold ${levelInfo.color}`}>{wordsAtLevel.length} từ</div>
                      </div>
                      <div className="space-y-2 max-h-80 overflow-y-auto">
                        {wordsAtLevel.map((word) => (
                          <div key={word.id} className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-all">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <p className="font-bold text-gray-900 text-sm">{word.word}</p>
                                <p className="text-xs text-gray-600">{word.meaning}</p>
                              </div>
                              <button onClick={() => { const u = new SpeechSynthesisUtterance(word.word); u.lang='en-US'; u.rate=0.8; window.speechSynthesis.speak(u) }} className="p-1.5 hover:bg-gray-200 rounded-full">
                                <Volume2 className="w-4 h-4 text-gray-600" />
                              </button>
                            </div>
                            {word.lastReviewed && (
                              <p className="text-xs text-gray-400 mt-1 flex items-center">
                                <Calendar className="w-3 h-3 inline mr-1" />
                                {new Date(word.lastReviewed).toLocaleDateString('vi-VN')}
                              </p>
                            )}
                          </div>
                        ))}
                        {wordsAtLevel.length === 0 && <div className="text-center py-6 text-gray-400"><p className="text-sm">Chưa có từ nào</p></div>}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {mode === 'review' && (
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-10">
              <div className="text-center py-8">
                <div className="text-6xl mb-6">🧠</div>
                <h2 className="text-3xl font-bold mb-3 text-gray-900">Kiểm Tra Từ Đã Học</h2>
                <p className="text-gray-600 mb-8">Ôn tập các từ vựng đã học để ghi nhớ tốt hơn</p>
                {learnedWords.length === 0 ? (
                  <div className="bg-gray-50 rounded-xl p-8 border border-gray-200">
                    <p className="text-gray-500 mb-4">Bạn chưa học từ nào. Hãy bắt đầu với Flash Cards!</p>
                    <button onClick={() => setMode('flashcard')} className="px-8 py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-all">Bắt đầu học</button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
                      {levels.slice(1).map((levelInfo) => (
                        <div key={levelInfo.level} className={`p-4 rounded-xl ${levelInfo.color}`}>
                          <div className="text-3xl mb-2">{levelInfo.icon}</div>
                          <div className="text-2xl font-bold">{getWordsByLevel(levelInfo.level).length}</div>
                          <div className="text-xs">{levelInfo.name}</div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-6">
                      <h3 className="text-xl font-bold mb-4 text-orange-700">🔥 Từ cần ôn tập ({learnedWords.filter(w => w.level <= 3).length})</h3>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {learnedWords.filter(w => w.level <= 3).map((word) => (
                          <div key={word.id} className="bg-white rounded-lg p-4 hover:shadow-md transition-all">
                            <div className="flex items-center justify-between mb-2">
                              <span className={`text-lg px-2 py-1 rounded ${levels[word.level].color}`}>{levels[word.level].icon}</span>
                              <button onClick={() => { const u = new SpeechSynthesisUtterance(word.word); u.lang='en-US'; u.rate=0.8; window.speechSynthesis.speak(u) }} className="p-2 hover:bg-gray-100 rounded-full">
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="font-bold text-base">{word.word}</p>
                            <p className="text-sm text-gray-600">{word.meaning}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <button onClick={() => {
                      const needReview = learnedWords.filter(w => w.level <= 3)
                      if (needReview.length > 0) {
                        const randomWord = needReview[Math.floor(Math.random() * needReview.length)]
                        const index = vocabularyCards.findIndex(v => v.id === randomWord.id)
                        if (index !== -1) { setCurrentCard(index); setMode('dictation') }
                      }
                    }} className="px-8 py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-all text-lg">🎯 Bắt đầu ôn tập</button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Vocabulary
