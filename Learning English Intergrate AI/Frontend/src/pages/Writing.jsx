import { useState } from 'react'
import { PenTool, Send, Sparkles, Award, BookOpen, TrendingUp } from 'lucide-react'

const Writing = () => {
  const [task1Response, setTask1Response] = useState('')
  const [task2Response, setTask2Response] = useState('')
  const [showFeedback, setShowFeedback] = useState(false)

  const task1Question = {
    type: 'Task 1',
    title: 'Academic Writing Task 1',
    description: 'The chart below shows the percentage of households in owned and rented accommodation in England and Wales between 1918 and 2011.',
    wordCount: '150 words minimum',
    time: '20 minutes'
  }

  const task2Question = {
    type: 'Task 2',
    title: 'Academic Writing Task 2',
    question: 'Some people believe that technology has made our lives more complicated. Others think it has made life easier. Discuss both views and give your own opinion.',
    wordCount: '250 words minimum',
    time: '40 minutes'
  }

  const feedback = {
    task1: {
      score: 7.0,
      criteria: [
        { name: 'Task Achievement', score: 7, feedback: 'You have addressed all parts of the task adequately.' },
        { name: 'Coherence & Cohesion', score: 7, feedback: 'Good use of cohesive devices, logical paragraph structure.' },
        { name: 'Lexical Resource', score: 6.5, feedback: 'Good range of vocabulary, minor errors in word choice.' },
        { name: 'Grammar', score: 7.5, feedback: 'Wide range of structures with good control.' }
      ],
      suggestions: [
        'Use more varied sentence structures',
        'Include more specific data from the chart',
        'Check spelling of technical terms'
      ]
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            <span className="gradient-text">IELTS Writing</span>
          </h1>
          <p className="text-gray-600">Get AI feedback on your writing - Improve your band score</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Writing Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Task 1 */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{task1Question.title}</h2>
                  <p className="text-sm text-gray-600 mt-1">{task1Question.time} • {task1Question.wordCount}</p>
                </div>
                <div className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-semibold">
                  Task 1
                </div>
              </div>

              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200 mb-6">
                <p className="text-gray-800">{task1Question.description}</p>
                <div className="mt-4 h-64 bg-white rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                  <p className="text-gray-400">[Chart Image Would Appear Here]</p>
                </div>
              </div>

              <textarea
                value={task1Response}
                onChange={(e) => setTask1Response(e.target.value)}
                placeholder="Write your response here..."
                className="input-field min-h-[300px] font-mono"
                rows="12"
              />

              <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-gray-600">
                  Word count: <strong className="text-gray-900">{task1Response.split(' ').filter(w => w).length}</strong>
                </span>
                <button className="btn-primary">
                  <Sparkles className="w-4 h-4 mr-2 inline" />
                  Get AI Feedback
                </button>
              </div>
            </div>

            {/* Task 2 */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{task2Question.title}</h2>
                  <p className="text-sm text-gray-600 mt-1">{task2Question.time} • {task2Question.wordCount}</p>
                </div>
                <div className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-semibold">
                  Task 2
                </div>
              </div>

              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200 mb-6">
                <p className="text-gray-800 font-semibold">{task2Question.question}</p>
              </div>

              <textarea
                value={task2Response}
                onChange={(e) => setTask2Response(e.target.value)}
                placeholder="Write your essay here..."
                className="input-field min-h-[400px] font-mono"
                rows="16"
              />

              <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-gray-600">
                  Word count: <strong className="text-gray-900">{task2Response.split(' ').filter(w => w).length}</strong>
                </span>
                <button className="btn-primary">
                  <Sparkles className="w-4 h-4 mr-2 inline" />
                  Get AI Feedback
                </button>
              </div>
            </div>

            {/* AI Feedback Example */}
            {showFeedback && (
              <div className="card bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Award className="w-6 h-6 mr-2 text-yellow-500" />
                  AI Feedback - Task 1
                </h3>

                <div className="mb-6">
                  <div className="text-center mb-4">
                    <div className="text-5xl font-bold gradient-text mb-2">{feedback.task1.score}</div>
                    <p className="text-gray-600">Estimated Band Score</p>
                  </div>

                  <div className="space-y-3">
                    {feedback.task1.criteria.map((criterion, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="font-bold text-gray-900">{criterion.name}</h4>
                          <span className="text-lg font-bold text-primary-600">{criterion.score}</span>
                        </div>
                        <p className="text-sm text-gray-600">{criterion.feedback}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                  <h4 className="font-bold text-gray-900 mb-2">💡 Suggestions for Improvement:</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    {feedback.task1.suggestions.map((suggestion, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <span className="text-yellow-500 mt-1">•</span>
                        <span>{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Writing Tips */}
            <div className="card bg-gradient-to-br from-green-500 to-emerald-600 text-white">
              <h3 className="text-lg font-semibold mb-4">Writing Tips</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start space-x-2">
                  <span className="mt-1">✓</span>
                  <span>Plan before you write (5 minutes)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="mt-1">✓</span>
                  <span>Use paragraphs effectively</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="mt-1">✓</span>
                  <span>Include examples and evidence</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="mt-1">✓</span>
                  <span>Check grammar and spelling</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="mt-1">✓</span>
                  <span>Leave time to review (5 minutes)</span>
                </li>
              </ul>
            </div>

            {/* Task 1 Structure */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Task 1 Structure</h3>
              <div className="space-y-3 text-sm">
                <div className="p-3 bg-green-50 rounded-lg">
                  <h4 className="font-bold text-green-700 mb-1">Introduction</h4>
                  <p className="text-gray-600">Paraphrase the question</p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <h4 className="font-bold text-blue-700 mb-1">Overview</h4>
                  <p className="text-gray-600">Main trends/features</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <h4 className="font-bold text-purple-700 mb-1">Details</h4>
                  <p className="text-gray-600">Specific information & data</p>
                </div>
              </div>
            </div>

            {/* Task 2 Structure */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Task 2 Structure</h3>
              <div className="space-y-3 text-sm">
                <div className="p-3 bg-green-50 rounded-lg">
                  <h4 className="font-bold text-green-700 mb-1">Introduction</h4>
                  <p className="text-gray-600">Paraphrase + thesis statement</p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <h4 className="font-bold text-blue-700 mb-1">Body Paragraph 1</h4>
                  <p className="text-gray-600">First viewpoint + examples</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <h4 className="font-bold text-purple-700 mb-1">Body Paragraph 2</h4>
                  <p className="text-gray-600">Second viewpoint + examples</p>
                </div>
                <div className="p-3 bg-orange-50 rounded-lg">
                  <h4 className="font-bold text-orange-700 mb-1">Conclusion</h4>
                  <p className="text-gray-600">Summary + your opinion</p>
                </div>
              </div>
            </div>

            {/* Common Mistakes */}
            <div className="card bg-gradient-to-br from-red-50 to-pink-50 border-2 border-red-200">
              <h3 className="text-lg font-bold text-gray-900 mb-3">⚠️ Common Mistakes</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Not answering all parts of the question</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Going under the word count</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Copying from the question</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-500 mt-1">✗</span>
                  <span>Poor paragraph organization</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Writing
