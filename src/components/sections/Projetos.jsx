import { Link } from 'react-router-dom'
import { projetos } from '../../data/projetos'
import { SectionHeader } from '../ui/SectionHeader'
import { SeloStatus } from '../ui/SeloStatus'
import { Tag } from '../ui/Tag'

function Projetos() {
  return (
    <section id="projetos" className="max-w-5xl mx-auto px-6 pt-4 pb-16 sm:pt-8 sm:pb-24 text-left">

      {/* O cabeçalho continua estreito (leitura confortável); só a grade usa a largura toda */}
      <div className="max-w-2xl">
        <SectionHeader rotulo="Projetos" titulo="Projetos que aplicam a teoria na prática.">
          Do mobile à web — cada projeto resolve um problema real, com honestidade sobre o que já está pronto e o que ainda está em construção.
        </SectionHeader>
      </div>

      {/* 1 coluna no celular, 2 a partir de sm */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
        {projetos.map((projeto) => (
          // O card inteiro é um link: clicar em qualquer parte abre a página do projeto
          <Link
            key={projeto.slug}
            to={`/projetos/${projeto.slug}`}
            className="group flex flex-col rounded-2xl border border-(--border) bg-(--code-bg) shadow-(--shadow) overflow-hidden transition-all duration-200 hover:border-(--accent-border) hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            {/* aspect-ratio reserva o espaço antes da imagem carregar (evita layout shift) */}
            <div className="aspect-16/10 border-b border-(--border) bg-(--bg) overflow-hidden">
              <img
                src={projeto.imagem}
                alt={projeto.alt}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="flex flex-col gap-3 p-5 flex-1">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-lg font-semibold text-(--text-h)">
                  {projeto.titulo}
                </h3>
                <SeloStatus status={projeto.status} />
              </div>

              <p className="text-base text-(--text) leading-relaxed">
                {projeto.resumo}
              </p>

              <div className="flex flex-wrap gap-2">
                {projeto.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>

              <span className="mt-auto pt-1 text-sm font-medium text-(--accent)">
                Ver detalhes <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none">→</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Projetos
