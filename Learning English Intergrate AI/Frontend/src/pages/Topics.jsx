import { useState, useEffect } from 'react'
import { BookOpen, Headphones, PenTool, Mic, ChevronRight, Clock, FileText, Play, CheckCircle, Award, TrendingUp } from 'lucide-react'

const Topics = () => {
  const [selectedSkill, setSelectedSkill] = useState('all')
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [completedLessons, setCompletedLessons] = useState({})

  // Load completed lessons from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('completedLessons')
    if (saved) {
      setCompletedLessons(JSON.parse(saved))
    }
  }, [])

  // Save to localStorage whenever completedLessons changes
  useEffect(() => {
    localStorage.setItem('completedLessons', JSON.stringify(completedLessons))
  }, [completedLessons])

  const toggleLessonComplete = (topicId, lessonId) => {
    const key = `${topicId}-${lessonId}`
    setCompletedLessons(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const isLessonCompleted = (topicId, lessonId) => {
    return completedLessons[`${topicId}-${lessonId}`] || false
  }

  const getTopicProgress = (topicId, lessons) => {
    const completed = lessons.filter(lesson => 
      isLessonCompleted(topicId, lesson.id)
    ).length
    return {
      completed,
      total: lessons.length,
      percentage: Math.round((completed / lessons.length) * 100)
    }
  }

  const skills = [
    { id: 'all', label: 'All Skill', icon: BookOpen, color: 'from-gray-500 to-gray-600' },
    { id: 'reading', label: 'Reading', icon: BookOpen, color: 'from-purple-500 to-pink-500' },
    { id: 'writing', label: 'Writing', icon: PenTool, color: 'from-green-500 to-emerald-500' },
    { id: 'listening', label: 'Listening', icon: Headphones, color: 'from-blue-500 to-cyan-500' },
    { id: 'speaking', label: 'Speaking', icon: Mic, color: 'from-orange-500 to-red-500' },
  ]

  const topics = [
    {
      id: 1,
      title: 'Daily routine - Reading',
      subtitle: 'Kỹ thuật Skimming & Scanning',
      icon: '📖',
      skill: 'reading',
      lessons: [
        { id: 1, title: 'Kĩ năng Skimming trong bài đọc', duration: '2 phút', type: 'doc' },
        { id: 2, title: 'Kĩ năng Scanning trong bài đọc', duration: '1 phút', type: 'doc' },
        { id: 3, title: 'Từ vựng chủ đề Daily routine trong bài đọc', duration: '7 câu', type: 'vocab' },
        { id: 4, title: 'Kỹ thuật Skimming & Scanning', duration: '10 câu', type: 'practice' },
        { id: 5, title: 'Vận dụng kỹ năng Scanning cơ bản', duration: '10 câu', type: 'practice' },
        { id: 6, title: 'Bổ trợ kỹ năng Scanning', duration: '10 câu', type: 'practice' },
        { id: 7, title: 'Vận dụng kỹ năng Skimming cơ bản', duration: '10 câu', type: 'practice' },
        { id: 8, title: 'Bổ trợ kỹ năng Skimming', duration: '10 câu', type: 'practice' },
        { id: 9, title: 'Vận dụng Scanning & Skimming trong bài đọc', duration: '10 câu', type: 'practice' },
      ]
    },
    {
      id: 2,
      title: 'Technology & Innovation',
      subtitle: 'Academic Reading Practice',
      icon: '💻',
      skill: 'reading',
      lessons: [
        { id: 1, title: 'Introduction to Technology Vocabulary', duration: '5 phút', type: 'doc' },
        { id: 2, title: 'Reading: The Internet of Things', duration: '15 phút', type: 'practice' },
        { id: 3, title: 'Advanced Tech Vocabulary', duration: '12 câu', type: 'vocab' },
      ]
    },
    {
      id: 3,
      title: 'Academic Writing Task 1',
      subtitle: 'Graphs & Charts',
      icon: '📊',
      skill: 'writing',
      lessons: [
        { id: 1, title: 'Analyzing Line Graphs', duration: '8 phút', type: 'doc' },
        { id: 2, title: 'Bar Chart Vocabulary', duration: '10 câu', type: 'vocab' },
        { id: 3, title: 'Practice: Describe a Pie Chart', duration: '20 phút', type: 'practice' },
      ]
    },
    {
      id: 4,
      title: 'IELTS Speaking Part 1',
      subtitle: 'Introduction & Interview',
      icon: '🗣️',
      skill: 'speaking',
      lessons: [
        { id: 1, title: 'Common Part 1 Questions', duration: '5 phút', type: 'doc' },
        { id: 2, title: 'Practice: Hometown', duration: '3 phút', type: 'practice' },
        { id: 3, title: 'Practice: Hobbies & Interests', duration: '3 phút', type: 'practice' },
      ]
    },
    {
      id: 5,
      title: 'Academic Listening',
      subtitle: 'Note-taking Skills',
      icon: '🎧',
      skill: 'listening',
      lessons: [
        { id: 1, title: 'Effective Note-taking Strategies', duration: '6 phút', type: 'doc' },
        { id: 2, title: 'Practice: University Lecture', duration: '8 phút', type: 'practice' },
        { id: 3, title: 'Academic Vocabulary', duration: '15 câu', type: 'vocab' },
      ]
    },
    {
      id: 6,
      title: 'Environment & Climate',
      subtitle: 'Essay Writing',
      icon: '🌍',
      skill: 'writing',
      lessons: [
        { id: 1, title: 'Environmental Issues Vocabulary', duration: '10 câu', type: 'vocab' },
        { id: 2, title: 'Writing Task 2: Sample Essay', duration: '10 phút', type: 'doc' },
        { id: 3, title: 'Practice: Environmental Essay', duration: '40 phút', type: 'practice' },
      ]
    },
    {
      id: 7,
      title: 'Travel & Tourism',
      subtitle: 'Speaking & Vocabulary',
      icon: '✈️',
      skill: 'speaking',
      lessons: [
        { id: 1, title: 'Travel Vocabulary', duration: '12 câu', type: 'vocab' },
        { id: 2, title: 'Speaking Part 2: Describe a Journey', duration: '5 phút', type: 'practice' },
        { id: 3, title: 'Speaking Part 3: Tourism Discussion', duration: '5 phút', type: 'practice' },
      ]
    },
    {
      id: 8,
      title: 'Education System',
      subtitle: 'Reading Comprehension',
      icon: '🎓',
      skill: 'reading',
      lessons: [
        { id: 1, title: 'Education Vocabulary', duration: '8 câu', type: 'vocab' },
        { id: 2, title: 'Reading: Modern Education', duration: '20 phút', type: 'practice' },
        { id: 3, title: 'True/False/Not Given Practice', duration: '10 câu', type: 'practice' },
      ]
    },
  ]

  const filteredTopics = selectedSkill === 'all' 
    ? topics 
    : topics.filter(topic => topic.skill === selectedSkill)

  const getLessonIcon = (type) => {
    switch(type) {
      case 'doc': return <FileText className="w-4 h-4" />
      case 'vocab': return <BookOpen className="w-4 h-4" />
      case 'practice': return <Play className="w-4 h-4" />
      default: return <FileText className="w-4 h-4" />
    }
  }

  const getTotalProgress = () => {
    const allLessons = topics.reduce((acc, topic) => acc + topic.lessons.length, 0)
    const completed = Object.values(completedLessons).filter(Boolean).length
    return {
      completed,
      total: allLessons,
      percentage: allLessons > 0 ? Math.round((completed / allLessons) * 100) : 0
    }
  }

  const totalProgress = getTotalProgress()

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            <span className="gradient-text">Học theo chủ đề</span>
          </h1>
          <p className="text-gray-600">Lộ trình học có cấu trúc theo từng chủ đề IELTS</p>
        </div>

        {/* Overall Progress Card */}
        <div className="card bg-gradient-to-br from-primary-500 to-secondary-600 text-white mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold mb-1">Tiến độ học tập</h2>
              <p className="text-white/80">Tổng quan về quá trình học của bạn</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">{totalProgress.percentage}%</div>
              <div className="text-sm text-white/80">{totalProgress.completed}/{totalProgress.total} bài học</div>
            </div>
          </div>
          <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden">
            <div 
              className="bg-white h-full rounded-full transition-all duration-500 flex items-center justify-end px-2"
              style={{ width: `${totalProgress.percentage}%` }}
            >
              {totalProgress.percentage > 10 && (
                <Award className="w-4 h-4 text-primary-600" />
              )}
            </div>
          </div>
          {totalProgress.percentage === 100 && (
            <div className="mt-4 p-3 bg-white/10 rounded-lg text-center">
              🎉 Chúc mừng! Bạn đã hoàn thành tất cả bài học!
            </div>
          )}
        </div>

        {/* Skills Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {skills.map((skill) => {
            const Icon = skill.icon
            return (
              <button
                key={skill.id}
                onClick={() => setSelectedSkill(skill.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all ${
                  selectedSkill === skill.id
                    ? `bg-gradient-to-r ${skill.color} text-white shadow-lg scale-105`
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-semibold">{skill.label}</span>
              </button>
            )
          })}
        </div>

        {/* Topics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTopics.map((topic) => {
            const progress = getTopicProgress(topic.id, topic.lessons)
            
            return (
            <div
              key={topic.id}
              className="card hover:scale-105 transition-all duration-300 cursor-pointer"
              onClick={(e) => {
                // Don't toggle if clicking on checkbox
                if (!e.target.closest('.lesson-checkbox')) {
                  setSelectedTopic(selectedTopic === topic.id ? null : topic.id)
                }
              }}
            >
              {/* Topic Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-4xl">{topic.icon}</div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{topic.title}</h3>
                    <p className="text-sm text-gray-600">{topic.subtitle}</p>
                  </div>
                </div>
                <ChevronRight 
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    selectedTopic === topic.id ? 'rotate-90' : ''
                  }`}
                />
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">
                    Tiến độ: {progress.completed}/{progress.total}
                  </span>
                  <span className={`text-sm font-bold ${
                    progress.percentage === 100 ? 'text-green-600' : 'text-primary-600'
                  }`}>
                    {progress.percentage}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      progress.percentage === 100 
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                        : 'bg-gradient-to-r from-primary-500 to-secondary-500'
                    }`}
                    style={{ width: `${progress.percentage}%` }}
                  />
                </div>
                {progress.percentage === 100 && (
                  <div className="mt-2 flex items-center space-x-1 text-green-600 text-sm font-semibold">
                    <CheckCircle className="w-4 h-4" />
                    <span>Hoàn thành!</span>
                  </div>
                )}
              </div>

              {/* Lessons Section */}
              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-gray-700">📚 Nội dung</span>
                  <span className="text-xs text-gray-500">{topic.lessons.length} bài học</span>
                </div>

                {selectedTopic === topic.id ? (
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {topic.lessons.map((lesson, index) => {
                      const isCompleted = isLessonCompleted(topic.id, lesson.id)
                      
                      return (
                      <div
                        key={lesson.id}
                        className={`flex items-start space-x-3 p-3 rounded-lg transition-all ${
                          isCompleted 
                            ? 'bg-green-50 border-2 border-green-200' 
                            : 'bg-gray-50 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex-shrink-0 w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs font-bold text-gray-600 border border-gray-300">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <div className={`
                              ${lesson.type === 'doc' ? 'text-blue-500' : ''}
                              ${lesson.type === 'vocab' ? 'text-purple-500' : ''}
                              ${lesson.type === 'practice' ? 'text-green-500' : ''}
                            `}>
                              {getLessonIcon(lesson.type)}
                            </div>
                            <p className={`text-sm font-medium truncate ${
                              isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'
                            }`}>
                              {lesson.title}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="w-3 h-3 text-gray-400" />
                            <span className="text-xs text-gray-500">{lesson.duration}</span>
                          </div>
                        </div>
                        <button
                          className="lesson-checkbox flex-shrink-0"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleLessonComplete(topic.id, lesson.id)
                          }}
                        >
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                            isCompleted 
                              ? 'bg-green-500 text-white scale-110' 
                              : 'bg-white border-2 border-gray-300 hover:border-green-400'
                          }`}>
                            {isCompleted && <CheckCircle className="w-5 h-5" />}
                          </div>
                        </button>
                      </div>
                    )})}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {topic.lessons.slice(0, 3).map((lesson, index) => {
                      const isCompleted = isLessonCompleted(topic.id, lesson.id)
                      
                      return (
                      <div
                        key={lesson.id}
                        className={`flex items-center space-x-3 p-2 rounded-lg ${
                          isCompleted ? 'bg-green-50' : 'bg-gray-50'
                        }`}
                      >
                        <div className="flex-shrink-0 w-6 h-6 bg-white rounded-full flex items-center justify-center text-xs font-bold text-gray-600 border border-gray-300">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm truncate ${
                            isCompleted ? 'text-gray-500 line-through' : 'text-gray-700'
                          }`}>
                            {lesson.title}
                          </p>
                        </div>
                        <div className={`
                          ${lesson.type === 'doc' ? 'text-blue-500' : ''}
                          ${lesson.type === 'vocab' ? 'text-purple-500' : ''}
                          ${lesson.type === 'practice' ? 'text-green-500' : ''}
                        `}>
                          {getLessonIcon(lesson.type)}
                        </div>
                        {isCompleted && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                      </div>
                    )})}
                    {topic.lessons.length > 3 && (
                      <p className="text-xs text-gray-500 text-center pt-2">
                        +{topic.lessons.length - 3} bài học nữa
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Start Button */}
              <button className="w-full mt-4 btn-primary text-sm">
                {progress.percentage === 100 ? 'Ôn tập lại' : 'Bắt đầu học'}
              </button>
            </div>
          )})}
        </div>

        {/* Empty State */}
        {filteredTopics.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Chưa có chủ đề nào
            </h3>
            <p className="text-gray-600">
              Chủ đề cho kỹ năng này đang được cập nhật
            </p>
          </div>
        )}

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="card text-center bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Tiến độ tổng thể</h3>
            <div className="text-3xl font-bold gradient-text mb-2">{totalProgress.percentage}%</div>
            <p className="text-sm text-gray-600">
              {totalProgress.completed} / {totalProgress.total} bài học
            </p>
          </div>

          <div className="card text-center bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Chủ đề hoàn thành</h3>
            <div className="text-3xl font-bold gradient-text mb-2">
              {topics.filter(t => getTopicProgress(t.id, t.lessons).percentage === 100).length}
            </div>
            <p className="text-sm text-gray-600">
              / {topics.length} chủ đề
            </p>
          </div>

          <div className="card text-center bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Thành tích</h3>
            <div className="text-3xl font-bold gradient-text mb-2">
              {totalProgress.percentage >= 75 ? '🏆' : totalProgress.percentage >= 50 ? '🥈' : totalProgress.percentage >= 25 ? '🥉' : '⭐'}
            </div>
            <p className="text-sm text-gray-600">
              {totalProgress.percentage >= 75 ? 'Xuất sắc!' : 
               totalProgress.percentage >= 50 ? 'Tốt lắm!' : 
               totalProgress.percentage >= 25 ? 'Đang tiến bộ!' : 'Bắt đầu nào!'}
            </p>
          </div>
        </div>

        {/* Reset Progress Button (for testing/demo) */}
        {totalProgress.completed > 0 && (
          <div className="text-center mt-8">
            <button
              onClick={() => {
                if (window.confirm('Bạn có chắc muốn reset toàn bộ tiến độ học?')) {
                  setCompletedLessons({})
                }
              }}
              className="text-sm text-gray-500 hover:text-red-600 transition-colors"
            >
              Reset tiến độ học
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Topics
