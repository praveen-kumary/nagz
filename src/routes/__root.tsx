import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4" style={{ backgroundColor: "var(--ink)" }}>
      <div className="max-w-md text-center">
        <h1 style={{ color: "var(--amber)", fontFamily: "Bebas Neue, sans-serif", fontSize: 120, lineHeight: 1 }}>404</h1>
        <h2 className="mt-4" style={{ color: "var(--snow)", fontFamily: "Bebas Neue, sans-serif", fontSize: 28 }}>
          Page Not Found
        </h2>
        <p className="mt-3" style={{ color: "var(--fog)", fontFamily: "Manrope, sans-serif", fontSize: 14 }}>
          The page you're looking for doesn't exist.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center px-10 py-4 uppercase"
            style={{
              backgroundColor: "var(--amber)",
              color: "var(--ink)",
              borderRadius: 0,
              fontFamily: "Manrope, sans-serif",
              fontSize: 12,
              letterSpacing: "0.16em",
              fontWeight: 700,
            }}
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Train With Nagz — 1-on-1 Fat Loss Coaching for Working Professionals" },
      { name: "description", content: "1-on-1 fat loss coaching built around your actual schedule. For working professionals in India tired of starting over." },
      { name: "author", content: "Train With Nagz" },
      { property: "og:title", content: "Train With Nagz — 1-on-1 Fat Loss Coaching" },
      { property: "og:description", content: "Fat loss coaching for people with a real life." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@trainwithnagz" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Manrope:wght@300;400;500;600;700;800&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
