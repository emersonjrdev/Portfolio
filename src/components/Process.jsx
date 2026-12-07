import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { processo } from "../data/conteudo";

export default function Process() {
  return (
    <section id="processo" aria-labelledby="titulo-processo" className="border-t hairline py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="titulo-processo"
          numero="04"
          rotulo="Processo"
          titulo="Como costumo entregar."
          texto="Processo transparente, do primeiro papo até o site no ar."
        />
        <ol className="grid gap-px overflow-hidden rounded-[1.75rem] border hairline bg-fg/10 sm:grid-cols-2 lg:grid-cols-4">
          {processo.map((p, i) => (
            <Reveal as="li" key={p.titulo} delay={i * 0.08} className="group bg-bg p-7 transition-colors hover:bg-surface">
              <span className="font-display text-5xl font-bold text-fg/10 transition-colors duration-500 group-hover:text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-xl font-semibold">{p.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.texto}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
