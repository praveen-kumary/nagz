import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Lock, Check, ChevronDown } from "lucide-react";
import { EyebrowLabel } from "../components/EyebrowLabel";
import { AmberButton } from "../components/Buttons";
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

const display = "Bebas Neue, sans-serif";
const body = "Manrope, sans-serif";

function LandingPage() {
  return (
    <>
      {/* Bare logo header */}
      <header
        className="fixed top-0 left-0 right-0 z-50 py-5"
        style={{ backgroundColor: "var(--ink)", borderBottom: "1px solid var(--ink-4)" }}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <Link to="/" className="flex items-baseline" style={{ fontFamily: body }}>
            <span style={{ color: "var(--snow)", fontWeight: 700, fontSize: 14, letterSpacing: "0.12em" }}>
              TRAIN WITH&nbsp;
            </span>
            <span style={{ color: "var(--amber)", fontWeight: 800, fontSize: 14, letterSpacing: "0.12em" }}>
              NAGZ
            </span>
          </Link>
        </div>
      </header>

      {/* S1 — HERO */}
      <section className="pt-32 md:pt-40 pb-20 md:pb-28" style={{ backgroundColor: "var(--ink)" }}>
        <div className="mx-auto max-w-7xl px-6 md:px-12 grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">
          <FadeUp>
            <EyebrowLabel variant="amber">1-on-1 Fat Loss Coaching</EyebrowLabel>
            <h1 className="mt-6" style={{ fontFamily: display, fontSize: "clamp(64px, 9vw, 110px)", lineHeight: 0.95, color: "var(--snow)" }}>
              STILL BLAMING<br />YOUR SCHEDULE<br /><span style={{ color: "var(--amber)" }}>FOR THE WEIGHT?</span>
            </h1>
            <p className="mt-7 max-w-xl" style={{ color: "var(--fog)", fontFamily: body, fontWeight: 300, fontSize: 18, lineHeight: 1.7 }}>
              12-week 1-on-1 coaching designed specifically for busy professionals who are done starting over.
            </p>
            <div className="mt-10">
              <AmberButton href="#lead-form" size="lg">Claim Your Free 20-Min Call</AmberButton>
            </div>
            <p className="mt-5" style={{ color: "var(--fog-2)", fontFamily: body, fontWeight: 300, fontSize: 13 }}>
              No sales pitch. No pressure. Just clarity on what's actually blocking your results.
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <ImagePlaceholder
              id="IMG-07"
              description="Nagz direct eye contact, straight to camera, slight forward lean, dark background, high contrast, sharp on face — must feel like direct eye contact"
              height="640px"
            />
          </FadeUp>
        </div>
      </section>

      {/* S2 — HOOK */}
      <Section bg="chalk">
        <FadeUp className="text-center max-w-[680px] mx-auto">
          <h2 style={{ fontFamily: display, fontSize: "clamp(48px, 7vw, 72px)", lineHeight: 0.95, color: "var(--ink)" }}>
            YOU DON'T HAVE A<br />MOTIVATION PROBLEM.<br />YOU HAVE A METHOD PROBLEM.
          </h2>
          <p className="mt-6" style={{ color: "var(--fog)", fontFamily: body, fontWeight: 400, fontSize: 17, lineHeight: 1.7 }}>
            Professionals across India — managers, founders, directors — have lost 7–12kg in 12 weeks with this system. Not with 2-hour gym sessions. Not with extreme diets. With a plan built around a full-time job and a real life — adjusted every week until it works.
          </p>
        </FadeUp>

        <div className="mt-12 max-w-[680px] mx-auto space-y-4">
          {[
            "A programme built around your schedule — not someone else's",
            "Direct 1-on-1 with your coach — not a group chat you'll mute",
            "Results that last — because habits change, not just weight",
          ].map((s, i) => (
            <FadeUp key={s} delay={i * 0.1}>
              <div className="flex items-start gap-4">
                <span
                  className="mt-2 inline-block rounded-full flex-shrink-0"
                  style={{ width: 8, height: 8, backgroundColor: "var(--amber)" }}
                />
                <p style={{ color: "var(--ink-2)", fontFamily: body, fontWeight: 500, fontSize: 17 }}>{s}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* S3 — PROOF */}
      <Section bg="ink-2">
        <FadeUp className="text-center">
          <EyebrowLabel variant="amber">What Clients Say</EyebrowLabel>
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
                transition={{ duration: 0.25 }}
                className="relative p-9 h-full overflow-hidden"
                style={{
                  backgroundColor: "var(--ink-3)",
                  borderLeft: "3px solid var(--amber)",
                  borderRadius: 0,
                }}
              >
                <span
                  className="absolute top-3 left-5 leading-none pointer-events-none"
                  style={{ color: "var(--amber)", opacity: 0.1, fontFamily: display, fontSize: 100 }}
                >
                  "
                </span>
                <p className="relative italic" style={{ color: "var(--snow)", fontFamily: body, fontWeight: 300, fontSize: 18, lineHeight: 1.7 }}>
                  {c.q}
                </p>
                <div className="mt-6">
                  <div style={{ color: "var(--amber)", fontFamily: body, fontWeight: 700, fontSize: 13, letterSpacing: "0.05em" }}>
                    — {c.n}
                  </div>
                  <div style={{ color: "var(--fog)", fontFamily: body, fontWeight: 400, fontSize: 13 }}>{c.j}</div>
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* S4 — URGENCY */}
      <Section bg="chalk" className="text-center">
        <FadeUp className="max-w-[600px] mx-auto">
          <EyebrowLabel variant="cobalt">Limited Availability</EyebrowLabel>
          <h2 className="mt-6" style={{ fontFamily: display, fontSize: "clamp(48px, 6vw, 64px)", lineHeight: 0.95, color: "var(--ink)" }}>
            SPOTS ARE LIMITED.<br />INTENTIONALLY.
          </h2>
          <p className="mt-6" style={{ color: "var(--fog)", fontFamily: body, fontWeight: 400, fontSize: 17, lineHeight: 1.7 }}>
            Coaching intake is capped every month so every client gets real attention. When spots fill up, they fill up. There's no waitlist.
          </p>
          <div
            className="mt-8 inline-flex items-center gap-2.5"
            style={{
              backgroundColor: "rgba(232,147,10,0.08)",
              border: "1px solid rgba(232,147,10,0.2)",
              color: "var(--amber)",
              padding: "10px 20px",
              borderRadius: 100,
              fontFamily: body,
              fontWeight: 600,
              fontSize: 13,
            }}
          >
            <span
              className="pulse-dot inline-block rounded-full"
              style={{ width: 8, height: 8, backgroundColor: "var(--amber)" }}
            />
            Currently accepting new clients this month
          </div>
        </FadeUp>
      </Section>

      {/* S5 — LEAD FORM */}
      <section id="lead-form" style={{ backgroundColor: "var(--ink)", padding: "120px 24px" }}>
        <div className="mx-auto max-w-[580px]">
          <FadeUp className="text-center">
            <EyebrowLabel variant="amber">Book Your Free Call</EyebrowLabel>
            <h2 className="mt-6" style={{ fontFamily: display, fontSize: "clamp(48px, 6vw, 64px)", lineHeight: 0.95, color: "var(--snow)" }}>
              BOOK YOUR FREE<br />20-MINUTE CALL.
            </h2>
            <p className="mt-6" style={{ color: "var(--fog)", fontFamily: body, fontWeight: 300, fontSize: 16, lineHeight: 1.7 }}>
              Fill in below. We'll reach out within 24 hours to schedule your call. No obligation. No pitch.
            </p>
          </FadeUp>

          <FadeUp delay={0.15} className="mt-12">
            <LeadForm />
          </FadeUp>
        </div>
      </section>

      {/* S6 — TRUST BAR */}
      <section style={{ backgroundColor: "#0A0A0A", borderTop: "1px solid var(--amber)", padding: "28px 24px" }}>
        <div className="mx-auto max-w-7xl">
          <p
            className="text-center uppercase flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
            style={{ color: "var(--fog-2)", fontFamily: body, fontWeight: 500, fontSize: 12, letterSpacing: "0.16em" }}
          >
            <span>Certified Personal Trainer</span>
            <span style={{ color: "var(--amber)" }}>·</span>
            <span>Yoga Therapy Practitioner</span>
            <span style={{ color: "var(--amber)" }}>·</span>
            <span>12-Week Proven System</span>
            <span style={{ color: "var(--amber)" }}>·</span>
            <span>Real Clients</span>
            <span style={{ color: "var(--amber)" }}>·</span>
            <span>Real Results</span>
          </p>
        </div>
      </section>
    </>
  );
}

function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-12 text-center"
        style={{ backgroundColor: "var(--ink-3)", border: "1px solid var(--amber)", borderRadius: 0 }}
      >
        <div className="inline-flex items-center justify-center mb-5" style={{ width: 64, height: 64, border: "2px solid var(--amber)", borderRadius: "50%" }}>
          <Check size={32} style={{ color: "var(--amber)" }} />
        </div>
        <h3 style={{ fontFamily: display, fontSize: 48, color: "var(--amber)", lineHeight: 1 }}>WE'VE GOT YOU.</h3>
        <p className="mt-4" style={{ color: "var(--snow)", fontFamily: body, fontWeight: 300, fontSize: 16, lineHeight: 1.7 }}>
          Expect a message from Nagz within 24 hours to schedule your call.
        </p>
      </motion.div>
    );
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    backgroundColor: "var(--ink-3)",
    border: "1px solid var(--ink-4)",
    color: "var(--snow)",
    fontFamily: "Manrope, sans-serif",
    fontSize: 15,
    fontWeight: 400,
    padding: "14px 18px",
    borderRadius: 0,
    outline: "none",
    transition: "border-color 0.15s, box-shadow 0.15s",
  };
  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "Manrope, sans-serif",
    fontWeight: 700,
    fontSize: 11,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "var(--fog)",
    marginBottom: 8,
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "var(--amber)";
    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(232,147,10,0.1)";
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "var(--ink-4)";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
          setLoading(false);
          setSubmitted(true);
        }, 700);
      }}
      className="space-y-5"
    >
      {[
        { id: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
        { id: "phone", label: "WhatsApp Number", type: "tel", placeholder: "+91 00000 00000" },
        { id: "city", label: "Your City", type: "text", placeholder: "e.g. Bengaluru" },
      ].map((f) => (
        <div key={f.id}>
          <label htmlFor={f.id} style={labelStyle}>{f.label}</label>
          <input
            id={f.id}
            type={f.type}
            placeholder={f.placeholder}
            required
            style={inputStyle}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        </div>
      ))}

      <div>
        <label htmlFor="challenge" style={labelStyle}>Biggest Challenge Right Now</label>
        <div className="relative">
          <select
            id="challenge"
            required
            defaultValue=""
            style={{ ...inputStyle, appearance: "none", paddingRight: 44 }}
            onFocus={handleFocus}
            onBlur={handleBlur}
          >
            <option value="" disabled>Choose one —</option>
            <option>Can't lose weight despite eating okay</option>
            <option>No time to train consistently</option>
            <option>Keep falling off every programme</option>
            <option>Not sure where to even start</option>
          </select>
          <ChevronDown
            size={18}
            style={{ color: "var(--amber)", position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
          />
        </div>
      </div>

      <motion.button
        type="submit"
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.99 }}
        disabled={loading}
        className="w-full uppercase mt-3"
        style={{
          padding: "18px",
          backgroundColor: "var(--amber)",
          color: "var(--ink)",
          fontFamily: body,
          fontWeight: 800,
          fontSize: 13,
          letterSpacing: "0.2em",
          borderRadius: 0,
          border: "none",
          cursor: loading ? "wait" : "pointer",
          transition: "background-color 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--amber-2)")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--amber)")}
      >
        {loading ? "Sending..." : "Book My Free Call →"}
      </motion.button>

      <p
        className="flex items-center justify-center gap-2 mt-4"
        style={{ color: "var(--fog-2)", fontFamily: body, fontWeight: 400, fontSize: 12 }}
      >
        <Lock size={12} />
        Your details are private. We don't spam. We don't share data.
      </p>
    </form>
  );
}
