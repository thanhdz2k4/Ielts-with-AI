import { TrendingUp, Award, Clock, Target, Headphones, BookOpen, PenTool, Mic, Calendar, Trophy } from 'lucide-react'

const Dashboard = () => {
  const stats = [
    {
      icon: Award,
      label: 'Overall Band',
      value: '7.0',
      change: '+0.5',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Headphones,
      label: 'Listening',
      value: '7.5',
      change: '+0.5',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: BookOpen,
      label: 'Reading',
      value: '7.0',
      change: '+1.0',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: PenTool,
      label: 'Writing',
      value: '6.5',
      change: '+0.5',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Mic,
      label: 'Speaking',
      value: '7.0',
      change: 'Stable',
      color: 'from-pink-500 to-rose-500'
    }
  ]

  const recentActivities = [
    { type: 'listening', title: 'IELTS Listening Practice Test 3', time: '2 hours ago', band: 7.5 },
    { type: 'writing', title: 'Writing Task 2: Technology Essay', time: '5 hours ago', band: 6.5 },
    { type: 'reading', title: 'Academic Reading Test 1', time: '1 day ago', band: 7.0 },
    { type: 'speaking', title: 'Speaking Part 2: Describe a Book', time: '1 day ago', band: 7.0 }
  ]

  const weeklyProgress = [
    { day: 'Mon', minutes: 45 },
    { day: 'Tue', minutes: 60 },
    { day: 'Wed', minutes: 30 },
    { day: 'Thu', minutes: 75 },
    { day: 'Fri', minutes: 50 },
    { day: 'Sat', minutes: 90 },
    { day: 'Sun', minutes: 40 }
  ]

  const achievements = [
    { icon: '🎯', title: 'First Test', description: 'Completed your first practice test', unlocked: true },
    { icon: '🔥', title: '7 Day Streak', description: 'Practiced 7 days in a row', unlocked: true },
    { icon: '⭐', title: 'Band 7.0', description: 'Achieved Band 7.0 overall', unlocked: true },
    { icon: '🏆', title: 'All Skills 7+', description: 'Band 7+ in all 4 skills', unlocked: false },
    { icon: '💎', title: 'Perfect Score', description: 'Got Band 9.0 in any skill', unlocked: false },
    { icon: '🎓', title: 'IELTS Ready', description: 'Ready for the real exam', unlocked: false }
  ]

  const learningGoals = [
    { title: 'Overall Band 7.5', progress: 75, target: 'Dec 2025' },
    { title: 'Listening Band 8.0', progress: 85, target: 'Nov 2025' },
    { title: 'Writing Band 7.0', progress: 60, target: 'Jan 2026' }
  ]

  const maxMinutes = Math.max(...weeklyProgress.map(d => d.minutes))

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Welcome back, <span className="gradient-text">Học viên!</span>
          </h1>
          <p className="text-gray-600">Hôm nay là ngày tuyệt vời để học tiếng Anh! 🚀</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="card hover:scale-105 transition-transform">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-green-600 text-sm font-semibold flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    {stat.change}
                  </span>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Weekly Progress */}
          <div className="lg:col-span-2 card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-primary-500" />
                Tiến độ tuần này
              </h2>
              <span className="text-sm text-gray-600">390 phút</span>
            </div>
            
            <div className="flex items-end justify-between h-64 space-x-4">
              {weeklyProgress.map((day, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="relative flex-1 w-full flex items-end">
                    <div
                      className={`w-full rounded-t-lg transition-all duration-500 ${
                        day.day === 'Sun' 
                          ? 'bg-gradient-to-t from-primary-500 to-primary-400'
                          : 'bg-gradient-to-t from-gray-300 to-gray-200'
                      }`}
                      style={{ height: `${(day.minutes / maxMinutes) * 100}%` }}
                    >
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-sm font-semibold text-gray-700">
                        {day.minutes}m
                      </div>
                    </div>
                  </div>
                  <div className={`mt-3 text-sm font-medium ${
                    day.day === 'Sun' ? 'text-primary-600' : 'text-gray-600'
                  }`}>
                    {day.day}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Learning Goals */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <Target className="w-5 h-5 mr-2 text-primary-500" />
              Mục tiêu học tập
            </h2>
            <div className="space-y-4">
              {learningGoals.map((goal, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-sm">{goal.title}</h4>
                      <p className="text-xs text-gray-500">Mục tiêu: {goal.target}</p>
                    </div>
                    <span className="text-sm font-bold text-primary-600">{goal.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${goal.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Activities */}
          <div className="lg:col-span-2 card">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <BookOpen className="w-5 h-5 mr-2 text-primary-500" />
              Hoạt động gần đây
            </h2>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-lg flex items-center justify-center">
                      {activity.type === 'listening' && '🎧'}
                      {activity.type === 'speaking' && '🎤'}
                      {activity.type === 'writing' && '✍️'}
                      {activity.type === 'reading' && '�'}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">{activity.title}</h4>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-primary-600">Band {activity.band}</span>
                    <Trophy className="w-4 h-4 text-yellow-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <Trophy className="w-5 h-5 mr-2 text-primary-500" />
              Thành tích
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg text-center transition-all ${
                    achievement.unlocked
                      ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-300 hover:scale-105'
                      : 'bg-gray-100 opacity-50'
                  }`}
                >
                  <div className="text-3xl mb-2">{achievement.icon}</div>
                  <h4 className="text-xs font-bold text-gray-900 mb-1">{achievement.title}</h4>
                  <p className="text-xs text-gray-600 line-clamp-2">{achievement.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
