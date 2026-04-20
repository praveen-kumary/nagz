import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { EyebrowLabel } from "../components/EyebrowLabel";
import { GoldButton } from "../components/Buttons";
import { Section, FadeUp } from "../components/Section";
import { ImagePlaceholder } from "../components/ImagePlaceholder";

export const Route = createFileRoute("/landing")({
  head: () => ({
    meta: [
      { title: "Book Your Free 20-Min Call — Train With Nagz" },
      { name: "description", content: "12-week 1-on-1 coaching for busy professionals. Claim your free 20-minute call. No pressure, no pitch — just clarity." },
      { property: "og:title", content: "Book Your Free 20-Min Call — Train With Nagz" },
      { property: "og:description", content: "Still blaming your schedule for the weight? Let's talk." },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <>
      {/* Bare logo header */}
      <header className="fixed top-0 left-0 right-0 z-50 py-5" style={{ backgroundColor: "rgba(10,10,10,0.85)", backdropFilter: "blur(14px)", borderBottom: "1px solid #2A2A2A" }}>
        <div className="mx-auto max-w-7xl px-6">
          <Link to="/" className="flex items-baseline gap-1.5" style={{ fontFamily: "Syne, sans-serif" }}>
            <span className="text-white font-medium text-lg">Train With</span>
            <span className="font-extrabold text-lg" style={{ color: "#F0A500" }}>Nagz</span>
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="pt-36 pb-20 md:pt-44 md:pb-28" style={{ backgroundColor: "#0F0F0F" }}>
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
          <FadeUp>
            <EyebrowLabel variant="gold">1-on-1 Fat Loss Coaching</EyebrowLabel>
            <h1 className="mt-6 font-extrabold text-white leading-[1.02]" style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.5rem, 6vw, 4rem)" }}>
              Still Blaming Your Schedule<br /><span style={{ color: "#F0A500" }}>For the Weight?</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed" style={{ color: "#F0EBE1", fontFamily: "DM Sans, sans-serif" }}>
              12-week 1-on-1 coaching designed specifically for busy professionals who are done starting over.
            </p>
            <div className="mt-9">
              <GoldButton href="#lead-form" size="lg">Claim Your Free 20-Min Call →</GoldButton>
            </div>
            <p className="mt-5 text-sm" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>
              No sales pitch. No pressure. Just clarity on what's actually blocking your results.
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <ImagePlaceholder id="IMG-07" description="Nagz direct eye contact, slight forward lean, arms crossed, dark bg, sharp face" aspect="3/4" />
          </FadeUp>
        </div>
      </section>

      {/* HOOK */}
      <Section bg="white">
        <FadeUp className="text-center max-w-4xl mx-auto">
          <h2 className="font-bold leading-[1.05]" style={{ color: "#141414", fontFamily: "Syne, sans-serif", fontSize: "clamp(2.2rem, 4.2vw, 3.25rem)" }}>
            You Don't Have a Motivation Problem.<br />You Have a Method Problem.
          </h2>
          <p className="mt-7 text-lg leading-relaxed" style={{ color: "#3a3a3a", fontFamily: "DM Sans, sans-serif" }}>
            Working professionals across India have lost 7–12kg in 12 weeks with this system. Not with 2-hour gym sessions. Not with extreme diets. With a plan built around a full-time job and a real life — adjusted every week until it works.
          </p>
        </FadeUp>

        <div className="mt-12 max-w-2xl mx-auto space-y-5">
          {[
            "A programme built around your schedule — not someone else's",
            "Direct 1-on-1 access to your coach — not a group chat you'll stop opening",
            "Results that last — because the system changes habits, not just weight",
          ].map((s, i) => (
            <FadeUp key={s} delay={i * 0.1}>
              <div className="flex items-start gap-4">
                <span className="mt-2 inline-block w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: "#F0A500" }} />
                <p className="text-[17px] font-medium" style={{ color: "#141414", fontFamily: "DM Sans, sans-serif" }}>{s}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* SOCIAL PROOF */}
      <Section bg="dark">
        <FadeUp className="text-center">
          <EyebrowLabel variant="gold">What Clients Say</EyebrowLabel>
        </FadeUp>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {[
            { q: "11kg in 12 weeks. I have a 60-hour work week. Nagz made it fit.", n: "Rahul", j: "Senior Manager, Bengaluru" },
            { q: "Three years of failing. Twelve weeks of this. Done.", n: "Priya", j: "Startup Founder, Mumbai" },
            { q: "The weekly adjustments are what no other coach ever did. That's the difference.", n: "Arjun", j: "Finance Director, Hyderabad" },
          ].map((c, i) => (
            <FadeUp key={c.n} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className="relative p-7 h-full overflow-hidden"
                style={{ backgroundColor: "#1A1A1A", borderLeft: "3px solid #F0A500", borderRadius: 12 }}
              >
                <span className="absolute top-2 left-4 leading-none" style={{ color: "#F0A500", opacity: 0.15, fontFamily: "Syne, sans-serif", fontSize: "5rem", fontWeight: 800 }}>
                  "
                </span>
                <p className="relative italic text-[17px] leading-relaxed" style={{ color: "#F0EBE1", fontFamily: "DM Sans, sans-serif" }}>
                  {c.q}
                </p>
                <div className="mt-6">
                  <div className="font-bold" style={{ color: "#F0A500", fontFamily: "Syne, sans-serif" }}>{c.n}</div>
                  <div className="text-sm" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>{c.j}</div>
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* URGENCY */}
      <Section bg="white" className="text-center">
        <FadeUp className="max-w-3xl mx-auto">
          <EyebrowLabel variant="blue">Limited Spots</EyebrowLabel>
          <h2 className="mt-6 font-bold leading-[1.05]" style={{ color: "#141414", fontFamily: "Syne, sans-serif", fontSize: "clamp(1.9rem, 3.6vw, 2.75rem)" }}>
            Spots Are Limited — Intentionally.
          </h2>
          <p className="mt-6 text-lg leading-relaxed" style={{ color: "#3a3a3a", fontFamily: "DM Sans, sans-serif" }}>
            Coaching intake is capped every month so every client gets real attention. Not a ticket system. Nagz personally works with each client — which means when spots are gone, they're gone.
          </p>
          <div className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-full" style={{ backgroundColor: "#0F0F0F" }}>
            <span className="inline-block w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "#F0A500" }} />
            <span className="text-sm" style={{ color: "#F0EBE1", fontFamily: "DM Sans, sans-serif" }}>
              Currently accepting new clients for this month
            </span>
          </div>
        </FadeUp>
      </Section>

      {/* LEAD FORM */}
      <section id="lead-form" className="py-24 md:py-32" style={{ backgroundColor: "#0F0F0F" }}>
        <div className="mx-auto max-w-2xl px-6">
          <FadeUp className="text-center">
            <EyebrowLabel variant="gold">Book Your Free Call</EyebrowLabel>
            <h2 className="mt-6 font-extrabold text-white leading-[1.02]" style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.2rem, 4.5vw, 3rem)" }}>
              Book Your Free<br />20-Minute Call.
            </h2>
            <p className="mt-6" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>
              Fill in your details. Nagz or his team will reach out within 24 hours to schedule your call. No obligation. No pitch.
            </p>
          </FadeUp>

          <FadeUp delay={0.15} className="mt-12">
            <LeadForm />
          </FadeUp>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="py-8" style={{ backgroundColor: "#0A0A0A" }}>
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-center text-xs uppercase tracking-[0.18em] flex flex-wrap items-center justify-center gap-x-4 gap-y-2" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>
            <span>Certified Personal Trainer</span>
            <span style={{ color: "#F0A500" }}>•</span>
            <span>Yoga Therapy Practitioner</span>
            <span style={{ color: "#F0A500" }}>•</span>
            <span>12-Week Proven System</span>
            <span style={{ color: "#F0A500" }}>•</span>
            <span>Real Clients, Real Results</span>
          </p>
        </div>
      </section>
    </>
  );
}

function LeadForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-10 text-center"
        style={{ backgroundColor: "#1A1A1A", border: "1px solid #F0A500", borderRadius: 8 }}
      >
        <div className="text-5xl mb-4" style={{ color: "#F0A500" }}>✓</div>
        <p className="text-xl font-semibold" style={{ color: "#F0A500", fontFamily: "Syne, sans-serif" }}>
          We've got your details. Expect a message from Nagz within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-5"
    >
      {[
        { id: "name", label: "Full Name", type: "text", required: true },
        { id: "phone", label: "WhatsApp Number", type: "tel", required: true },
        { id: "city", label: "City", type: "text", required: true },
      ].map((f) => (
        <div key={f.id}>
          <label htmlFor={f.id} className="block text-xs uppercase tracking-[0.16em] mb-2" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>
            {f.label}
          </label>
          <input
            id={f.id}
            type={f.type}
            required={f.required}
            className="w-full px-4 py-3.5 outline-none transition-colors"
            style={{ backgroundColor: "#1A1A1A", border: "1px solid #2A2A2A", borderRadius: 8, color: "#FFFFFF", fontFamily: "DM Sans, sans-serif" }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "#F0A500")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "#2A2A2A")}
          />
        </div>
      ))}

      <div>
        <label htmlFor="challenge" className="block text-xs uppercase tracking-[0.16em] mb-2" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>
          Biggest Challenge?
        </label>
        <select
          id="challenge"
          required
          defaultValue=""
          className="w-full px-4 py-3.5 outline-none transition-colors"
          style={{ backgroundColor: "#1A1A1A", border: "1px solid #2A2A2A", borderRadius: 8, color: "#FFFFFF", fontFamily: "DM Sans, sans-serif" }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "#F0A500")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "#2A2A2A")}
        >
          <option value="" disabled>Select one…</option>
          <option>Can't lose weight despite eating okay</option>
          <option>No time to train consistently</option>
          <option>Keep falling off every programme</option>
          <option>Not sure where to start</option>
        </select>
      </div>

      <motion.button
        type="submit"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-4 font-semibold uppercase tracking-wider mt-3"
        style={{ backgroundColor: "#F0A500", color: "#0A0A0A", borderRadius: 0, fontFamily: "DM Sans, sans-serif" }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#FFBF47")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#F0A500")}
      >
        Book My Free Call →
      </motion.button>

      <p className="flex items-center justify-center gap-2 text-xs mt-4" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        Your details are private. We don't spam. We don't share data. Ever.
      </p>
    </form>
  );
}
