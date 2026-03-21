import { Routes, Route } from 'react-router-dom'
import Cabecalho from './componentes/Cabecalho'
import Footer from './componentes/Footer'
import PaginaInicio from './pages/PaginaInicio'
import PaginaHabitos from './pages/PaginaHabitos'
import PaginaDetalhes from './pages/PaginaDetalhes'
import PaginaNaoEncontrada from './pages/PaginaNaoEncontrada'
import './App.css'
function App() {
  return (
    <div>
      <Cabecalho />

      <Routes>
        <Route path="/"            element={<PaginaInicio />} />
        <Route path="/habitos"     element={<PaginaHabitos />} />
        <Route path="/habito/:id"  element={<PaginaDetalhes />} />
        <Route path="*"            element={<PaginaNaoEncontrada />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App