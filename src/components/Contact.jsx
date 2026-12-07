import { FiArrowUpRight, FiGithub, FiInstagram, FiLinkedin } from "react-icons/fi";
import { SiWhatsapp } from "react-icons/si";
import Reveal from "./Reveal";
import { contato } from "../data/conteudo";

export const redes = [
  { nome: "LinkedIn", url: contato.linkedin, Icon: FiLinkedin },
  { nome: "GitHub", url: contato.github, Icon: FiGithub },
  { nome: "Instagram", url: contato.instagram, Icon: FiInstagram },
];

export default function Contact() {
  return (
    <section id="contato" aria-labelledby="titulo-contato" className="pb-12 pt-8 sm:pb-16">
      <div className="container-site">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-fg px-6 py-16 text-bg sm:px-14 sm:py-24">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/40 blur-[100px]"
            aria-hidden="true"
          />
          <p className="label !text-bg/60">
            <span className="text-accent">05</span> / Contato
          </p>
          <h2 id="titulo-contato" className="mt-5 max-w-3xl text-5xl font-bold leading-[0.95] sm:text-7xl">
            Bora construir algo útil<span className="text-accent">?</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg text-bg/70">
            Freelas e novos projetos: me chama no WhatsApp — é por lá que respondo mais rápido.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href={contato.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary !min-h-[56px] px-8 text-base">
              <SiWhatsapp size={20} aria-hidden="true" />
              Abrir WhatsApp
            </a>
            <a href={contato.whatsapp} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-bg/70 underline-offset-4 hover:underline">
              {contato.telefone}
            </a>
          </div>

          <ul className="mt-14 flex flex-wrap gap-3 border-t border-bg/15 pt-8">
            {redes.map(({ nome, url, Icon }) => (
              <li key={nome}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-bg/20 px-4 text-sm font-medium transition hover:border-bg/60"
                >
                  <Icon aria-hidden="true" />
                  {nome}
                  <FiArrowUpRight className="opacity-50 transition group-hover:opacity-100" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
