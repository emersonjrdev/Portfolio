import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { experiencia, principios } from "../data/conteudo";

export default function About() {
  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="border-t hairline bg-surface/40 py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="titulo-sobre"
          numero="02"
          rotulo="Sobre"
          titulo={
            <>
              Do layout à API,
              <br className="hidden sm:block" /> com o produto no ar.
            </>
          }
        />

        <div className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-5 text-lg leading-relaxed text-muted lg:col-span-6">
            <Reveal as="p">
              Sou <strong className="font-semibold text-fg">desenvolvedor full stack</strong> e crio soluções digitais
              completas, do design até a implementação. Gosto de transformar ideias em produtos funcionais e elegantes,
              que sejam bons de usar.
            </Reveal>
            <Reveal as="p" delay={0.05}>
              Com experiência em web e mobile, trabalho com{" "}
              <strong className="font-semibold text-fg">React, Node.js, Flutter e Spring Boot</strong>. Acredito na
              combinação de código limpo, boas práticas e design atencioso para criar soluções que crescem sem dor de
              cabeça.
            </Reveal>

          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal as="h3" className="label mb-6">
              Experiência
            </Reveal>
            <ol className="relative border-l hairline">
              {experiencia.map((e, i) => (
                <Reveal as="li" key={e.cargo} delay={i * 0.08} className="relative pb-10 pl-8 last:pb-0">
                  <span
                    className={`absolute -left-[6px] top-1.5 h-[11px] w-[11px] rounded-full border-2 ${i === 0 ? "border-accent bg-accent" : "border-fg/30 bg-bg"}`}
                    aria-hidden="true"
                  />
                  <p className="font-mono text-xs text-muted">{e.periodo}</p>
                  <p className="mt-1.5 font-display text-xl font-semibold">{e.cargo}</p>
                  <p className="text-sm text-accent">{e.onde}</p>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{e.texto}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
        <div className="mt-16 grid gap-4 text-muted sm:grid-cols-3">
          {principios.map((p, i) => (
            <Reveal key={p.titulo} delay={i * 0.08} className="rounded-2xl border hairline bg-bg/60 p-5">
              <p className="font-display text-lg font-semibold text-fg">{p.titulo}</p>
              <p className="mt-2 text-sm leading-relaxed">{p.texto}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
