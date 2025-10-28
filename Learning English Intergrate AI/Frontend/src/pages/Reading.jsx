import { useState } from 'react'
import { BookOpen, Clock, CheckCircle, XCircle, Award, FileText } from 'lucide-react'

const Reading = () => {
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [timeLeft, setTimeLeft] = useState(60 * 60) // 60 minutes

  const passage = `The Internet of Things

The Internet of Things (IoT) refers to the ever-growing network of physical objects that feature an IP address for internet connectivity, and the communication that occurs between these objects and other Internet-enabled devices and systems. IoT extends internet connectivity beyond traditional devices like desktop and laptop computers, smartphones and tablets to a diverse range of devices and everyday things that utilize embedded technology to communicate and interact with the external environment, all via the Internet.

Examples of objects that can fall into the scope of Internet of Things include connected security systems, thermostats, cars, electronic appliances, lights in household and commercial environments, alarm clocks, speaker systems, vending machines and more.

The growth of IoT is driven by a confluence of factors including the proliferation of broadband internet, the widespread adoption of smartphones and tablets, and the decreasing cost of sensors and connectivity.`

  const questions = [
    {
      id: 1,
      type: 'true-false',
      question: 'IoT only connects computers and smartphones.',
      correctAnswer: 'False'
    },
    {
      id: 2,
      type: 'true-false',
      question: 'The cost of sensors is increasing.',
      correctAnswer: 'False'
    },
    {
      id: 3,
      type: 'multiple-choice',
      question: 'What is NOT mentioned as an IoT device?',
      options: ['Security systems', 'Thermostats', 'Bicycles', 'Cars'],
      correctAnswer: 2
    },
    {
      id: 4,
      type: 'fill-in',
      question: 'IoT objects use _____ technology to communicate.',
      correctAnswer: 'embedded'
    }
  ]

  const tests = [
    { id: 1, title: 'Academic Reading Test 1', type: 'Academic', passages: 3, questions: 40 },
    { id: 2, title: 'Academic Reading Test 2', type: 'Academic', passages: 3, questions: 40 },
    { id: 3, title: 'General Training Test 1', type: 'General', passages: 3, questions: 40 }
  ]

  const handleAnswerSelect = (questionId, answer) => {
    setSelectedAnswers({ ...selectedAnswers, [questionId]: answer })
  }

  const checkAnswers = () => {
    setShowResults(true)
  }

  const calculateScore = () => {
    let correct = 0
    questions.forEach(q => {
      if (q.type === 'multiple-choice') {
        if (selectedAnswers[q.id] === q.correctAnswer) correct++
      } else if (q.type === 'true-false') {
        if (selectedAnswers[q.id] === q.correctAnswer) correct++
      } else if (q.type === 'fill-in') {
        if (selectedAnswers[q.id]?.toLowerCase() === q.correctAnswer.toLowerCase()) correct++
      }
    })
    return correct
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            <span className="gradient-text">IELTS Reading</span>
          </h1>
          <p className="text-gray-600">Master reading comprehension with AI-powered feedback</p>
        </div>

        {/* Tests Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {tests.map((test) => (
            <div key={test.id} className="card hover:scale-105 transition-transform">
              <div className={`w-16 h-16 bg-gradient-to-br ${
                test.type === 'Academic' ? 'from-purple-500 to-pink-500' : 'from-green-500 to-emerald-500'
              } rounded-xl flex items-center justify-center mb-4 mx-auto`}>
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">{test.title}</h3>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Type:</span>
                  <span className="font-semibold text-gray-900">{test.type}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Passages:</span>
                  <span className="font-semibold text-gray-900">{test.passages}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Questions:</span>
                  <span className="font-semibold text-gray-900">{test.questions}</span>
                </div>
              </div>
              <button className="w-full btn-primary text-sm">Start Test</button>
            </div>
          ))}
        </div>

        {/* Practice Area */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Passage */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Passage 1: Technology</h2>
                <div className="flex items-center space-x-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg">
                  <Clock className="w-5 h-5" />
                  <span className="font-bold">60:00</span>
                </div>
              </div>

              <div className="prose max-w-none mb-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
                <div className="whitespace-pre-line text-gray-800 leading-relaxed">
                  {passage}
                </div>
              </div>
            </div>

            {/* Questions */}
            <div className="card">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Questions 1-4</h3>
              <div className="space-y-6">
                {questions.map((q) => (
                  <div key={q.id} className="border-b border-gray-200 pb-6 last:border-0">
                    <div className="flex items-start space-x-3 mb-3">
                      <span className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {q.id}
                      </span>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 mb-3">{q.question}</p>

                        {q.type === 'true-false' && (
                          <div className="space-y-2">
                            {['True', 'False', 'Not Given'].map((option) => (
                              <label
                                key={option}
                                className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-all ${
                                  showResults
                                    ? option === q.correctAnswer
                                      ? 'bg-green-100 border-2 border-green-500'
                                      : selectedAnswers[q.id] === option
                                      ? 'bg-red-100 border-2 border-red-500'
                                      : 'bg-gray-50'
                                    : selectedAnswers[q.id] === option
                                    ? 'bg-purple-100 border-2 border-purple-500'
                                    : 'bg-gray-50 hover:bg-gray-100'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`question-${q.id}`}
                                  checked={selectedAnswers[q.id] === option}
                                  onChange={() => handleAnswerSelect(q.id, option)}
                                  disabled={showResults}
                                  className="w-4 h-4"
                                />
                                <span className="text-gray-900">{option}</span>
                                {showResults && option === q.correctAnswer && (
                                  <CheckCircle className="w-5 h-5 text-green-600 ml-auto" />
                                )}
                              </label>
                            ))}
                          </div>
                        )}

                        {q.type === 'multiple-choice' && (
                          <div className="space-y-2">
                            {q.options.map((option, idx) => (
                              <label
                                key={idx}
                                className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-all ${
                                  showResults
                                    ? idx === q.correctAnswer
                                      ? 'bg-green-100 border-2 border-green-500'
                                      : selectedAnswers[q.id] === idx
                                      ? 'bg-red-100 border-2 border-red-500'
                                      : 'bg-gray-50'
                                    : selectedAnswers[q.id] === idx
                                    ? 'bg-purple-100 border-2 border-purple-500'
                                    : 'bg-gray-50 hover:bg-gray-100'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`question-${q.id}`}
                                  checked={selectedAnswers[q.id] === idx}
                                  onChange={() => handleAnswerSelect(q.id, idx)}
                                  disabled={showResults}
                                  className="w-4 h-4"
                                />
                                <span className="text-gray-900">{option}</span>
                                {showResults && idx === q.correctAnswer && (
                                  <CheckCircle className="w-5 h-5 text-green-600 ml-auto" />
                                )}
                              </label>
                            ))}
                          </div>
                        )}

                        {q.type === 'fill-in' && (
                          <div>
                            <input
                              type="text"
                              placeholder="Type your answer..."
                              value={selectedAnswers[q.id] || ''}
                              onChange={(e) => handleAnswerSelect(q.id, e.target.value)}
                              disabled={showResults}
                              className="input-field"
                            />
                            {showResults && (
                              <div className="mt-2">
                                {selectedAnswers[q.id]?.toLowerCase() === q.correctAnswer.toLowerCase() ? (
                                  <div className="flex items-center space-x-2 text-green-600">
                                    <CheckCircle className="w-5 h-5" />
                                    <span className="font-semibold">Correct!</span>
                                  </div>
                                ) : (
                                  <div>
                                    <div className="flex items-center space-x-2 text-red-600">
                                      <XCircle className="w-5 h-5" />
                                      <span className="font-semibold">Incorrect</span>
                                    </div>
                                    <p className="text-sm text-gray-600 mt-1">
                                      Correct answer: <strong className="text-green-600">{q.correctAnswer}</strong>
                                    </p>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {!showResults ? (
                <button onClick={checkAnswers} className="w-full btn-primary mt-6">
                  Submit Answers
                </button>
              ) : (
                <div className="mt-6 space-y-4">
                  <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-lg font-semibold text-gray-900">Your Score:</span>
                      <span className="text-3xl font-bold gradient-text">{calculateScore()}/{questions.length}</span>
                    </div>
                    <p className="text-gray-600">Estimated Band Score: <strong className="text-green-600">7.0</strong></p>
                  </div>
                  <button onClick={() => setShowResults(false)} className="w-full btn-outline">
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Time Management */}
            <div className="card bg-gradient-to-br from-purple-500 to-pink-600 text-white">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                Time Management
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Passage 1:</span>
                  <span className="font-bold">20 min</span>
                </div>
                <div className="flex justify-between">
                  <span>Passage 2:</span>
                  <span className="font-bold">20 min</span>
                </div>
                <div className="flex justify-between">
                  <span>Passage 3:</span>
                  <span className="font-bold">20 min</span>
                </div>
              </div>
            </div>

            {/* Reading Strategies */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Reading Strategies</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span>Skim the passage first</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span>Read questions carefully</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span>Look for keywords</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span>Scan for specific information</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span>Don't spend too long on one question</span>
                </li>
              </ul>
            </div>

            {/* Band Score Guide */}
            <div className="card bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-purple-200">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                <Award className="w-5 h-5 mr-2 text-yellow-500" />
                Band Score (Academic)
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>39-40:</span>
                  <span className="font-bold text-green-600">9.0</span>
                </div>
                <div className="flex justify-between">
                  <span>37-38:</span>
                  <span className="font-bold text-green-600">8.5</span>
                </div>
                <div className="flex justify-between">
                  <span>35-36:</span>
                  <span className="font-bold text-green-600">8.0</span>
                </div>
                <div className="flex justify-between">
                  <span>33-34:</span>
                  <span className="font-bold text-blue-600">7.5</span>
                </div>
                <div className="flex justify-between">
                  <span>30-32:</span>
                  <span className="font-bold text-blue-600">7.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reading
