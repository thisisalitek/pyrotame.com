import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { TranslationProvider } from '@/contexts/TranslationContext'
import Home from '@/pages/Home'
import Products from '@/pages/Products'
import Technology from '@/pages/Technology'
import Applications from '@/pages/Applications'
import About from '@/pages/About'
import Contact from '@/pages/Contact'

function App() {
  return (
    <TranslationProvider>
      <ThemeProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/products" element={<Products />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </ThemeProvider>
    </TranslationProvider>
  )
}

export default App
