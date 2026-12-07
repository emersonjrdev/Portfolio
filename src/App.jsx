import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Projects from "./components/Projects";
import About from "./components/About";
import Stack from "./components/Stack";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollUi from "./components/ScrollUi";
import useTheme from "./hooks/useTheme";

export default function App() {
  const [dark, setDark] = useTheme();

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <ScrollUi />
      <Header dark={dark} onToggleTheme={() => setDark((v) => !v)} />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <Projects />
        <About />
        <Stack />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
