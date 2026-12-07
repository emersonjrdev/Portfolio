import { perfil } from "../data/conteudo";

export default function Footer() {
  return (
    <footer className="pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="container-site flex flex-col items-start justify-between gap-3 border-t hairline pt-6 text-sm text-muted sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {perfil.nomeCompleto} · {perfil.cargo}
        </p>
        <a href="#inicio" className="inline-flex min-h-[44px] items-center transition hover:text-fg">
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  );
}
