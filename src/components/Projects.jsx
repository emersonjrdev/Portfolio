import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { outrosProjetos, projetos } from "../data/conteudo";

const host = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

// Moldura de navegador em volta da captura do site
function BrowserFrame({ projeto }) {
  return (
    <a
      href={projeto.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Abrir ${projeto.titulo} em nova aba`}
      className="group block overflow-hidden rounded-2xl border hairline bg-surface shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)] transition duration-500 ease-out hover:-translate-y-1"
    >
      <div className="flex items-center gap-3 border-b hairline px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
        </span>
        <span className="flex-1 truncate rounded-full bg-fg/[0.05] px-3 py-1 text-center font-mono text-[0.7rem] text-muted">
          {host(projeto.url)}
        </span>
        <FiArrowUpRight className="text-muted transition group-hover:text-accent" aria-hidden="true" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-fg/[0.04]">
        <img
          src={`/projetos/${projeto.imagem}.webp`}
          srcSet={`/projetos/${projeto.imagem}-p.webp 640w, /projetos/${projeto.imagem}.webp 1200w`}
          sizes="(min-width: 1024px) 640px, 100vw"
          alt={`Página inicial do projeto ${projeto.titulo}`}
          width="1200"
          height="750"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </a>
  );
}

function Projeto({ projeto, index }) {
  const invertido = index % 2 === 1;
  return (
    <article
      aria-labelledby={`proj-${projeto.id}`}
      className="grid items-center gap-8 border-t hairline py-12 sm:py-16 lg:grid-cols-12 lg:gap-14"
    >
      <Reveal className={`lg:col-span-7 ${invertido ? "lg:order-2" : ""}`}>
        <BrowserFrame projeto={projeto} />
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-5">
        <p className="label">
          <span className="text-accent">{String(index + 1).padStart(2, "0")}</span> — {projeto.tipo}
        </p>
        <h3 id={`proj-${projeto.id}`} className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
          {projeto.titulo}
        </h3>
        <p className="mt-4 leading-relaxed text-muted">{projeto.descricao}</p>

        <ul className="mt-6 space-y-2.5">
          {projeto.destaques.map((d) => (
            <li key={d} className="flex items-start gap-3 text-[0.95rem]">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                <FiCheck size={12} aria-hidden="true" />
              </span>
              {d}
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologias">
          {projeto.stack.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a href={projeto.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Abrir site
            <FiArrowUpRight aria-hidden="true" />
          </a>
          {projeto.obs && <span className="text-sm text-muted">{projeto.obs}</span>}
        </div>
      </Reveal>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projetos" aria-labelledby="titulo-projetos" className="py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="titulo-projetos"
          numero="01"
          rotulo="Projetos"
          titulo={
            <>
              Trabalhos no ar,
              <br className="hidden sm:block" /> feitos de ponta a ponta.
            </>
          }
          texto="Sistemas de gestão, lojas e sites institucionais — todos publicados e prontos para abrir."
        />

        {projetos.map((p, i) => (
          <Projeto key={p.id} projeto={p} index={i} />
        ))}

        <div className="border-t hairline pt-12 sm:pt-16">
          <Reveal as="h3" className="label mb-6">
            Outros projetos
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {outrosProjetos.map((p, i) => {
              const Tag = p.url ? "a" : "div";
              const linkProps = p.url ? { href: p.url, target: "_blank", rel: "noopener noreferrer" } : {};
              return (
                <Reveal key={p.titulo} delay={i * 0.08}>
                  <Tag
                    {...linkProps}
                    className={`group flex h-full flex-col rounded-2xl border hairline bg-surface/60 p-6 transition duration-300 ${p.url ? "hover:border-accent/40" : ""}`}
                  >
                    <span className="flex items-start justify-between gap-4">
                      <span className="font-display text-xl font-semibold">{p.titulo}</span>
                      {p.url && (
                        <FiArrowUpRight
                          className="mt-1 shrink-0 text-muted transition group-hover:text-accent"
                          aria-label="(abre em nova aba)"
                        />
                      )}
                    </span>
                    <span className="mt-2 text-sm leading-relaxed text-muted">{p.descricao}</span>
                    <span className="mt-5 flex flex-wrap gap-2">
                      {p.stack.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </span>
                  </Tag>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
