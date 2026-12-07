import { motion } from "framer-motion";

// Faz o bloco surgir suavemente quando entra na tela.
export default function Reveal({ as = "div", delay = 0, y = 24, className = "", children, ...props }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </Tag>
  );
}
