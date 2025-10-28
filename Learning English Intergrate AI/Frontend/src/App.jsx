import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Layout/Navbar'
import Footer from './components/Layout/Footer'
import Home from './pages/Home'
import Listening from './pages/Listening'
import Reading from './pages/Reading'
import Writing from './pages/Writing'
import Speaking from './pages/Speaking'
import Dashboard from './pages/Dashboard'
import Topics from './pages/Topics'
import Vocabulary from './pages/Vocabulary'
import AICoach from './pages/AICoach'
import Month1Practice from './pages/Month1Practice'

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ai-coach" element={<AICoach />} />
            <Route path="/month1-practice" element={<Month1Practice />} />
            <Route path="/listening" element={<Listening />} />
            <Route path="/reading" element={<Reading />} />
            <Route path="/writing" element={<Writing />} />
            <Route path="/speaking" element={<Speaking />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/topics" element={<Topics />} />
            <Route path="/vocabulary" element={<Vocabulary />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
