import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { SiWhatsapp } from "react-icons/si";
import { contato } from "../data/conteudo";

const links = [
  { href: "#projetos", label: "Projetos" },
  { href: "#sobre", label: "Sobre" },
  { href: "#stack", label: "Stack" },
  { href: "#processo", label: "Processo" },
  { href: "#contato", label: "Contato" },
];

export default function Header({ dark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const iconBtn =
    "grid h-11 w-11 place-items-center rounded-full text-fg transition hover:bg-fg/[0.06]";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        open ? "border-b hairline bg-bg" : scrolled ? "border-b hairline bg-bg/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="container-site flex h-[72px] items-center justify-between gap-4">
        <a href="#inicio" className="group flex min-h-[44px] items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-fg font-display text-sm font-bold text-bg transition-transform duration-500 group-hover:rotate-[-8deg]">
            EM
          </span>
          <span className="font-display text-[0.95rem] font-semibold tracking-tight">Emerson Morales</span>
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border hairline bg-surface/60 p-1 backdrop-blur">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block rounded-full px-4 py-2 text-sm text-muted transition hover:bg-fg/[0.06] hover:text-fg"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleTheme}
            className={iconBtn}
            aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"}
          >
            {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <a
            href={contato.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary ml-1 hidden !min-h-[40px] !px-4 sm:inline-flex"
          >
            <SiWhatsapp size={15} aria-hidden="true" />
            Vamos conversar
          </a>
          <button
            type="button"
            className={`${iconBtn} md:hidden`}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-mobile"
            aria-label="Principal"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 72px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden md:hidden"
          >
            <ul className="container-site flex h-full flex-col pt-6">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[64px] items-center justify-between border-b hairline font-display text-3xl font-semibold"
                  >
                    {l.label}
                    <span className="label">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
              <li className="mt-auto pb-[max(2rem,env(safe-area-inset-bottom))] pt-6">
                <a
                  href={contato.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  <SiWhatsapp size={17} aria-hidden="true" />
                  Falar no WhatsApp
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
