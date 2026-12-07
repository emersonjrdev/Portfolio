import { useEffect, useState } from "react";

// Tema escuro por padrão; a escolha fica salva no navegador.
export default function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0c0c0e" : "#f6f5f1");
    try {
      localStorage.setItem("tema", dark ? "escuro" : "claro");
    } catch {
      /* navegação privada */
    }
  }, [dark]);

  return [dark, setDark];
}
