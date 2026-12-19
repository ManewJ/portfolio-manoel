import { Link } from 'react-router-dom'

// Página 404: aparece quando o endereço não existe no site.
export function NaoEncontrada() {
  return (
    <section className="max-w-2xl mx-auto px-6 py-24 text-center flex flex-col items-center gap-4">
      <span className="text-xs font-medium text-(--accent) uppercase tracking-wider">Erro 404</span>
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-(--text-h)">
        Página não encontrada.
      </h2>
      <p className="text-base text-(--text) leading-relaxed">
        O endereço que você abriu não existe ou mudou de lugar.
      </p>
      <Link
        to="/"
        className="mt-4 inline-flex items-center px-5 py-3 rounded-lg bg-(--accent) text-sm font-medium text-(--bg) transition-opacity duration-200 hover:opacity-90"
      >
        Voltar para o início
      </Link>
    </section>
  )
}
