import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/transformations", label: "Transformations" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hide on landing page (paid ads)
  if (location.pathname === "/landing") return null;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: "rgba(10,10,10,0.85)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: "1px solid #2A2A2A",
      }}
    >
      <div
        className="mx-auto max-w-7xl flex items-center justify-between px-6 transition-all"
        style={{ paddingTop: scrolled ? "0.85rem" : "1.4rem", paddingBottom: scrolled ? "0.85rem" : "1.4rem" }}
      >
        <Link to="/" className="flex items-baseline gap-1.5" style={{ fontFamily: "Syne, sans-serif" }}>
          <span className="text-white font-medium text-lg">Train With</span>
          <span className="font-extrabold text-lg" style={{ color: "#F0A500" }}>Nagz</span>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-[0.72rem] uppercase tracking-[0.16em] font-medium transition-colors"
              style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}
              activeProps={{ style: { color: "#F0A500" } }}
              activeOptions={{ exact: true }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#F0A500")}
              onMouseLeave={(e) => {
                if (e.currentTarget.getAttribute("data-status") !== "active") e.currentTarget.style.color = "#888880";
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/landing"
          className="hidden sm:inline-flex items-center gap-2 px-5 py-3 text-[0.72rem] uppercase tracking-[0.14em] font-semibold"
          style={{ backgroundColor: "#F0A500", color: "#0A0A0A", borderRadius: 0, fontFamily: "DM Sans, sans-serif" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#FFBF47")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#F0A500")}
        >
          Book Free Call →
        </Link>
      </div>
    </motion.header>
  );
}
