import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Cuida da rolagem quando a rota muda (o React Router não faz isso sozinho):
// - endereço com âncora (ex.: /#projetos): rola até a seção com esse id;
// - endereço sem âncora (ex.: /projetos/vita-inspirata): volta para o topo.
// Não desenha nada na tela, por isso retorna null.
export function RolagemAutomatica() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
      return
    }
    // 'instant': ao trocar de página, ir direto ao topo, sem a rolagem suave
    window.scrollTo({ top: 0, behavior: 'instant' })
    // key muda a cada navegação, mesmo para o mesmo endereço: assim, clicar
    // de novo em "Sobre" depois de ter rolado a página leva de volta à seção
  }, [pathname, hash, key])

  return null
}
