import Reveal from "./Reveal";

export default function SectionHeading({ numero, rotulo, titulo, texto, id }) {
  return (
    <div className="mb-12 grid gap-6 sm:mb-16 lg:grid-cols-12 lg:items-end">
      <Reveal className="lg:col-span-7">
        <p className="label mb-4">
          <span className="text-accent">{numero}</span> / {rotulo}
        </p>
        <h2 id={id} className="text-4xl font-bold leading-[1.02] sm:text-5xl lg:text-6xl">
          {titulo}
        </h2>
      </Reveal>
      {texto && (
        <Reveal delay={0.1} className="text-muted lg:col-span-5 lg:pb-2">
          <p className="max-w-md lg:ml-auto">{texto}</p>
        </Reveal>
      )}
    </div>
  );
}
