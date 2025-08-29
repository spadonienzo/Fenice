import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Informacion from './pages/Informacion'
import Laboratorio from './pages/Laboratorio'

function App() {
  return (
    <div className="min-h-screen bg-fenice-bg">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/diagnostico" element={<Home />} />
        <Route path="/profesionales" element={<Home />} />
        <Route path="/informacion" element={<Informacion />} />
        <Route path="/laboratorio" element={<Laboratorio />} />
      </Routes>
    </div>
  )
}

export default App
