import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/transformations", label: "Transformations" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  if (location.pathname === "/landing") return null;

  const fontStack = "Manrope, sans-serif";

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: "var(--ink)",
        borderBottom: "1px solid var(--ink-4)",
      }}
    >
      <div
        className="mx-auto max-w-7xl flex items-center justify-between px-6 md:px-12 transition-all"
        style={{ paddingTop: scrolled ? "0.85rem" : "1.25rem", paddingBottom: scrolled ? "0.85rem" : "1.25rem" }}
      >
        <Link to="/" className="flex items-baseline" style={{ fontFamily: fontStack }}>
          <span style={{ color: "var(--snow)", fontWeight: 700, fontSize: 14, letterSpacing: "0.12em" }}>
            TRAIN WITH&nbsp;
          </span>
          <span style={{ color: "var(--amber)", fontWeight: 800, fontSize: 14, letterSpacing: "0.12em" }}>
            NAGZ
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="uppercase transition-colors"
              style={{
                color: "var(--fog)",
                fontFamily: fontStack,
                fontSize: 12,
                letterSpacing: "0.14em",
                fontWeight: 600,
                paddingBottom: 4,
                borderBottom: "2px solid transparent",
              }}
              activeProps={{
                style: {
                  color: "var(--amber)",
                  fontFamily: fontStack,
                  fontSize: 12,
                  letterSpacing: "0.14em",
                  fontWeight: 600,
                  paddingBottom: 4,
                  borderBottom: "2px solid var(--amber)",
                },
              }}
              activeOptions={{ exact: true }}
              onMouseEnter={(e) => {
                if (e.currentTarget.getAttribute("data-status") !== "active") e.currentTarget.style.color = "var(--snow)";
              }}
              onMouseLeave={(e) => {
                if (e.currentTarget.getAttribute("data-status") !== "active") e.currentTarget.style.color = "var(--fog)";
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/landing"
          className="hidden md:inline-flex items-center px-6 py-3 uppercase"
          style={{
            backgroundColor: "var(--amber)",
            color: "var(--ink)",
            borderRadius: 0,
            fontFamily: fontStack,
            fontSize: 11,
            letterSpacing: "0.16em",
            fontWeight: 700,
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "var(--amber-2)";
            e.currentTarget.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "var(--amber)";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          Book Free Call
        </Link>

        <button
          className="md:hidden p-2"
          aria-label="Menu"
          onClick={() => setOpen((o) => !o)}
          style={{ color: "var(--snow)" }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t" style={{ backgroundColor: "var(--ink)", borderColor: "var(--ink-4)" }}>
          <nav className="flex flex-col px-6 py-6 gap-5">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="uppercase"
                style={{ color: "var(--snow)", fontFamily: fontStack, fontSize: 13, letterSpacing: "0.14em", fontWeight: 600 }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/landing"
              className="inline-flex items-center justify-center px-6 py-3 uppercase mt-2"
              style={{
                backgroundColor: "var(--amber)",
                color: "var(--ink)",
                fontFamily: fontStack,
                fontSize: 11,
                letterSpacing: "0.16em",
                fontWeight: 700,
              }}
            >
              Book Free Call
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
