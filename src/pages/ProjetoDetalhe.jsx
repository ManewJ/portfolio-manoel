import { Link, useParams } from 'react-router-dom'
import { buscarProjeto } from '../data/projetos'
import { IconeGithub, IconeLinkExterno } from '../components/ui/icons'
import { SeloStatus } from '../components/ui/SeloStatus'
import { Tag } from '../components/ui/Tag'
import { NaoEncontrada } from './NaoEncontrada'

// Seção da página: título + conteúdo. Se não há conteúdo, a seção nem aparece.
function Secao({ titulo, children }) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold text-(--text-h) mb-3">{titulo}</h2>
      {children}
    </section>
  )
}

function Lista({ itens }) {
  return (
    <ul className="list-disc pl-5 flex flex-col gap-2 text-base text-(--text) leading-relaxed marker:text-(--accent)">
      {itens.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

// Página de detalhe de um projeto: /projetos/:slug
export function ProjetoDetalhe() {
  // useParams lê o :slug do endereço (ex.: 'vita-inspirata')
  const { slug } = useParams()
  const projeto = buscarProjeto(slug)

  // Slug que não existe: mostra a mesma página 404 do resto do site
  if (!projeto) return <NaoEncontrada />

  return (
    <article className="max-w-5xl mx-auto px-6 pt-8 pb-16 sm:pb-24 text-left">
      <Link
        to={{ pathname: '/', hash: '#projetos' }}
        className="inline-flex items-center gap-2 min-h-11 px-4 rounded-lg border border-(--border) text-sm text-(--text-h) transition-colors duration-200 hover:border-(--accent-border) hover:bg-(--accent-bg)"
      >
        <span aria-hidden="true">←</span> Voltar para projetos
      </Link>

      <div className="mt-6 aspect-16/8 rounded-2xl border border-(--border) bg-(--code-bg) overflow-hidden">
        <img src={projeto.imagem} alt={projeto.alt} className="w-full h-full object-cover object-top" />
      </div>

      {/* Mobile: uma coluna (lateral vem depois do texto). Desktop: texto + lateral de 280px */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-10 items-start">
        <div>
          <div className="flex flex-wrap gap-2 mb-4">
            {projeto.stack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>

          <div className="flex items-center flex-wrap gap-3">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-(--text-h)">
              {projeto.titulo}
            </h1>
            <SeloStatus status={projeto.status} />
          </div>

          {projeto.problema && (
            <Secao titulo="O problema">
              <p className="text-base text-(--text) leading-relaxed">{projeto.problema}</p>
            </Secao>
          )}
          {projeto.feito && (
            <Secao titulo="O que eu fiz"><Lista itens={projeto.feito} /></Secao>
          )}
          {projeto.destaques && (
            <Secao titulo="Destaques técnicos"><Lista itens={projeto.destaques} /></Secao>
          )}
          {projeto.desafios && (
            <Secao titulo="Desafios"><Lista itens={projeto.desafios} /></Secao>
          )}
          {projeto.resultado && (
            <Secao titulo="Resultado">
              <p className="text-base text-(--text) leading-relaxed">{projeto.resultado}</p>
            </Secao>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 rounded-2xl border border-(--border) bg-(--code-bg) shadow-(--shadow) p-5 flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-(--text-h)">Veja o projeto</h2>

          {projeto.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 min-h-11 rounded-lg border border-(--accent-border) text-sm font-medium transition-colors duration-200 ${
                link.principal
                  ? 'bg-(--accent) text-(--bg) hover:opacity-90'
                  : 'bg-(--accent-bg) text-(--accent) hover:bg-(--accent) hover:text-(--bg)'
              }`}
            >
              {link.label === 'GitHub' ? <IconeGithub /> : <IconeLinkExterno />}
              {link.label === 'GitHub' ? 'Ver código' : link.label}
            </a>
          ))}

          {projeto.nota && <p className="text-sm text-(--text)">{projeto.nota}</p>}

          <dl className="mt-2 flex flex-col gap-3 text-sm text-(--text)">
            {projeto.infos.map(([rotulo, valor]) => (
              <div key={rotulo}>
                <dt className="font-semibold text-(--text-h)">{rotulo}</dt>
                <dd>{valor}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </article>
  )
}
