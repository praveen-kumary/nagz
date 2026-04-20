import { Link, useLocation } from "@tanstack/react-router";

export function Footer() {
  const location = useLocation();
  if (location.pathname === "/landing") return null;

  return (
    <footer style={{ backgroundColor: "#0A0A0A", borderTop: "1px solid #F0A500" }}>
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-8 md:grid-cols-3 items-center">
          <Link to="/" className="flex items-baseline gap-1.5" style={{ fontFamily: "Syne, sans-serif" }}>
            <span className="text-white font-medium text-lg">Train With</span>
            <span className="font-extrabold text-lg" style={{ color: "#F0A500" }}>Nagz</span>
          </Link>

          <nav className="flex justify-center gap-7">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About" },
              { to: "/transformations", label: "Transformations" },
            ].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-[0.72rem] uppercase tracking-[0.16em]"
                style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="md:text-right">
            <a
              href="https://instagram.com/trainwithnagz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm"
              style={{ color: "#F0A500", fontFamily: "DM Sans, sans-serif" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              DM @trainwithnagz
            </a>
          </div>
        </div>

        <p className="mt-12 text-center text-base md:text-lg italic" style={{ color: "#F0EBE1", fontFamily: "DM Sans, sans-serif" }}>
          Fat loss coaching for people with a real life.
        </p>

        <div className="mt-10 pt-6 border-t text-center text-xs" style={{ borderColor: "#2A2A2A", color: "#888880" }}>
          © 2025 Train With Nagz. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
