import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import ContactUs from './pages/ContactUs'
import Faq from './pages/Faq'
import { scrollSmoothTo } from './utils/scrollTo'
import Terms from './pages/Terms'
import PrivacyPolicy from './pages/PrivacyPolicy'
import AcademicCounseling from './pages/AcademicCounseling'
import TherapyCounseling from './pages/TherapyCounseling'
import ScrollToTop from './components/scrollToTop'

function App() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      const timer = setTimeout(() => scrollSmoothTo(id), 100)
      return () => clearTimeout(timer)
    }
  }, [location])

  return (
    <div key={location.pathname} className="page-fade">
      <ScrollToTop />
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services/academic-counseling" element={<AcademicCounseling />} />
        <Route path="/services/therapy-counseling" element={<TherapyCounseling />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
