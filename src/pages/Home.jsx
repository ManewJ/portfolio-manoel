import Hero from '../components/sections/Hero'
import Sobre from '../components/sections/Sobre'
import Tecnologias from '../components/sections/Tecnologias'
import Processo from '../components/sections/Processo'
import Projetos from '../components/sections/Projetos'
import Contato from '../components/sections/Contato'

// Página inicial: as seções do portfólio, na ordem em que aparecem.
export function Home() {
  return (
    <>
      <Hero />
      <Sobre />
      <Tecnologias />
      <Processo />
      <Projetos />
      <Contato />
    </>
  )
}
