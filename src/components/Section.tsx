import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  bg?: "ink" | "ink-2" | "chalk" | "chalk-2";
  className?: string;
  id?: string;
  noContainer?: boolean;
};

const bgMap: Record<string, string> = {
  ink: "var(--ink)",
  "ink-2": "var(--ink-2)",
  chalk: "var(--chalk)",
  "chalk-2": "var(--chalk-2)",
  /* legacy */
  dark: "var(--ink-2)",
  white: "var(--chalk)",
  deeper: "var(--ink)",
};

export function Section({ children, bg = "ink", className = "", id, noContainer = false }: Props) {
  return (
    <section id={id} style={{ backgroundColor: bgMap[bg] }} className={`py-24 md:py-32 px-6 md:px-20 ${className}`}>
      {noContainer ? children : <div className="mx-auto max-w-7xl">{children}</div>}
    </section>
  );
}

export function FadeUp({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({ children, className = "", delay = 0.1 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ visible: { transition: { staggerChildren: delay } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};
