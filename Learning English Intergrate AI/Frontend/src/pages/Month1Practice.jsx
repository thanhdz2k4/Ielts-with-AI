import { useState, useEffect, useRef } from 'react'
import { Headphones, Edit3, BookOpen, MessageCircle, Volume2, Check, X, ChevronRight, ChevronLeft, Play, Pause, RotateCw, Award, Calendar, Sparkles, Mic, MicOff, Youtube, Link as LinkIcon } from 'lucide-react'

const Month1Practice = () => {
  const [activeTab, setActiveTab] = useState('listening')
  const [currentExercise, setCurrentExercise] = useState(0)
  const [userAnswer, setUserAnswer] = useState('')
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [dailyJournal, setDailyJournal] = useState('')
  const [journalHistory, setJournalHistory] = useState([])
  const [selectedPhrases, setSelectedPhrases] = useState([])
  const [speakingTopic, setSpeakingTopic] = useState('')
  const [speakingAnswer, setSpeakingAnswer] = useState('')
  const [completedToday, setCompletedToday] = useState({
    listening: false,
    writing: false,
    vocabulary: false,
    speaking: false
  })
  
  // New states for enhanced shadowing
  const [videoUrl, setVideoUrl] = useState('')
  const [embedUrl, setEmbedUrl] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState('')
  const recognitionRef = useRef(null)
  const [transcriptFile, setTranscriptFile] = useState(null)
  const [transcriptLines, setTranscriptLines] = useState([])
  const [currentLine, setCurrentLine] = useState(0)
  const [videoPlayer, setVideoPlayer] = useState(null)
  const [isVideoPaused, setIsVideoPaused] = useState(true)
  const iframeRef = useRef(null)

  // Load từ localStorage
  useEffect(() => {
    const saved = localStorage.getItem('journalHistory')
    if (saved) setJournalHistory(JSON.parse(saved))
    
    const savedProgress = localStorage.getItem('month1Progress')
    if (savedProgress) setCompletedToday(JSON.parse(savedProgress))
    
    // Initialize Speech Recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = 'en-US'
      
      recognitionRef.current.onresult = (event) => {
        let finalTranscript = ''
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' '
          }
        }
        if (finalTranscript) {
          setTranscript(prev => prev + finalTranscript)
          setUserAnswer(prev => prev + finalTranscript)
        }
      }
      
      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error)
        setIsRecording(false)
      }
    }
  }, [])

  // Shadowing exercises
  const shadowingExercises = [
    {
      id: 1,
      sentence: "I woke up early this morning.",
      translation: "Tôi thức dậy sớm sáng nay.",
      audio: "sentence1"
    },
    {
      id: 2,
      sentence: "The weather is beautiful today.",
      translation: "Thời tiết hôm nay thật đẹp.",
      audio: "sentence2"
    },
    {
      id: 3,
      sentence: "I'm learning English every day.",
      translation: "Tôi học tiếng Anh mỗi ngày.",
      audio: "sentence3"
    },
    {
      id: 4,
      sentence: "Practice makes perfect.",
      translation: "Có công mài sắt có ngày nên kim.",
      audio: "sentence4"
    },
    {
      id: 5,
      sentence: "I enjoy studying with AI.",
      translation: "Tôi thích học với AI.",
      audio: "sentence5"
    }
  ]

  // Phrases to learn
  const phrasesList = [
    { phrase: "I'm into", meaning: "Tôi rất thích", example: "I'm into reading books." },
    { phrase: "I'm used to", meaning: "Tôi đã quen với", example: "I'm used to waking up early." },
    { phrase: "It depends on", meaning: "Còn tùy vào", example: "It depends on the weather." },
    { phrase: "I can't help", meaning: "Tôi không thể không", example: "I can't help thinking about it." },
    { phrase: "I'd rather", meaning: "Tôi thích... hơn", example: "I'd rather stay home today." },
    { phrase: "I'm looking forward to", meaning: "Tôi đang mong chờ", example: "I'm looking forward to the weekend." },
    { phrase: "It's worth", meaning: "Điều đó đáng", example: "It's worth trying." },
    { phrase: "I feel like", meaning: "Tôi cảm thấy muốn", example: "I feel like going for a walk." }
  ]

  // Speaking topics
  const speakingTopics = [
    "Tell me about your favorite food and why you like it.",
    "Describe your daily routine.",
    "What do you do in your free time?",
    "Talk about your family.",
    "What are your hobbies?",
    "Describe your hometown.",
    "What kind of music do you like?",
    "Tell me about your best friend."
  ]

  const playAudio = (text) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'en-US'
    utterance.rate = 0.8
    window.speechSynthesis.speak(utterance)
  }
  
  // Parse transcript file (VTT or SRT format)
  const parseTranscriptFile = (content) => {
    const lines = []
    
    // Remove VTT header if exists
    content = content.replace(/^WEBVTT\n\n/, '')
    
    // Split by double newline to get segments
    const segments = content.split(/\n\n+/)
    
    segments.forEach(segment => {
      const segmentLines = segment.trim().split('\n')
      
      // Skip empty segments
      if (segmentLines.length < 2) return
      
      // Find the text line (skip timestamps and numbering)
      let text = ''
      let startTime = null
      
      segmentLines.forEach(line => {
        // Check if line contains timestamp
        if (line.includes('-->')) {
          const timeMatch = line.match(/(\d{2}:\d{2}:\d{2}\.\d{3}|\d{2}:\d{2}\.\d{3})/)
          if (timeMatch) {
            startTime = timeMatch[1]
          }
        } else if (!line.match(/^\d+$/) && line.trim()) {
          // It's the actual text line
          text = line.replace(/<[^>]*>/g, '').trim() // Remove HTML tags
        }
      })
      
      if (text) {
        lines.push({ text, startTime })
      }
    })
    
    return lines
  }
  
  // Handle transcript file upload
  const handleTranscriptUpload = (event) => {
    const file = event.target.files[0]
    if (!file) return
    
    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target.result
      const parsed = parseTranscriptFile(content)
      setTranscriptLines(parsed)
      setCurrentLine(0)
      setUserAnswer('')
      setShowFeedback(false)
      console.log('Loaded transcript lines:', parsed)
    }
    reader.readAsText(file)
    setTranscriptFile(file)
  }
  
  // YouTube Player API integration
  useEffect(() => {
    if (embedUrl && embedUrl.includes('youtube.com')) {
      // Load YouTube IFrame API
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      const firstScriptTag = document.getElementsByTagName('script')[0]
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)
      
      window.onYouTubeIframeAPIReady = () => {
        console.log('YouTube API Ready')
      }
    }
  }, [embedUrl])
  
  // Control video playback
  const sendMessageToPlayer = (action) => {
    if (iframeRef.current) {
      const message = JSON.stringify({
        event: 'command',
        func: action,
        args: []
      })
      iframeRef.current.contentWindow.postMessage(message, '*')
    }
  }
  
  const playVideo = () => {
    sendMessageToPlayer('playVideo')
    setIsVideoPaused(false)
  }
  
  const pauseVideo = () => {
    sendMessageToPlayer('pauseVideo')
    setIsVideoPaused(true)
  }
  
  // Check answer against transcript
  const checkTranscriptAnswer = () => {
    if (transcriptLines.length === 0) {
      // Fallback to original checking
      checkShadowing()
      return
    }
    
    const currentTranscript = transcriptLines[currentLine]
    const userText = userAnswer.toLowerCase().trim()
    const correctText = currentTranscript.text.toLowerCase().trim()
    
    // Simple similarity check (can be improved with fuzzy matching)
    const isMatch = userText === correctText || 
                    correctText.includes(userText) || 
                    userText.includes(correctText)
    
    setIsCorrect(isMatch)
    setShowFeedback(true)
    
    if (isMatch) {
      // Mark as completed
      setCompletedToday({...completedToday, listening: true})
      localStorage.setItem('month1Progress', JSON.stringify({...completedToday, listening: true}))
      
      // Auto advance after 2 seconds
      setTimeout(() => {
        if (currentLine < transcriptLines.length - 1) {
          setCurrentLine(currentLine + 1)
          setUserAnswer('')
          setShowFeedback(false)
          setTranscript('')
          // Play video for next segment
          playVideo()
        }
      }, 2000)
    }
  }
  
  // Convert YouTube URL to embed URL
  const handleVideoUrlSubmit = () => {
    let embedCode = ''
    
    // YouTube URL patterns
    if (videoUrl.includes('youtube.com/watch?v=')) {
      const videoId = videoUrl.split('v=')[1]?.split('&')[0]
      embedCode = `https://www.youtube.com/embed/${videoId}?enablejsapi=1`
    } else if (videoUrl.includes('youtu.be/')) {
      const videoId = videoUrl.split('youtu.be/')[1]?.split('?')[0]
      embedCode = `https://www.youtube.com/embed/${videoId}?enablejsapi=1`
    } else if (videoUrl.includes('youtube.com/embed/')) {
      embedCode = videoUrl.includes('enablejsapi=1') ? videoUrl : videoUrl + '?enablejsapi=1'
    } else {
      // Try to use as direct embed URL
      embedCode = videoUrl
    }
    
    setEmbedUrl(embedCode)
    setIsVideoPaused(true)
  }
  
  // Speech Recognition functions
  const startRecording = () => {
    if (recognitionRef.current) {
      setTranscript('')
      setUserAnswer('')
      recognitionRef.current.start()
      setIsRecording(true)
    }
  }
  
  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsRecording(false)
    }
  }
  
  const clearTranscript = () => {
    setTranscript('')
    setUserAnswer('')
    setShowFeedback(false)
  }

  const checkShadowing = () => {
    const currentSentence = shadowingExercises[currentExercise]
    const isMatch = userAnswer.toLowerCase().trim() === currentSentence.sentence.toLowerCase().trim()
    setIsCorrect(isMatch)
    setShowFeedback(true)
    
    if (isMatch) {
      setCompletedToday({...completedToday, listening: true})
      localStorage.setItem('month1Progress', JSON.stringify({...completedToday, listening: true}))
    }
  }

  const saveJournal = () => {
    const newEntry = {
      date: new Date().toLocaleDateString('vi-VN'),
      content: dailyJournal
    }
    const updated = [newEntry, ...journalHistory].slice(0, 30)
    setJournalHistory(updated)
    localStorage.setItem('journalHistory', JSON.stringify(updated))
    setDailyJournal('')
    setCompletedToday({...completedToday, writing: true})
    localStorage.setItem('month1Progress', JSON.stringify({...completedToday, writing: true}))
    alert('✅ Đã lưu nhật ký! Gửi cho ChatGPT để được chấm điểm nhé!')
  }

  const togglePhrase = (phrase) => {
    if (selectedPhrases.includes(phrase)) {
      setSelectedPhrases(selectedPhrases.filter(p => p !== phrase))
    } else {
      setSelectedPhrases([...selectedPhrases, phrase])
      if (selectedPhrases.length + 1 >= 5) {
        setCompletedToday({...completedToday, vocabulary: true})
        localStorage.setItem('month1Progress', JSON.stringify({...completedToday, vocabulary: true}))
      }
    }
  }

  const generateSpeakingTopic = () => {
    const randomTopic = speakingTopics[Math.floor(Math.random() * speakingTopics.length)]
    setSpeakingTopic(randomTopic)
    setSpeakingAnswer('')
  }

  const submitSpeaking = () => {
    if (speakingAnswer.trim().length > 20) {
      setCompletedToday({...completedToday, speaking: true})
      localStorage.setItem('month1Progress', JSON.stringify({...completedToday, speaking: true}))
      alert('✅ Bài nói đã hoàn thành! Copy và gửi cho ChatGPT để được feedback!')
    } else {
      alert('Hãy nói ít nhất 3-4 câu nhé!')
    }
  }

  const tabs = [
    { id: 'listening', name: 'Nghe & Nói', icon: Headphones, color: 'bg-blue-500' },
    { id: 'writing', name: 'Viết Nhật Ký', icon: Edit3, color: 'bg-green-500' },
    { id: 'vocabulary', name: 'Từ Vựng', icon: BookOpen, color: 'bg-yellow-500' },
    { id: 'speaking', name: 'Luyện Nói', icon: MessageCircle, color: 'bg-purple-500' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2 rounded-full shadow-md mb-6">
            <Sparkles className="w-5 h-5 text-white" />
            <span className="text-sm font-semibold text-white tracking-wide">THÁNG 1 - KÍCH HOẠT NÃO TIẾNG ANH</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Luyện Tập Thực Hành
            </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Hoàn thành 4 nhiệm vụ mỗi ngày để xây dựng nền tảng tiếng Anh vững chắc
          </p>
        </div>

        {/* Progress Dashboard */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {tabs.map((tab) => (
            <div key={tab.id} className={`bg-white rounded-xl p-4 shadow-md border-2 ${completedToday[tab.id] ? 'border-green-500' : 'border-gray-200'}`}>
              <div className="flex items-center justify-between mb-2">
                <tab.icon className={`w-6 h-6 ${completedToday[tab.id] ? 'text-green-500' : 'text-gray-400'}`} />
                {completedToday[tab.id] && <Check className="w-5 h-5 text-green-500" />}
              </div>
              <h3 className="text-sm font-bold text-gray-900">{tab.name}</h3>
              <p className="text-xs text-gray-500">{completedToday[tab.id] ? '✓ Hoàn thành' : 'Chưa hoàn thành'}</p>
            </div>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="flex overflow-x-auto space-x-2 mb-8 pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? `${tab.color} text-white shadow-lg scale-105`
                  : 'bg-white text-gray-700 hover:shadow-md'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
          {/* Listening & Speaking Tab */}
          {activeTab === 'listening' && (
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <Headphones className="w-8 h-8 text-blue-500" />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Shadowing Practice</h2>
                  <p className="text-gray-600">Nghe và lặp lại - Xây dựng "cơ bắp miệng"</p>
                </div>
              </div>

              {/* Video URL Input */}
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                  <Youtube className="w-6 h-6 text-red-500" />
                  <span>Thêm video để luyện tập</span>
                </h3>
                <div className="flex gap-3 mb-4">
                  <div className="flex-1 relative">
                    <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleVideoUrlSubmit()}
                      placeholder="Paste YouTube URL hoặc video link..."
                      className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                    />
                  </div>
                  <button
                    onClick={handleVideoUrlSubmit}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    Tải video
                  </button>
                </div>
                
                {/* Transcript Upload */}
                <div className="border-t border-purple-200 pt-4">
                  <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-2">
                    <span>📄 Tải file transcript (VTT hoặc SRT):</span>
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="file"
                      accept=".vtt,.srt"
                      onChange={handleTranscriptUpload}
                      className="flex-1 text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                    />
                    {transcriptFile && (
                      <span className="text-sm text-green-600 flex items-center">
                        <Check className="w-4 h-4 mr-1" />
                        {transcriptLines.length} câu đã tải
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Video Player */}
              {embedUrl && (
                <div className="mb-6">
                  <div className="rounded-xl overflow-hidden shadow-lg mb-4">
                    <iframe
                      ref={iframeRef}
                      width="100%"
                      height="450"
                      src={embedUrl}
                      title="Practice Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="rounded-xl"
                    ></iframe>
                  </div>
                  
                  {/* Video Controls for Transcript Mode */}
                  {transcriptLines.length > 0 && (
                    <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <span className="text-sm font-bold text-gray-700">
                            Câu {currentLine + 1} / {transcriptLines.length}
                          </span>
                          {transcriptLines[currentLine]?.startTime && (
                            <span className="text-xs text-gray-500 ml-2">
                              ⏱️ {transcriptLines[currentLine].startTime}
                            </span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={playVideo}
                            disabled={!isVideoPaused}
                            className="flex items-center space-x-1 px-3 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed text-sm transition-all"
                          >
                            <Play className="w-4 h-4" />
                            <span>Play</span>
                          </button>
                          <button
                            onClick={pauseVideo}
                            disabled={isVideoPaused}
                            className="flex items-center space-x-1 px-3 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-sm transition-all"
                          >
                            <Pause className="w-4 h-4" />
                            <span>Pause</span>
                          </button>
                        </div>
                      </div>
                      
                      {/* Current sentence to transcribe */}
                      <div className="bg-white rounded-lg p-4">
                        <p className="text-sm text-gray-500 mb-1">Câu cần chép:</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {showFeedback ? transcriptLines[currentLine]?.text : '🔒 Nghe và chép lại...'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Speech Recognition Section */}
              <div className="bg-blue-50 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                  <Mic className="w-6 h-6 text-blue-500" />
                  <span>Ghi âm và kiểm tra tự động</span>
                </h3>
                
                <div className="bg-white rounded-lg p-6 mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-gray-600">
                      {isRecording ? '🔴 Đang ghi âm...' : 'Nhấn nút để bắt đầu ghi âm'}
                    </span>
                    <div className="flex gap-2">
                      {!isRecording ? (
                        <button
                          onClick={startRecording}
                          className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
                        >
                          <Mic className="w-5 h-5" />
                          <span>Bắt đầu ghi</span>
                        </button>
                      ) : (
                        <button
                          onClick={stopRecording}
                          className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all animate-pulse"
                        >
                          <MicOff className="w-5 h-5" />
                          <span>Dừng ghi</span>
                        </button>
                      )}
                      <button
                        onClick={clearTranscript}
                        className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all"
                      >
                        <RotateCw className="w-5 h-5" />
                        <span>Làm mới</span>
                      </button>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 min-h-[100px]">
                    <p className="text-sm text-gray-500 mb-2">Văn bản đã ghi:</p>
                    <p className="text-gray-900 text-lg">
                      {userAnswer || 'Chưa có văn bản...'}
                    </p>
                  </div>
                </div>

                {!embedUrl && (
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Hoặc luyện với câu mẫu:</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-semibold text-blue-700">Câu {currentExercise + 1} / {shadowingExercises.length}</span>
                      <button
                        onClick={() => playAudio(shadowingExercises[currentExercise].sentence)}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
                      >
                        <Volume2 className="w-5 h-5" />
                        <span>Nghe</span>
                      </button>
                    </div>

                    <div className="bg-white rounded-lg p-6 mb-4">
                      <p className="text-2xl font-bold text-gray-900 mb-2">{shadowingExercises[currentExercise].sentence}</p>
                      <p className="text-gray-600">🇻🇳 {shadowingExercises[currentExercise].translation}</p>
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <input
                    type="text"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !showFeedback && (transcriptLines.length > 0 ? checkTranscriptAnswer() : checkShadowing())}
                    placeholder={transcriptLines.length > 0 ? "Gõ lại câu bạn nghe từ video..." : "Hoặc gõ lại câu bạn nghe được..."}
                    className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                    disabled={showFeedback}
                  />
                  {!showFeedback && (
                    <button
                      onClick={transcriptLines.length > 0 ? checkTranscriptAnswer : checkShadowing}
                      className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 font-semibold transition-all"
                    >
                      Kiểm tra
                    </button>
                  )}
                </div>

                {showFeedback && (
                  <div className={`p-4 rounded-lg mt-4 ${isCorrect ? 'bg-green-50 border-2 border-green-200' : 'bg-orange-50 border-2 border-orange-200'}`}>
                    <p className="font-bold text-lg mb-2">{isCorrect ? '✅ Chính xác!' : '📝 Gần đúng rồi!'}</p>
                    {!isCorrect && transcriptLines.length > 0 && (
                      <p className="text-gray-700">Đáp án: <span className="font-semibold">{transcriptLines[currentLine]?.text}</span></p>
                    )}
                    {!isCorrect && !embedUrl && <p className="text-gray-700">Đáp án: <span className="font-semibold">{shadowingExercises[currentExercise].sentence}</span></p>}
                    {isCorrect && transcriptLines.length > 0 && currentLine < transcriptLines.length - 1 && (
                      <p className="text-green-700 mt-2">🎬 Video sẽ tự động play tiếp trong 2 giây...</p>
                    )}
                  </div>
                )}

                {/* Navigation for transcript mode */}
                {transcriptLines.length > 0 && (
                  <div className="flex justify-between mt-4">
                    <button
                      onClick={() => {
                        if (currentLine > 0) {
                          setCurrentLine(currentLine - 1)
                          setUserAnswer('')
                          setShowFeedback(false)
                          setTranscript('')
                        }
                      }}
                      disabled={currentLine === 0}
                      className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      <span>Câu trước</span>
                    </button>
                    <button
                      onClick={() => {
                        if (currentLine < transcriptLines.length - 1) {
                          setCurrentLine(currentLine + 1)
                          setUserAnswer('')
                          setShowFeedback(false)
                          setTranscript('')
                        }
                      }}
                      disabled={currentLine === transcriptLines.length - 1}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <span>Câu tiếp</span>
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}

                {!embedUrl && (
                  <div className="flex justify-between mt-4">
                    <button
                      onClick={() => {
                        setCurrentExercise(Math.max(0, currentExercise - 1))
                        setUserAnswer('')
                        setShowFeedback(false)
                        setTranscript('')
                      }}
                      disabled={currentExercise === 0}
                      className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      <span>Câu trước</span>
                    </button>
                    <button
                      onClick={() => {
                        setCurrentExercise(Math.min(shadowingExercises.length - 1, currentExercise + 1))
                        setUserAnswer('')
                        setShowFeedback(false)
                        setTranscript('')
                      }}
                      disabled={currentExercise === shadowingExercises.length - 1}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <span>Câu tiếp</span>
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>

              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="font-bold text-purple-900 mb-2">💡 Hướng dẫn sử dụng:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• <strong>Paste link YouTube:</strong> Dán link video vào ô và nhấn "Tải video" để xem</li>
                  <li>• <strong>Tải transcript:</strong> Upload file VTT hoặc SRT để luyện theo từng câu</li>
                  <li>• <strong>Chế độ transcript:</strong> Video sẽ tự dừng, bạn chép lại câu, kiểm tra đúng mới play tiếp</li>
                  <li>• <strong>Ghi âm tự động:</strong> Nhấn "Bắt đầu ghi" và nói, văn bản sẽ tự động hiển thị</li>
                  <li>• <strong>Gõ thủ công:</strong> Hoặc bạn có thể gõ lại những gì nghe được</li>
                  <li>• <strong>Luyện với câu mẫu:</strong> Nếu không có video, sử dụng 5 câu mẫu có sẵn</li>
                  <li>• <strong>Lặp lại nhiều lần:</strong> Càng luyện nhiều, "cơ bắp miệng" càng mạnh!</li>
                </ul>
                
                <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm font-semibold text-blue-900 mb-1">📥 Cách lấy transcript từ YouTube:</p>
                  <ol className="text-sm text-blue-800 space-y-1">
                    <li>1. Mở video YouTube → Click "..." → "Show transcript"</li>
                    <li>2. Hoặc dùng tools online: downsub.com, youtubetranscript.com</li>
                    <li>3. Download file .vtt hoặc .srt và upload vào đây</li>
                  </ol>
                </div>
              </div>
            </div>
          )}

          {/* Writing Journal Tab */}
          {activeTab === 'writing' && (
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <Edit3 className="w-8 h-8 text-green-500" />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Viết Nhật Ký Hằng Ngày</h2>
                  <p className="text-gray-600">Viết 3-5 câu về ngày hôm nay</p>
                </div>
              </div>

              <div className="bg-green-50 rounded-xl p-6 mb-6">
                <h3 className="font-bold text-green-900 mb-3">📝 Nhật ký hôm nay:</h3>
                <textarea
                  value={dailyJournal}
                  onChange={(e) => setDailyJournal(e.target.value)}
                  placeholder="Example: Today I woke up early. I had a quick breakfast and studied English. I feel happy because I'm improving my skills..."
                  className="w-full h-40 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none resize-none mb-4"
                />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">{dailyJournal.split(' ').filter(w => w).length} từ</span>
                  <button
                    onClick={saveJournal}
                    disabled={dailyJournal.trim().length < 10}
                    className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                  >
                    Lưu nhật ký
                  </button>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 mb-6">
                <h3 className="font-bold text-green-900 mb-3">🤖 AI Hỗ trợ:</h3>
                <div className="bg-white rounded-lg p-4 mb-3">
                  <p className="text-gray-800 italic">&quot;Please correct my sentences and explain the grammar mistakes.&quot;</p>
                </div>
                <p className="text-sm text-green-800">Copy nhật ký của bạn và gửi cho ChatGPT kèm theo câu lệnh trên để được chấm điểm!</p>
              </div>

              {/* Journal History */}
              {journalHistory.length > 0 && (
                <div>
                  <h3 className="font-bold text-gray-900 mb-4">📚 Lịch sử nhật ký:</h3>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {journalHistory.map((entry, idx) => (
                      <div key={idx} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <div className="flex items-center space-x-2 mb-2">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-sm font-semibold text-gray-600">{entry.date}</span>
                        </div>
                        <p className="text-gray-800">{entry.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Vocabulary Tab */}
          {activeTab === 'vocabulary' && (
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <BookOpen className="w-8 h-8 text-yellow-600" />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Học Cụm Từ Hằng Ngày</h2>
                  <p className="text-gray-600">Chọn 5 cụm từ để học hôm nay</p>
                </div>
              </div>

              <div className="bg-yellow-50 rounded-xl p-6 mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-yellow-900">Đã chọn: {selectedPhrases.length} / 5</h3>
                  {selectedPhrases.length >= 5 && <span className="text-green-600 font-semibold">✓ Hoàn thành!</span>}
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {phrasesList.map((item, idx) => {
                    const isSelected = selectedPhrases.includes(item.phrase)
                    return (
                      <div
                        key={idx}
                        onClick={() => togglePhrase(item.phrase)}
                        className={`bg-white rounded-lg p-4 border-2 cursor-pointer transition-all ${
                          isSelected ? 'border-yellow-500 bg-yellow-50' : 'border-gray-200 hover:border-yellow-300'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-bold text-lg text-gray-900">{item.phrase}</h4>
                          {isSelected && <Check className="w-5 h-5 text-yellow-600" />}
                        </div>
                        <p className="text-blue-600 font-semibold mb-2">{item.meaning}</p>
                        <p className="text-gray-700 italic text-sm">{item.example}</p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            playAudio(item.example)
                          }}
                          className="mt-2 flex items-center space-x-1 text-sm text-purple-600 hover:text-purple-700"
                        >
                          <Volume2 className="w-4 h-4" />
                          <span>Nghe</span>
                        </button>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-200">
                <h3 className="font-bold text-yellow-900 mb-3">📚 Cách học hiệu quả:</h3>
                <ul className="space-y-2 text-yellow-800">
                  <li>• Ghi vào "phrase book" nhỏ</li>
                  <li>• Tạo câu ví dụ của riêng bạn</li>
                  <li>• Dùng trong bài viết nhật ký</li>
                  <li>• Ôn lại mỗi tối trước khi ngủ</li>
                </ul>
              </div>
            </div>
          )}

          {/* Speaking Tab */}
          {activeTab === 'speaking' && (
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <MessageCircle className="w-8 h-8 text-purple-500" />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Luyện Nói Ngắn</h2>
                  <p className="text-gray-600">Nói về chủ đề trong 5 phút</p>
                </div>
              </div>

              {!speakingTopic ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-6">🎤</div>
                  <h3 className="text-xl font-bold mb-4">Sẵn sàng luyện nói chưa?</h3>
                  <button
                    onClick={generateSpeakingTopic}
                    className="px-8 py-4 bg-purple-500 text-white rounded-xl font-bold text-lg hover:bg-purple-600 transition-all shadow-lg"
                  >
                    Lấy chủ đề ngẫu nhiên
                  </button>
                </div>
              ) : (
                <div>
                  <div className="bg-purple-50 rounded-xl p-6 mb-6 border-2 border-purple-200">
                    <h3 className="font-bold text-purple-900 mb-3">🎯 Chủ đề của bạn:</h3>
                    <p className="text-xl text-gray-900 mb-4">{speakingTopic}</p>
                    <button
                      onClick={generateSpeakingTopic}
                      className="flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-semibold"
                    >
                      <RotateCw className="w-4 h-4" />
                      <span>Đổi chủ đề khác</span>
                    </button>
                  </div>

                  <div className="bg-white rounded-xl p-6 mb-6 border-2 border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-3">✍️ Viết nháp câu trả lời (hoặc nói trực tiếp):</h3>
                    <textarea
                      value={speakingAnswer}
                      onChange={(e) => setSpeakingAnswer(e.target.value)}
                      placeholder="Viết các ý chính bạn muốn nói... hoặc nói trực tiếp và ghi âm lại!"
                      className="w-full h-40 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none resize-none"
                    />
                  </div>

                  <div className="flex justify-between items-center">
                    <button
                      onClick={() => {
                        setSpeakingTopic('')
                        setSpeakingAnswer('')
                      }}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                    >
                      Bỏ qua
                    </button>
                    <button
                      onClick={submitSpeaking}
                      className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 font-semibold"
                    >
                      Hoàn thành bài nói
                    </button>
                  </div>

                  <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
                    <h3 className="font-bold text-purple-900 mb-3">🤖 Gửi cho ChatGPT:</h3>
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-gray-800 italic">&quot;Let&apos;s talk for 5 minutes about [topic]. Ask me follow-up questions and correct my pronunciation.&quot;</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Achievement Section */}
        {Object.values(completedToday).every(v => v) && (
          <div className="mt-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-8 text-white text-center shadow-xl">
            <Award className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-2">🎉 Xuất sắc!</h2>
            <p className="text-lg">Bạn đã hoàn thành tất cả nhiệm vụ hôm nay!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Month1Practice
