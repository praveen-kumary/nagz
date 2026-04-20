import { createFileRoute } from "@tanstack/react-router";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { EyebrowLabel } from "../components/EyebrowLabel";
import { AmberButton } from "../components/Buttons";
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

const display = "Bebas Neue, sans-serif";
const body = "Manrope, sans-serif";

const clients = [
  { name: "Rahul, 34", role: "Senior Manager", city: "Bengaluru", result: "LOST 11KG", quote: "I work 60-hour weeks. Nagz built everything around that. I didn't change my life — I just finally had a plan that worked within it.", note: "Still maintaining at 8 months" },
  { name: "Priya, 31", role: "Startup Founder", city: "Mumbai", result: "LOST 7.5KG", quote: "Three years of trying different things. Twelve weeks of this. The difference was that the plan was actually mine, not a template with my name on it.", note: "12 Weeks" },
  { name: "Arjun, 38", role: "Finance Director", city: "Hyderabad", result: "LOST 9KG", quote: "I'd never had a coach who looked at my check-in data and actually changed the plan based on it. That's what I'd been missing for years.", note: "Extended to second cycle" },
  { name: "Meera, 29", role: "HR Lead", city: "Pune", result: "LOST 6KG", quote: "Nagz figured out in week 1 that my sleep and stress were the real problem. No one had ever actually looked at that before.", note: "12 Weeks" },
];

function CountUp({ value }: { value: string }) {
  const match = value.match(/^([\d.]+)(.*)$/);
  const num = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => (Number.isInteger(num) ? Math.round(v).toString() : v.toFixed(1)));

  useEffect(() => {
    if (inView && match) {
      const controls = animate(mv, num, { duration: 1.4, ease: [0.22, 1, 0.36, 1] });
      return () => controls.stop();
    }
  }, [inView, mv, num, match]);

  if (!match) return <>{value}</>;

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

function TransformationCard({ c, light }: { c: typeof clients[number]; light: boolean }) {
  const cardBg = light ? "var(--chalk-2)" : "var(--ink-3)";
  const cardBorder = light ? "var(--chalk-3)" : "var(--ink-4)";
  const titleColor = light ? "var(--ink)" : "var(--snow)";
  const quoteColor = light ? "var(--fog-2)" : "var(--fog)";
  const tagBg = light ? "rgba(27,95,212,0.08)" : "rgba(27,95,212,0.1)";

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="h-full"
      style={{
        backgroundColor: cardBg,
        border: `1px solid ${cardBorder}`,
        borderRadius: 0,
        overflow: "hidden",
      }}
    >
      <BeforeAfterPlaceholder name={c.name.split(",")[0]} city={c.city} result={c.result} />
      <div className="p-8">
        <div style={{ fontFamily: display, fontSize: 56, color: "var(--amber)", lineHeight: 1 }}>{c.result}</div>
        <div className="mt-2" style={{ fontFamily: body, fontWeight: 700, fontSize: 16, color: titleColor }}>
          {c.name} — {c.role}
        </div>
        <span
          className="inline-block mt-3 uppercase"
          style={{
            backgroundColor: tagBg,
            color: "var(--cobalt)",
            border: "1px solid rgba(27,95,212,0.2)",
            fontFamily: body,
            fontSize: 10,
            letterSpacing: "0.14em",
            fontWeight: 700,
            padding: "4px 12px",
            borderRadius: 100,
          }}
        >
          {c.city} · 12 Weeks
        </span>
        <p
          className="mt-5 italic"
          style={{
            fontFamily: body,
            fontWeight: 300,
            fontSize: 15,
            color: quoteColor,
            lineHeight: 1.75,
            borderLeft: `2px solid ${cardBorder}`,
            paddingLeft: 16,
          }}
        >
          {c.quote}
        </p>
        <p className="mt-4 uppercase" style={{ fontFamily: body, fontSize: 11, letterSpacing: "0.16em", color: "var(--fog)", fontWeight: 500 }}>
          {c.note}
        </p>
      </div>
    </motion.article>
  );
}

