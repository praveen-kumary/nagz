import { Link, useLocation } from "@tanstack/react-router";
import { Instagram } from "lucide-react";

export function Footer() {
  const location = useLocation();
  if (location.pathname === "/landing") return null;

  const fontStack = "Manrope, sans-serif";

  return (
    <footer style={{ backgroundColor: "var(--ink)", borderTop: "2px solid var(--amber)" }}>
      <div className="mx-auto max-w-7xl px-6 md:px-20 pt-16 pb-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Link to="/" className="flex items-baseline" style={{ fontFamily: fontStack }}>
            <span style={{ color: "var(--snow)", fontWeight: 700, fontSize: 14, letterSpacing: "0.12em" }}>
              TRAIN WITH&nbsp;
            </span>
            <span style={{ color: "var(--amber)", fontWeight: 800, fontSize: 14, letterSpacing: "0.12em" }}>
              NAGZ
            </span>
          </Link>

          <a
            href="https://instagram.com/trainwithnagz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2"
            style={{ color: "var(--amber)", fontFamily: fontStack, fontWeight: 600, fontSize: 14 }}
          >
            <Instagram size={18} />
            @trainwithnagz
          </a>
        </div>

        <p
          className="mt-12 text-center italic"
          style={{ color: "var(--fog)", fontFamily: fontStack, fontWeight: 300, fontSize: 16 }}
        >
          Fat loss coaching for people with a real life.
        </p>

        <div
          className="mt-10 text-center"
          style={{ color: "var(--fog-2)", fontFamily: fontStack, fontWeight: 400, fontSize: 12 }}
        >
          © 2025 Train With Nagz
        </div>
      </div>
    </footer>
  );
}
