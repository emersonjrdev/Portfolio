import { stack } from "../data/conteudo";
import { fallbackIcon, stackIcons } from "./stackIcons";

// Faixa contínua com as tecnologias (pausa ao passar o mouse).
export default function Marquee() {
  const itens = stack.flatMap((g) => g.itens);
  const lista = [...itens, ...itens];
  return (
    <div className="marquee relative overflow-hidden border-y hairline py-5" aria-label="Tecnologias que uso">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent" />
      <ul className="marquee-track flex w-max gap-10">
        {lista.map((nome, i) => {
          const [Icon] = stackIcons[nome] || fallbackIcon;
          return (
            <li
              key={`${nome}-${i}`}
              aria-hidden={i >= itens.length}
              className="flex items-center gap-2.5 whitespace-nowrap font-display text-lg font-medium text-muted"
            >
              <Icon size={18} aria-hidden="true" />
              {nome}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