function TransformationsPage() {
  return (
    <>
      {/* S1 — HERO */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-20 text-center" style={{ backgroundColor: "var(--ink)" }}>
        <div className="mx-auto max-w-4xl px-6">
          <FadeUp>
            <EyebrowLabel variant="amber">Client Results</EyebrowLabel>
            <h1 className="mt-6" style={{ fontFamily: display, fontSize: "clamp(56px, 9vw, 110px)", lineHeight: 0.95, color: "var(--snow)" }}>
              WHAT 12 WEEKS<br />LOOKS LIKE WHEN THE<br /><span style={{ color: "var(--amber)" }}>PLAN FITS YOUR LIFE.</span>
            </h1>
            <p className="mt-7 mx-auto max-w-2xl" style={{ color: "var(--fog)", fontFamily: body, fontWeight: 300, fontSize: 18, lineHeight: 1.7 }}>
              Working professionals with full-time jobs, real stress, and a history of falling off programmes. Not people who made fitness their full-time focus.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* S2 — CARDS, alternating bg per row */}
      {[0, 2].map((rowStart) => {
        const isDark = rowStart === 0;
        return (
          <section key={rowStart} style={{ backgroundColor: isDark ? "var(--ink-2)" : "var(--chalk)" }} className="py-16 md:py-24 px-6 md:px-20">
            <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-6">
              {clients.slice(rowStart, rowStart + 2).map((c, i) => (
                <FadeUp key={c.name} delay={i * 0.1}>
                  <TransformationCard c={c} light={!isDark} />
                </FadeUp>
              ))}
            </div>
          </section>
        );
      })}

      {/* S3 — STATS */}
      <Section bg="ink">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 md:gap-y-0 relative">
          {[
            { v: "7–12KG", label: "Average fat lost per 12-week cycle", isCount: false },
            { v: "3", suffix: "X", label: "Max training sessions most clients do per week", isCount: true },
            { v: "WEEK 1", label: "When most clients feel the first real shift", isCount: false },
            { v: "HIGH", label: "Percentage who extend to a second cycle", isCount: false },
          ].map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.1} className="relative text-center px-4">
              <div style={{ fontFamily: display, fontSize: "clamp(56px, 9vw, 96px)", color: "var(--amber)", lineHeight: 1 }}>
                {s.isCount ? <><CountUp value={s.v} />{s.suffix}</> : s.v}
              </div>
              <p className="mt-4 uppercase" style={{ fontFamily: body, fontWeight: 500, fontSize: 13, letterSpacing: "0.14em", color: "var(--fog)" }}>
                {s.label}
              </p>
              {i < 3 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-16 w-px" style={{ backgroundColor: "var(--amber)", opacity: 0.4 }} />
              )}
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* S4 — CTA */}
      <Section bg="chalk" className="text-center">
        <FadeUp className="max-w-3xl mx-auto">
          <EyebrowLabel variant="cobalt">Your Turn</EyebrowLabel>
          <h2 className="mt-6" style={{ fontFamily: display, fontSize: "clamp(48px, 7vw, 72px)", lineHeight: 0.95, color: "var(--ink)" }}>
            EVERY ONE OF THESE<br />CLIENTS WAS EXACTLY<br />WHERE YOU ARE NOW.
          </h2>
          <p className="mt-7 mx-auto max-w-2xl" style={{ color: "var(--fog)", fontFamily: body, fontWeight: 400, fontSize: 18, lineHeight: 1.7 }}>
            Skeptical. Busy. Had tried other things. One conversation made the difference. Let's have yours.
          </p>
          <div className="mt-10">
            <AmberButton to="/landing" size="lg">Book Your Free Call</AmberButton>
          </div>
        </FadeUp>
      </Section>
    </>
  );
}
