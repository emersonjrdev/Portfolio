import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { stack } from "../data/conteudo";
import { fallbackIcon, stackIcons } from "./stackIcons";

export default function Stack() {
  return (
    <section id="stack" aria-labelledby="titulo-stack" className="py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="titulo-stack"
          numero="03"
          rotulo="Stack"
          titulo="Ferramentas que uso no dia a dia."
          texto="As mesmas tecnologias dos projetos acima — escolhidas pelo que cada produto precisa."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {stack.map((g, i) => (
            <Reveal
              key={g.grupo}
              delay={i * 0.06}
              className={`rounded-[1.5rem] border hairline bg-surface/60 p-6 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
            >
              <p className="label">{g.grupo}</p>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {g.itens.map((nome) => {
                  const [Icon, cor] = stackIcons[nome] || fallbackIcon;
                  return (
                    <li
                      key={nome}
                      style={{ "--brand": cor }}
                      className="group flex items-center gap-2 rounded-xl border hairline bg-bg/70 px-3.5 py-2.5 text-sm font-medium transition hover:border-fg/25"
                    >
                      <Icon
                        size={17}
                        aria-hidden="true"
                        className="text-muted transition-colors group-hover:text-[color:var(--brand)]"
                      />
                      {nome}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
