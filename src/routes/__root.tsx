import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4" style={{ backgroundColor: "#0F0F0F" }}>
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-extrabold" style={{ color: "#F0A500", fontFamily: "Syne, sans-serif" }}>404</h1>
        <h2 className="mt-4 text-xl font-semibold text-white" style={{ fontFamily: "Syne, sans-serif" }}>Page not found</h2>
        <p className="mt-2 text-sm" style={{ color: "#888880" }}>
          The page you're looking for doesn't exist.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold uppercase tracking-wider"
            style={{ backgroundColor: "#F0A500", color: "#0A0A0A", borderRadius: 0 }}
          >
            Go home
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
        href: "https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap",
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
