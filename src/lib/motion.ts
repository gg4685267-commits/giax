import { Variants } from "framer-motion";

// --- Page Transitions ---
export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 15, filter: "blur(4px)" },
  show: { 
    opacity: 1, 
    y: 0, 
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 250, damping: 25 } 
  },
  exit: { opacity: 0, y: -15, filter: "blur(4px)" },
};

// --- Container/Stagger ---
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
};

// --- Card/Item Transitions ---
export const cardTransition: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { 
    opacity: 1, 
    scale: 1, 
    transition: { type: "spring", stiffness: 350, damping: 25 } 
  },
};

export const slideUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
  exit: { opacity: 0, y: 20 },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.3, ease: "easeInOut" } },
  exit: { opacity: 0 },
};

// --- Context / States ---
export const successEngine: Variants = {
  hidden: { opacity: 0, scale: 0.8, rotate: -10 },
  show: { 
    opacity: 1, 
    scale: 1, 
    rotate: 0,
    transition: { type: "spring", stiffness: 400, damping: 20 } 
  },
};

export const errorEngine: Variants = {
  hidden: { x: 0 },
  show: { 
    x: [-5, 5, -5, 5, 0],
    transition: { duration: 0.4 } 
  },
};

export const hoverEngine = {
  scale: 1.02,
  transition: { type: "spring", stiffness: 400, damping: 25 }
};

export const magneticEngine = {
  // Used via JS events rather than simple variants
};
