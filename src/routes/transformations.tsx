import { createFileRoute } from "@tanstack/react-router";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { EyebrowLabel } from "../components/EyebrowLabel";
import { GoldButton } from "../components/Buttons";
import { Section, FadeUp } from "../components/Section";
import { BeforeAfterPlaceholder } from "../components/ImagePlaceholder";

export const Route = createFileRoute("/transformations")({
  head: () => ({
    meta: [
      { title: "Client Transformations — 7-12kg in 12 Weeks | Train With Nagz" },
      { name: "description", content: "Real working professionals. Real results. See what 12 weeks of 1-on-1 coaching looks like when the plan fits your life." },
      { property: "og:title", content: "Client Transformations — Train With Nagz" },
      { property: "og:description", content: "Working professionals who lost 7–12kg in 12 weeks with 1-on-1 coaching." },
    ],
  }),
  component: TransformationsPage,
});

const clients = [
  { name: "Rahul, 34", job: "Senior Manager, Bengaluru", city: "Bengaluru", result: "Lost 11kg", quote: "I work 60-hour weeks. Nagz built everything around that. I didn't change my life — I just finally had a plan that worked within it.", note: "Still maintaining at 8 months" },
  { name: "Priya, 31", job: "Startup Founder, Mumbai", city: "Mumbai", result: "Lost 7.5kg", quote: "Three years of trying different things. Twelve weeks of this. The difference was that the plan was actually mine.", note: "12 weeks" },
  { name: "Arjun, 38", job: "Finance Director, Hyderabad", city: "Hyderabad", result: "Lost 9kg", quote: "I'd never had a coach who looked at my check-in data and actually changed the plan. That's what made the difference.", note: "Extended to second cycle" },
  { name: "Meera, 29", job: "Product Lead, Pune", city: "Pune", result: "Lost 6kg", quote: "Nagz figured out in week 1 that my sleep and stress were the real problem. No one had ever looked at that before.", note: "12 weeks" },
];

function CountUp({ value }: { value: string }) {
  // Parse leading numeric portion if present
  const match = value.match(/^([\d.]+)(.*)$/);
  if (!match) return <>{value}</>;
  const num = parseFloat(match[1]);
  const suffix = match[2];
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => (Number.isInteger(num) ? Math.round(v).toString() : v.toFixed(1)));

  useEffect(() => {
    if (inView) {
      const controls = animate(mv, num, { duration: 1.4, ease: [0.22, 1, 0.36, 1] });
      return () => controls.stop();
    }
  }, [inView, mv, num]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

function TransformationsPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-36 pb-16 md:pt-44 md:pb-20 text-center" style={{ backgroundColor: "#0F0F0F" }}>
        <div className="mx-auto max-w-4xl px-6">
          <FadeUp>
            <EyebrowLabel variant="gold">Client Results</EyebrowLabel>
            <h1 className="mt-6 font-extrabold text-white leading-[1.02]" style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.5rem, 6vw, 4rem)" }}>
              What 12 Weeks Looks Like<br />
              <span style={{ color: "#F0A500" }}>When the Plan Fits Your Life.</span>
            </h1>
            <p className="mt-7 text-lg" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>
              Working professionals with full-time jobs, real stress, and a history of falling off programmes. Not people who had the luxury of making fitness their whole focus.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* CARDS — alternating bg per row */}
      {[0, 2].map((rowStart) => {
        const isDark = rowStart === 0;
        const bg = isDark ? "#0F0F0F" : "#FFFFFF";
        const titleColor = isDark ? "#FFFFFF" : "#141414";
        const cardBg = isDark ? "#1A1A1A" : "#F7F5F2";
        const cardBorder = isDark ? "#2A2A2A" : "#E5E0D8";
        const quoteColor = isDark ? "#888880" : "#3a3a3a";
        return (
          <section key={rowStart} style={{ backgroundColor: bg }} className="py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-8">
              {clients.slice(rowStart, rowStart + 2).map((c, i) => (
                <FadeUp key={c.name} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="p-1 h-full transition-shadow"
                    style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}`, borderRadius: 16, boxShadow: isDark ? "none" : "0 4px 24px rgba(0,0,0,0.06)" }}
                  >
                    <BeforeAfterPlaceholder name={c.name.split(",")[0]} city={c.city} result={c.result} />
                    <div className="p-7">
                      <div className="font-extrabold leading-none" style={{ color: "#F0A500", fontFamily: "Syne, sans-serif", fontSize: "2.5rem" }}>
                        {c.result}
                      </div>
                      <div className="mt-3 text-lg font-medium" style={{ color: titleColor, fontFamily: "DM Sans, sans-serif" }}>
                        {c.name} — {c.job}
                      </div>
                      <span className="inline-block mt-3 text-[0.65rem] uppercase tracking-[0.16em] px-3 py-1 rounded-full" style={{ backgroundColor: "rgba(30,111,217,0.15)", color: isDark ? "#7AB0F5" : "#1E6FD9", fontFamily: "Syne, sans-serif" }}>
                        12 Weeks · 1-on-1 Coaching
                      </span>
                      <p className="mt-5 italic leading-relaxed" style={{ color: quoteColor, fontFamily: "DM Sans, sans-serif" }}>
                        "{c.quote}"
                      </p>
                      <p className="mt-4 text-xs uppercase tracking-[0.14em]" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>
                        {c.city} · {c.note}
                      </p>
                    </div>
                  </motion.div>
                </FadeUp>
              ))}
            </div>
          </section>
        );
      })}

      {/* STATS */}
      <Section bg="dark">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 md:gap-y-0 relative">
          {[
            { v: "7–12kg", label: "Average fat lost per cycle", isCount: false },
            { v: "3", suffix: "x", label: "Max weekly training sessions", isCount: true },
            { v: "Week 1", label: "When most clients feel the first shift", isCount: false },
            { v: "Most", label: "Clients who extend to a second cycle", isCount: false },
          ].map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.1} className="relative text-center px-4">
              <div className="font-extrabold leading-none" style={{ color: "#F0A500", fontFamily: "Syne, sans-serif", fontSize: "clamp(2.75rem, 6vw, 4.5rem)" }}>
                {s.isCount ? <><CountUp value={s.v} />{s.suffix}</> : s.v}
              </div>
              <p className="mt-4 text-sm uppercase tracking-[0.14em]" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>
                {s.label}
              </p>
              {i < 3 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-16 w-px" style={{ backgroundColor: "#F0A500", opacity: 0.4 }} />
              )}
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section bg="white" className="text-center">
        <FadeUp className="max-w-3xl mx-auto">
          <EyebrowLabel variant="blue">Your Turn</EyebrowLabel>
          <h2 className="mt-6 font-bold leading-[1.05]" style={{ color: "#141414", fontFamily: "Syne, sans-serif", fontSize: "clamp(2.2rem, 4vw, 3.25rem)" }}>
            Every One of These Clients<br />Was Exactly Where You Are Now.
          </h2>
          <p className="mt-6 text-lg" style={{ color: "#3a3a3a", fontFamily: "DM Sans, sans-serif" }}>
            Skeptical. Busy. Had tried other things. One conversation made the difference. Let's have yours.
          </p>
          <div className="mt-10">
            <GoldButton to="/landing" size="lg">Book Your Free Call →</GoldButton>
          </div>
        </FadeUp>
      </Section>
    </>
  );
}
