import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'

import Home from './pages/Home'
import Authors from './pages/Authors'
import Mjengo from './pages/Mjengo'
import Buy from './pages/Buy'
import Testimonials from './pages/Testimonials'

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/authors" element={<Authors />} />
        <Route path="/mjengo" element={<Mjengo />} />
        <Route path="/buy" element={<Buy />} />
        <Route path="/testimonials" element={<Testimonials />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App