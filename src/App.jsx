import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import MiningServices from './pages/MiningServices'
import LogisticsServices from './pages/LogisticsServices'
import ICTConsulting from './pages/ICTConsulting'
import Contact from './pages/Contact'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mining-services" element={<MiningServices />} />
          <Route path="/logistics-services" element={<LogisticsServices />} />
          <Route path="/ict-consulting" element={<ICTConsulting />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
