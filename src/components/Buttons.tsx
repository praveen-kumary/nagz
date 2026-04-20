import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

const baseMotion = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.97 },
  transition: { type: "spring" as const, stiffness: 400, damping: 22 },
};

type Props = {
  children: ReactNode;
  to?: string;
  href?: string;
  size?: "md" | "lg";
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
};

const fontStack = "Manrope, sans-serif";

export function AmberButton({ children, to, href, size = "md", onClick, type, className = "" }: Props) {
  const padding = size === "lg" ? "px-14 py-5 text-[13px]" : "px-10 py-4 text-[12px]";
  const cls = `inline-flex items-center justify-center gap-2 uppercase ${padding} ${className}`;
  const style: React.CSSProperties = {
    backgroundColor: "var(--amber)",
    color: "var(--ink)",
    borderRadius: 0,
    fontFamily: fontStack,
    fontWeight: 700,
    letterSpacing: "0.16em",
    border: "none",
  };
  const enter = (e: React.MouseEvent<HTMLElement>) => (e.currentTarget.style.backgroundColor = "var(--amber-2)");
  const leave = (e: React.MouseEvent<HTMLElement>) => (e.currentTarget.style.backgroundColor = "var(--amber)");

  if (to) {
    return (
      <motion.div {...baseMotion} className="inline-block">
        <Link to={to} className={cls} style={style} onMouseEnter={enter} onMouseLeave={leave}>
          {children}
        </Link>
      </motion.div>
    );
  }
  if (href) {
    return (
      <motion.a {...baseMotion} href={href} className={cls} style={style} onMouseEnter={enter} onMouseLeave={leave}>
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button {...baseMotion} type={type ?? "button"} onClick={onClick} className={cls} style={style} onMouseEnter={enter} onMouseLeave={leave}>
      {children}
    </motion.button>
  );
}

export function OutlineAmberButton({ children, to, href, size = "md" }: Props) {
  const padding = size === "lg" ? "px-14 py-5 text-[13px]" : "px-10 py-4 text-[12px]";
  const cls = `inline-flex items-center justify-center gap-2 uppercase ${padding}`;
  const style: React.CSSProperties = {
    backgroundColor: "transparent",
    color: "var(--amber)",
    border: "1.5px solid var(--amber)",
    borderRadius: 0,
    fontFamily: fontStack,
    fontWeight: 700,
    letterSpacing: "0.16em",
  };
  const enter = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.backgroundColor = "var(--amber)";
    e.currentTarget.style.color = "var(--ink)";
  };
  const leave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.backgroundColor = "transparent";
    e.currentTarget.style.color = "var(--amber)";
  };

  if (to) {
    return (
      <motion.div {...baseMotion} className="inline-block">
        <Link to={to} className={cls} style={style} onMouseEnter={enter} onMouseLeave={leave}>
          {children}
        </Link>
      </motion.div>
    );
  }
  return (
    <motion.a {...baseMotion} href={href ?? "#"} className={cls} style={style} onMouseEnter={enter} onMouseLeave={leave}>
      {children}
    </motion.a>
  );
}

/* Backwards-compat aliases (legacy imports) */
export const GoldButton = AmberButton;
export const OutlineGoldButton = OutlineAmberButton;
