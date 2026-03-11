import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { BookOpen, Target, Wrench, Briefcase, Library, Menu, X, Link2 } from 'lucide-react'
import './App.css'

// 页面组件
import LearningPath from './pages/LearningPath'
import Skills from './pages/Skills'
import Tools from './pages/Tools'
import Cases from './pages/Cases'
import Resources from './pages/Resources'
import LangChainGuide from './pages/LangChainGuide'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { path: '/', icon: Target, label: '学习路径' },
    { path: '/skills', icon: BookOpen, label: '技能清单' },
    { path: '/tools', icon: Wrench, label: '工具推荐' },
    { path: '/cases', icon: Briefcase, label: '案例分析' },
    { path: '/langchain', icon: Link2, label: 'LangChain' },
    { path: '/resources', icon: Library, label: '资源导航' }
  ]

  return (
    <Router>
      <div className="app">
        <header className="header">
          <div className="container">
            <h1 className="logo">🤖 AI PM 学习平台</h1>
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <nav className={`nav ${menuOpen ? 'open' : ''}`}>
              {navItems.map(item => (
                <Link 
                  key={item.path} 
                  to={item.path} 
                  className="nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="main">
          <Routes>
            <Route path="/" element={<LearningPath />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/cases" element={<Cases />} />
            <Route path="/langchain" element={<LangChainGuide />} />
            <Route path="/resources" element={<Resources />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2026 AI PM 学习平台 | 助力 AI 产品经理成长</p>
        </footer>
      </div>
    </Router>
  )
}

export default App
