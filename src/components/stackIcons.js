import {
  SiExpress,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiFramer,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPwa,
  SiReact,
  SiReactrouter,
  SiSpring,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FiPenTool, FiZap, FiLayers } from "react-icons/fi";

// Ícone e cor da marca de cada tecnologia (cor usada só no hover).
export const stackIcons = {
  React: [SiReact, "#61DAFB"],
  "React Native": [SiReact, "#61DAFB"],
  "Next.js": [SiNextdotjs, "currentColor"],
  TypeScript: [SiTypescript, "#3178C6"],
  "Tailwind CSS": [SiTailwindcss, "#06B6D4"],
  Tailwind: [SiTailwindcss, "#06B6D4"],
  "Framer Motion": [SiFramer, "#0055FF"],
  "Node.js": [SiNodedotjs, "#5FA04E"],
  Express: [SiExpress, "currentColor"],
  "Java / Spring": [SiSpring, "#6DB33F"],
  MongoDB: [SiMongodb, "#47A248"],
  MySQL: [SiMysql, "#4479A1"],
  Supabase: [SiSupabase, "#3FCF8E"],
  Firebase: [SiFirebase, "#FFCA28"],
  Flutter: [SiFlutter, "#02569B"],
  PWA: [SiPwa, "#5A0FC8"],
  Figma: [SiFigma, "#F24E1E"],
  "UI/UX": [FiPenTool, "currentColor"],
  "React Router": [SiReactrouter, "#CA4245"],
  Zustand: [FiLayers, "currentColor"],
};

export const fallbackIcon = [FiZap, "currentColor"];
