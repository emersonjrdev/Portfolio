import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";

// Barra de progresso de leitura + botão de voltar ao topo
export default function ScrollUi() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent"
        style={{ scaleX }}
        aria-hidden="true"
      />
      <AnimatePresence>
        {show && (
          <motion.a
            href="#inicio"
            aria-label="Voltar ao topo"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="no-print fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 grid h-12 w-12 place-items-center rounded-full border hairline bg-surface/90 text-fg shadow-lg backdrop-blur transition hover:border-accent hover:text-accent"
          >
            <FiArrowUp size={18} />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
