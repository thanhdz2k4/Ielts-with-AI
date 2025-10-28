import { useState } from 'react'
import { Headphones, Play, Pause, RotateCcw, Volume2, CheckCircle, XCircle, Clock, Award } from 'lucide-react'

const Listening = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)

  const tests = [
    {
      id: 1,
      title: 'IELTS Listening Test 1',
      level: 'Beginner',
      duration: '30 min',
      parts: 4,
      questions: 40,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      title: 'IELTS Listening Test 2',
      level: 'Intermediate',
      duration: '30 min',
      parts: 4,
      questions: 40,
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 3,
      title: 'IELTS Listening Test 3',
      level: 'Advanced',
      duration: '30 min',
      parts: 4,
      questions: 40,
      color: 'from-green-500 to-emerald-500'
    }
  ]

  const questions = [
    {
      id: 1,
      question: 'The man wants to join the _____ club.',
      correctAnswer: 'swimming',
      type: 'fill-in'
    },
    {
      id: 2,
      question: 'Membership fee is _____ dollars per month.',
      correctAnswer: '50',
      type: 'fill-in'
    },
    {
      id: 3,
      question: 'The club is open from Monday to _____.',
      correctAnswer: 'Saturday',
      type: 'fill-in'
    },
    {
      id: 4,
      question: 'What is the main topic of the conversation?',
      options: ['Joining a sports club', 'Booking a hotel', 'Buying equipment', 'Planning a trip'],
      correctAnswer: 0,
      type: 'multiple-choice'
    }
  ]

  const handleAnswerChange = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value })
  }

  const checkAnswers = () => {
    setShowResults(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            <span className="gradient-text">IELTS Listening</span>
          </h1>
          <p className="text-gray-600">Luyện tập kỹ năng nghe hiểu với các bài test thực tế</p>
        </div>

        {/* Practice Tests Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {tests.map((test) => (
            <div key={test.id} className="card hover:scale-105 transition-transform">
              <div className={`w-16 h-16 bg-gradient-to-br ${test.color} rounded-xl flex items-center justify-center mb-4 mx-auto`}>
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">{test.title}</h3>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Level:</span>
                  <span className={`font-semibold ${
                    test.level === 'Beginner' ? 'text-green-600' :
                    test.level === 'Intermediate' ? 'text-yellow-600' : 'text-red-600'
                  }`}>{test.level}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-semibold text-gray-900">{test.duration}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Questions:</span>
                  <span className="font-semibold text-gray-900">{test.questions}</span>
                </div>
              </div>
              <button className="w-full btn-primary text-sm">
                Start Test
              </button>
            </div>
          ))}
        </div>

        {/* Practice Area */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Audio Player */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card bg-gradient-to-br from-white to-blue-50 border-2 border-primary-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Part 1: Social Needs</h2>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>5:30</span>
                </div>
              </div>

              {/* Audio Waveform Visualization */}
              <div className="bg-gray-100 rounded-lg p-6 mb-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Volume2 className="w-5 h-5 text-primary-600" />
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full" style={{ width: '35%' }}></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">1:55 / 5:30</span>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center space-x-4">
                  <button className="p-3 hover:bg-gray-200 rounded-full transition-colors">
                    <RotateCcw className="w-5 h-5 text-gray-600" />
                  </button>
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-14 h-14 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center hover:shadow-lg transition-all"
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6 text-white" />
                    ) : (
                      <Play className="w-6 h-6 text-white ml-1" />
                    )}
                  </button>
                  <button className="p-3 hover:bg-gray-200 rounded-full transition-colors">
                    <Volume2 className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                <p className="text-sm text-gray-700">
                  <strong>💡 Tip:</strong> You will hear the recording only ONCE. Take notes while listening.
                </p>
              </div>
            </div>

            {/* Questions */}
            <div className="card">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Questions 1-4</h3>
              <div className="space-y-6">
                {questions.map((q) => (
                  <div key={q.id} className="border-b border-gray-200 pb-6 last:border-0">
                    <div className="flex items-start space-x-3 mb-3">
                      <span className="w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {q.id}
                      </span>
                      <p className="font-semibold text-gray-900 flex-1">{q.question}</p>
                    </div>

                    {q.type === 'fill-in' ? (
                      <input
                        type="text"
                        placeholder="Type your answer here..."
                        value={answers[q.id] || ''}
                        onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                        className="input-field ml-11"
                        disabled={showResults}
                      />
                    ) : (
                      <div className="ml-11 space-y-2">
                        {q.options.map((option, idx) => (
                          <label
                            key={idx}
                            className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-all ${
                              showResults
                                ? idx === q.correctAnswer
                                  ? 'bg-green-100 border-2 border-green-500'
                                  : answers[q.id] === idx
                                  ? 'bg-red-100 border-2 border-red-500'
                                  : 'bg-gray-50'
                                : answers[q.id] === idx
                                ? 'bg-primary-100 border-2 border-primary-500'
                                : 'bg-gray-50 hover:bg-gray-100'
                            }`}
                          >
                            <input
                              type="radio"
                              name={`question-${q.id}`}
                              checked={answers[q.id] === idx}
                              onChange={() => handleAnswerChange(q.id, idx)}
                              disabled={showResults}
                              className="w-4 h-4"
                            />
                            <span className="text-gray-900">{option}</span>
                            {showResults && idx === q.correctAnswer && (
                              <CheckCircle className="w-5 h-5 text-green-600 ml-auto" />
                            )}
                            {showResults && answers[q.id] === idx && idx !== q.correctAnswer && (
                              <XCircle className="w-5 h-5 text-red-600 ml-auto" />
                            )}
                          </label>
                        ))}
                      </div>
                    )}

                    {showResults && q.type === 'fill-in' && (
                      <div className="ml-11 mt-2">
                        {answers[q.id]?.toLowerCase() === q.correctAnswer.toLowerCase() ? (
                          <div className="flex items-center space-x-2 text-green-600">
                            <CheckCircle className="w-5 h-5" />
                            <span className="font-semibold">Correct!</span>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2 text-red-600">
                              <XCircle className="w-5 h-5" />
                              <span className="font-semibold">Incorrect</span>
                            </div>
                            <p className="text-sm text-gray-600">
                              Correct answer: <strong className="text-green-600">{q.correctAnswer}</strong>
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {!showResults ? (
                <button onClick={checkAnswers} className="w-full btn-primary mt-6">
                  Submit Answers
                </button>
              ) : (
                <button onClick={() => setShowResults(false)} className="w-full btn-outline mt-6">
                  Try Again
                </button>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress */}
            <div className="card bg-gradient-to-br from-primary-500 to-secondary-600 text-white">
              <h3 className="text-lg font-semibold mb-4">Your Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Part 1</span>
                    <span className="text-sm font-bold">4/10</span>
                  </div>
                  <div className="bg-white/20 rounded-full h-2">
                    <div className="bg-white h-2 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Overall Score</span>
                    <span className="text-sm font-bold">Band 6.5</span>
                  </div>
                  <div className="flex items-center justify-center mt-4">
                    <Award className="w-12 h-12" />
                  </div>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Listening Tips</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>Read questions before listening</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>Listen for key words and synonyms</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>Pay attention to numbers and dates</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>Check spelling and grammar</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>Transfer answers carefully</span>
                </li>
              </ul>
            </div>

            {/* Band Score Guide */}
            <div className="card bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Band Score</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>39-40:</span>
                  <span className="font-bold text-green-600">Band 9.0</span>
                </div>
                <div className="flex justify-between">
                  <span>37-38:</span>
                  <span className="font-bold text-green-600">Band 8.5</span>
                </div>
                <div className="flex justify-between">
                  <span>35-36:</span>
                  <span className="font-bold text-green-600">Band 8.0</span>
                </div>
                <div className="flex justify-between">
                  <span>32-34:</span>
                  <span className="font-bold text-blue-600">Band 7.5</span>
                </div>
                <div className="flex justify-between">
                  <span>30-31:</span>
                  <span className="font-bold text-blue-600">Band 7.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Listening
