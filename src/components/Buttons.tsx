import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { ComponentProps } from "react";

const baseMotion = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
  transition: { type: "spring" as const, stiffness: 400, damping: 22 },
};

type GoldProps = {
  children: React.ReactNode;
  to?: string;
  href?: string;
  size?: "md" | "lg";
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
};

export function GoldButton({ children, to, href, size = "md", onClick, type, className = "" }: GoldProps) {
  const padding = size === "lg" ? "px-9 py-5 text-base" : "px-7 py-4 text-sm";
  const cls = `inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-wider ${padding} ${className}`;
  const style = {
    backgroundColor: "#F0A500",
    color: "#0A0A0A",
    borderRadius: 0,
    fontFamily: "DM Sans, sans-serif",
  };
  const hoverStyle = { backgroundColor: "#FFBF47" };

  if (to) {
    return (
      <motion.div {...baseMotion} className="inline-block">
        <Link to={to} className={cls} style={style} onMouseEnter={(e) => Object.assign(e.currentTarget.style, hoverStyle)} onMouseLeave={(e) => Object.assign(e.currentTarget.style, { backgroundColor: "#F0A500" })}>
          {children}
        </Link>
      </motion.div>
    );
  }
  if (href) {
    return (
      <motion.a {...baseMotion} href={href} className={cls} style={style}>
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button {...baseMotion} type={type ?? "button"} onClick={onClick} className={cls} style={style}>
      {children}
    </motion.button>
  );
}

export function OutlineGoldButton({ children, to, href, ...rest }: GoldProps & ComponentProps<"a">) {
  const cls = "inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-wider px-7 py-4 text-sm";
  const style = {
    backgroundColor: "transparent",
    color: "#F0A500",
    border: "1px solid #F0A500",
    borderRadius: 0,
    fontFamily: "DM Sans, sans-serif",
  };
  if (to) {
    return (
      <motion.div {...baseMotion} className="inline-block">
        <Link to={to} className={cls} style={style}>
          {children}
        </Link>
      </motion.div>
    );
  }
  return (
    <motion.a {...baseMotion} href={href ?? "#"} className={cls} style={style} {...(rest as object)}>
      {children}
    </motion.a>
  );
}
