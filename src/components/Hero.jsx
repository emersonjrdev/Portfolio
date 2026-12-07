import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiArrowDown } from "react-icons/fi";
import { SiWhatsapp } from "react-icons/si";
import { contato, perfil, projetos } from "../data/conteudo";

const ease = [0.22, 1, 0.36, 1];
const surgir = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export default function Hero() {
  const fatos = [
    { valor: String(projetos.length).padStart(2, "0"), rotulo: "Projetos no ar" },
    { valor: "React · Node · TS", rotulo: "Stack principal" },
    { valor: "Sob medida", rotulo: "Freelance" },
  ];

  return (
    <section id="inicio" aria-labelledby="titulo-hero" className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36">
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[42rem]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-accent/20 blur-[120px] dark:bg-accent/15"
        aria-hidden="true"
      />

      <div className="container-site relative grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <motion.p
            {...surgir(0)}
            className="inline-flex items-center gap-2.5 rounded-full border hairline bg-surface/70 px-3.5 py-1.5 text-xs font-medium backdrop-blur"
          >
            <span className="dot-online h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
            Disponível para projetos
          </motion.p>

          <motion.h1
            id="titulo-hero"
            {...surgir(0.08)}
            className="mt-7 text-[3.3rem] font-bold leading-[0.9] sm:text-7xl lg:text-[6.4rem]"
          >
            Emerson
            <br />
            Morales Jr<span className="text-accent">.</span>
          </motion.h1>

          <motion.p {...surgir(0.18)} className="mt-7 min-h-[2.75em] font-display text-2xl font-medium leading-snug sm:text-3xl lg:min-h-[1.4em]">
            {perfil.cargo}. Faço{" "}
            <TypeAnimation
              sequence={perfil.papeis.flatMap((p) => [p, 2200])}
              wrapper="span"
              speed={45}
              deletionSpeed={65}
              repeat={Infinity}
              className="text-accent"
              aria-hidden="true"
            />
            <span className="sr-only">{perfil.papeis.join(" ")}</span>
          </motion.p>

          <motion.p {...surgir(0.26)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {perfil.resumo}
          </motion.p>

          <motion.div {...surgir(0.34)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projetos" className="btn-primary px-7">
              Ver projetos
              <FiArrowDown aria-hidden="true" />
            </a>
            <a href={contato.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-ghost px-7">
              <SiWhatsapp aria-hidden="true" />
              Falar no WhatsApp
            </a>
          </motion.div>
        </div>

        <motion.figure
          initial={{ opacity: 0, y: 40, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-[20rem] lg:col-span-4 lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border hairline bg-surface">
            <img
              src={perfil.foto}
              alt={`Foto de ${perfil.nomeCompleto}`}
              width="640"
              height="640"
              fetchpriority="high"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
              <span className="font-display text-lg font-semibold leading-tight">
                Full stack
                <br />
                <span className="text-white/70">Web &amp; mobile</span>
              </span>
              <span className="font-mono text-[0.7rem] uppercase tracking-widest text-white/70">emersonjrdev</span>
            </figcaption>
          </div>
        </motion.figure>
      </div>

      <div className="container-site relative mt-16 sm:mt-20">
      <motion.dl {...surgir(0.45)} className="grid grid-cols-1 border-t hairline sm:grid-cols-3">
        {fatos.map((f) => (
          <div key={f.rotulo} className="flex items-baseline justify-between gap-4 border-b hairline py-5 sm:block sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0">
            <dt className="label sm:mb-2">{f.rotulo}</dt>
            <dd className="font-display text-xl font-semibold sm:text-2xl">{f.valor}</dd>
          </div>
        ))}
      </motion.dl>
      </div>
    </section>
  );
}
