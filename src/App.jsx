import { Route, Routes } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { RolagemAutomatica } from './components/layout/RolagemAutomatica'
import { Home } from './pages/Home'
import { ProjetoDetalhe } from './pages/ProjetoDetalhe'
import { NaoEncontrada } from './pages/NaoEncontrada'

// Navbar e rodapé aparecem em todas as páginas; o <main> troca conforme a rota.
function App() {
  return (
    <>
      <RolagemAutomatica />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos/:slug" element={<ProjetoDetalhe />} />
          {/* Qualquer endereço que não existe cai na página 404 */}
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
