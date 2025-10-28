import { useState } from 'react'
import { Mic, Play, Pause, RotateCcw, Volume2, Award, Clock, MessageSquare } from 'lucide-react'

const Speaking = () => {
  const [isRecording, setIsRecording] = useState(false)
  const [currentPart, setCurrentPart] = useState(1)
  const [selectedTopic, setSelectedTopic] = useState(null)

  const parts = [
    {
      part: 1,
      title: 'Part 1: Introduction & Interview',
      duration: '4-5 minutes',
      description: 'The examiner asks general questions about yourself, home, family, work, studies, interests',
      icon: '👋',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      part: 2,
      title: 'Part 2: Individual Long Turn',
      duration: '3-4 minutes',
      description: 'You receive a task card with a topic. You have 1 minute to prepare and speak for 2 minutes',
      icon: '📝',
      color: 'from-purple-500 to-pink-500'
    },
    {
      part: 3,
      title: 'Part 3: Two-way Discussion',
      duration: '4-5 minutes',
      description: 'The examiner asks further questions connected to Part 2 topic',
      icon: '💭',
      color: 'from-green-500 to-emerald-500'
    }
  ]

  const part1Questions = [
    'Where are you from?',
    'Do you work or study?',
    'What do you like about your hometown?',
    'Do you enjoy your job/studies?',
    'What do you do in your free time?'
  ]

  const part2Topics = [
    {
      id: 1,
      title: 'Describe a book you recently read',
      points: [
        'What the book was about',
        'When you read it',
        'Why you chose this book',
        'And explain how you felt about it'
      ]
    },
    {
      id: 2,
      title: 'Describe a memorable trip you have taken',
      points: [
        'Where you went',
        'Who you went with',
        'What you did there',
        'And explain why it was memorable'
      ]
    },
    {
      id: 3,
      title: 'Describe a person who has influenced you',
      points: [
        'Who this person is',
        'How you know them',
        'What they have done',
        'And explain how they influenced you'
      ]
    }
  ]

  const part3Questions = [
    'Why do you think reading is important?',
    'How have reading habits changed in recent years?',
    'Do you think digital books will replace printed books?',
    'What can governments do to encourage reading?'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            <span className="gradient-text">IELTS Speaking</span>
          </h1>
          <p className="text-gray-600">Practice with AI Examiner - Get instant feedback</p>
        </div>

        {/* Parts Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {parts.map((part) => (
            <div
              key={part.part}
              onClick={() => setCurrentPart(part.part)}
              className={`card cursor-pointer transition-all ${
                currentPart === part.part
                  ? 'ring-4 ring-primary-500 scale-105'
                  : 'hover:scale-105'
              }`}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${part.color} rounded-xl flex items-center justify-center text-3xl mb-4 mx-auto`}>
                {part.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">{part.title}</h3>
              <div className="text-center mb-4">
                <span className="inline-flex items-center text-sm text-gray-600">
                  <Clock className="w-4 h-4 mr-1" />
                  {part.duration}
                </span>
              </div>
              <p className="text-sm text-gray-600 text-center">{part.description}</p>
            </div>
          ))}
        </div>

        {/* Practice Area */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Practice Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* AI Examiner */}
            <div className="card bg-gradient-to-br from-white to-purple-50 border-2 border-purple-200">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">AI Examiner</h2>
                  <p className="text-sm text-green-600 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    Ready to speak
                  </p>
                </div>
              </div>

              {currentPart === 1 && (
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-gray-800 font-semibold mb-2">AI Examiner says:</p>
                    <p className="text-gray-700">"Good morning/afternoon. My name is Sarah. Can you tell me your full name, please?"</p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-3">Typical Part 1 Questions:</h4>
                    <ul className="space-y-2">
                      {part1Questions.map((question, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-gray-700">
                          <span className="text-primary-500 mt-1">•</span>
                          <span>{question}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {currentPart === 2 && (
                <div className="space-y-4">
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <p className="text-gray-800 font-semibold mb-2">AI Examiner says:</p>
                    <p className="text-gray-700">"I'm going to give you a topic and I'd like you to talk about it for 1-2 minutes. You have 1 minute to think about what you're going to say."</p>
                  </div>

                  <div className="grid gap-4">
                    {part2Topics.map((topic) => (
                      <div
                        key={topic.id}
                        onClick={() => setSelectedTopic(topic.id)}
                        className={`p-4 rounded-lg cursor-pointer transition-all ${
                          selectedTopic === topic.id
                            ? 'bg-primary-100 border-2 border-primary-500'
                            : 'bg-gray-50 hover:bg-gray-100'
                        }`}
                      >
                        <h4 className="font-bold text-gray-900 mb-3">{topic.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">You should say:</p>
                        <ul className="space-y-1">
                          {topic.points.map((point, idx) => (
                            <li key={idx} className="flex items-start space-x-2 text-sm text-gray-700">
                              <span className="text-primary-500">•</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentPart === 3 && (
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-gray-800 font-semibold mb-2">AI Examiner says:</p>
                    <p className="text-gray-700">"We've been talking about books. I'd like to discuss with you a few more general questions related to this topic."</p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-3">Part 3 Discussion Questions:</h4>
                    <ul className="space-y-3">
                      {part3Questions.map((question, idx) => (
                        <li key={idx} className="p-3 bg-white rounded-lg border border-gray-200">
                          <p className="text-gray-800 font-semibold">{question}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Recording Area */}
              <div className="mt-6 p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border-2 border-gray-200">
                <div className="text-center mb-4">
                  <div className="relative inline-block">
                    <button
                      onClick={() => setIsRecording(!isRecording)}
                      className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isRecording
                          ? 'bg-gradient-to-br from-red-500 to-pink-500 animate-pulse shadow-2xl'
                          : 'bg-gradient-to-br from-primary-500 to-secondary-500 hover:shadow-2xl'
                      }`}
                    >
                      <Mic className="w-12 h-12 text-white" />
                    </button>
                    {isRecording && (
                      <div className="absolute inset-0 rounded-full border-4 border-red-400 animate-ping"></div>
                    )}
                  </div>
                </div>

                <p className="text-center text-gray-700 font-semibold mb-2">
                  {isRecording ? '🎙️ Recording... Speak now!' : 'Click to start recording your answer'}
                </p>

                {isRecording && (
                  <div className="flex items-center justify-center space-x-2 text-red-600">
                    <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
                    <span className="font-mono font-bold">00:45</span>
                  </div>
                )}
              </div>
            </div>

            {/* AI Feedback */}
            <div className="card bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Award className="w-6 h-6 mr-2 text-yellow-500" />
                AI Feedback
              </h3>

              <div className="grid md:grid-cols-4 gap-4 mb-6">
                {[
                  { name: 'Fluency', score: 7.0 },
                  { name: 'Vocabulary', score: 6.5 },
                  { name: 'Grammar', score: 7.5 },
                  { name: 'Pronunciation', score: 7.0 }
                ].map((criterion, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-lg text-center">
                    <div className="text-3xl font-bold gradient-text mb-1">{criterion.score}</div>
                    <div className="text-sm text-gray-600">{criterion.name}</div>
                  </div>
                ))}
              </div>

              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-bold text-gray-900 mb-2">Overall Band Score</h4>
                <div className="text-5xl font-bold gradient-text text-center mb-2">7.0</div>
                <p className="text-center text-gray-600">Good User</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Speaking Tips */}
            <div className="card bg-gradient-to-br from-orange-500 to-red-600 text-white">
              <h3 className="text-lg font-semibold mb-4">Speaking Tips</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start space-x-2">
                  <span className="mt-1">✓</span>
                  <span>Speak clearly and at a natural pace</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="mt-1">✓</span>
                  <span>Extend your answers with examples</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="mt-1">✓</span>
                  <span>Use a range of vocabulary</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="mt-1">✓</span>
                  <span>Don't memorize answers</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="mt-1">✓</span>
                  <span>Stay on topic</span>
                </li>
              </ul>
            </div>

            {/* Useful Phrases */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Useful Phrases</h3>
              <div className="space-y-3 text-sm">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <h4 className="font-bold text-blue-700 mb-1">Giving Opinions</h4>
                  <p className="text-gray-600">In my opinion... / I believe that... / From my perspective...</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <h4 className="font-bold text-green-700 mb-1">Adding Information</h4>
                  <p className="text-gray-600">Furthermore... / Moreover... / In addition to that...</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <h4 className="font-bold text-purple-700 mb-1">Giving Examples</h4>
                  <p className="text-gray-600">For instance... / Such as... / To illustrate this...</p>
                </div>
              </div>
            </div>

            {/* Band Descriptors */}
            <div className="card bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Band Descriptors</h3>
              <div className="space-y-2 text-sm">
                <div className="p-2 bg-green-100 rounded">
                  <strong className="text-green-700">Band 9:</strong>
                  <p className="text-gray-600 text-xs">Fully operational command</p>
                </div>
                <div className="p-2 bg-green-100 rounded">
                  <strong className="text-green-700">Band 8:</strong>
                  <p className="text-gray-600 text-xs">Very good command</p>
                </div>
                <div className="p-2 bg-blue-100 rounded">
                  <strong className="text-blue-700">Band 7:</strong>
                  <p className="text-gray-600 text-xs">Good operational command</p>
                </div>
                <div className="p-2 bg-yellow-100 rounded">
                  <strong className="text-yellow-700">Band 6:</strong>
                  <p className="text-gray-600 text-xs">Competent user</p>
                </div>
              </div>
            </div>

            {/* Common Topics */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Common Topics</h3>
              <div className="flex flex-wrap gap-2">
                {['Family', 'Work', 'Hobbies', 'Travel', 'Technology', 'Education', 'Health', 'Environment'].map((topic) => (
                  <span key={topic} className="px-3 py-1 bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 rounded-full text-xs font-semibold">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Speaking
