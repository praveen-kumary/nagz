import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { EyebrowLabel } from "../components/EyebrowLabel";
import { GoldButton, OutlineGoldButton } from "../components/Buttons";
import { Section, FadeUp } from "../components/Section";
import { ImagePlaceholder, BeforeAfterPlaceholder } from "../components/ImagePlaceholder";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Train With Nagz — 1-on-1 Fat Loss Coaching for Working Professionals" },
      { name: "description", content: "1-on-1 fat loss coaching built around your actual schedule — not some ideal version of your life. For working professionals in India." },
      { property: "og:title", content: "Train With Nagz — 1-on-1 Fat Loss Coaching" },
      { property: "og:description", content: "Fat loss coaching for people with a real life. Built around full-time jobs, real stress, and real schedules." },
    ],
  }),
  component: HomePage,
});

const TONE_DARK = { bgClass: "", textColor: "#F0EBE1" };

function TrustStrip() {
  const items = ["1-on-1 Coaching", "No Crash Diets", "Built For Busy Schedules", "12-Week System"];
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-10 text-[0.7rem] uppercase tracking-[0.18em]" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>
      {items.map((it, i) => (
        <span key={it} className="flex items-center gap-3">
          <span style={{ color: "#F0A500" }}>—</span>
          <span>{it}</span>
          {i === items.length - 1 && <span style={{ color: "#F0A500" }}>—</span>}
        </span>
      ))}
    </div>
  );
}

function HomePage() {
  return (
    <>
      {/* SECTION 1 — HERO */}
      <section className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28" style={{ backgroundColor: "#0F0F0F" }}>
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(240,165,0,0.06), transparent 60%)" }}
        />
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center relative">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <EyebrowLabel variant="gold">For Working Professionals</EyebrowLabel>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-extrabold text-white leading-[1.02]"
              style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.5rem, 6vw, 4rem)" }}
            >
              You're Busy, Stressed,<br />And the Weight<br />
              <span style={{ color: "#F0A500" }}>Won't Move.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-7 max-w-xl text-lg font-light leading-relaxed"
              style={{ color: "#F0EBE1", fontFamily: "DM Sans, sans-serif" }}
            >
              1-on-1 fat loss coaching built around your actual schedule — not some ideal version of your life.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <GoldButton to="/landing">Book Your Free Call →</GoldButton>
              <OutlineGoldButton to="/transformations">See Transformations →</OutlineGoldButton>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.6 }}>
              <TrustStrip />
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <ImagePlaceholder
              id="IMG-01"
              description="Nagz full body, dark studio, direct eye contact, dark clothing, moody lighting"
              aspect="3/4"
            />
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — PROBLEM */}
      <Section bg="white">
        <FadeUp className="text-center max-w-3xl mx-auto">
          <EyebrowLabel variant="blue">Sound Familiar?</EyebrowLabel>
          <h2 className="mt-5 font-bold leading-[1.05]" style={{ color: "#141414", fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            You're Not Failing.<br />The Plan Was Never Built for You.
          </h2>
        </FadeUp>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            { tag: "The Trap", title: "No Time, No Results", body: "A programme that needs 2 hours at the gym every day was never going to fit a 10-hour work day. You needed something designed for a real schedule." },
            { tag: "The Confusion", title: "You've Tried Everything", body: "Keto. Intermittent fasting. YouTube workouts. They all worked for 3 weeks. The problem isn't discipline — it's that none of it was built to survive your actual life." },
            { tag: "The Real Cost", title: "Eating Fine, Nothing Changes", body: "This is the most frustrating one. You're not eating terribly. You're active enough. But the scale hasn't moved in months. Something in the system is off." },
          ].map((c, i) => (
            <FadeUp key={c.tag} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className="group h-full p-7 relative transition-shadow"
                style={{ backgroundColor: "#F7F5F2", border: "1px solid #E5E0D8", borderRadius: 12 }}
              >
                <div className="absolute top-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ height: 2, backgroundColor: "#F0A500", borderRadius: "12px 12px 0 0" }} />
                <span className="inline-block text-[0.65rem] uppercase tracking-[0.18em] font-semibold px-2.5 py-1" style={{ color: "#1E6FD9", backgroundColor: "rgba(30,111,217,0.08)", fontFamily: "Syne, sans-serif" }}>
                  {c.tag}
                </span>
                <h3 className="mt-5 text-2xl font-bold" style={{ color: "#141414", fontFamily: "Syne, sans-serif" }}>{c.title}</h3>
                <p className="mt-4 leading-relaxed" style={{ color: "#3a3a3a", fontFamily: "DM Sans, sans-serif" }}>{c.body}</p>
              </motion.div>
            </FadeUp>
          ))}
        </div>

        <FadeUp className="text-center mt-12">
          <p className="italic" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>
            This is exactly what the coaching is designed to fix.
          </p>
        </FadeUp>
      </Section>

      {/* SECTION 3 — METHOD */}
      <Section bg="dark">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20">
          <FadeUp>
            <EyebrowLabel variant="gold">How It Works</EyebrowLabel>
            <h2 className="mt-5 font-extrabold text-white leading-[1.05]" style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.2rem, 4vw, 3.25rem)" }}>
              A Plan That Actually<br />Fits Around <span style={{ color: "#F0A500" }}>Your Life.</span>
            </h2>
            <p className="mt-7 max-w-md text-base leading-relaxed" style={{ color: "#F0EBE1", fontFamily: "DM Sans, sans-serif" }}>
              Not a PDF you download and forget. A real coaching relationship — weekly check-ins, real adjustments, and someone in your corner the whole time.
            </p>
          </FadeUp>

          <div className="space-y-10">
            {[
              { n: "01", t: "Nutrition That Makes Sense", b: "Calculated around your body, your goals, your lifestyle. You eat real food. No meal plans you'll abandon in week two." },
              { n: "02", t: "Training You'll Actually Do", b: "Full gym or 30 minutes and dumbbells — the programme is built around what you have and what fits in your day." },
              { n: "03", t: "Sleep and Stress — Actually Addressed", b: "High cortisol and broken sleep silently destroy fat loss. Most coaches ignore this. We don't. Yoga therapy principles are built into the method." },
              { n: "04", t: "Weekly Check-ins That Mean Something", b: "Every week we review what's working and change what isn't. You're not left alone with a plan hoping for the best." },
            ].map((b, i) => (
              <FadeUp key={b.n} delay={i * 0.08}>
                <div className="flex gap-5">
                  <div className="font-extrabold leading-none" style={{ color: "#F0A500", opacity: 0.3, fontFamily: "Syne, sans-serif", fontSize: "3.5rem" }}>
                    {b.n}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white" style={{ fontFamily: "Syne, sans-serif" }}>{b.t}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "#F0EBE1", fontFamily: "DM Sans, sans-serif" }}>{b.b}</p>
                    <div className="mt-5" style={{ height: 1, backgroundColor: "#F0A500", opacity: 0.4 }} />
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </Section>

      {/* SECTION 4 — WHO IT'S FOR */}
      <Section bg="white">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-start">
          <FadeUp>
            <ImagePlaceholder id="IMG-02" description="Candid professional, work clothes, on phone or laptop, busy but capable" aspect="4/5" tone="amber" />
          </FadeUp>
          <FadeUp delay={0.1}>
            <EyebrowLabel variant="blue">Is This You?</EyebrowLabel>
            <h2 className="mt-5 font-bold leading-[1.05]" style={{ color: "#141414", fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Made For People<br />Who Have a Lot Going On.
            </h2>

            <div className="mt-10 grid sm:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-lg" style={{ color: "#F0A500", fontFamily: "Syne, sans-serif" }}>This is you ✓</h3>
                <ul className="mt-4 space-y-3" style={{ color: "#141414", fontFamily: "DM Sans, sans-serif" }}>
                  {[
                    "You work full time and time is genuinely tight",
                    "You've started and stopped programmes more than once",
                    "You're not chasing a six-pack — you want to feel good again",
                    "You want a plan that fits your life, not the other way around",
                    "You're ready to commit to something that actually works",
                  ].map((s) => (
                    <li key={s} className="flex gap-3 text-[15px] leading-relaxed">
                      <span style={{ color: "#F0A500" }}>✓</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg" style={{ color: "#888880", fontFamily: "Syne, sans-serif" }}>This isn't for you ✗</h3>
                <ul className="mt-4 space-y-3" style={{ color: "#3a3a3a", fontFamily: "DM Sans, sans-serif" }}>
                  {[
                    "You want a generic plan you could Google for free",
                    "You're not willing to change anything about your routine",
                    "You expect results in 2 weeks",
                    "You want hype, not a real coach",
                  ].map((s) => (
                    <li key={s} className="flex gap-3 text-[15px] leading-relaxed">
                      <span style={{ color: "#888880" }}>✗</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12 text-center sm:text-left">
              <p className="italic mb-5" style={{ color: "#3a3a3a", fontFamily: "DM Sans, sans-serif" }}>
                If the left column sounds like you — let's talk.
              </p>
              <GoldButton to="/landing">Book a Free Call →</GoldButton>
            </div>
          </FadeUp>
        </div>
      </Section>

      {/* SECTION 5 — RESULTS */}
      <Section bg="dark">
        <FadeUp className="text-center max-w-3xl mx-auto">
          <EyebrowLabel variant="gold">Client Results</EyebrowLabel>
          <h2 className="mt-5 font-extrabold text-white leading-[1.05]" style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.2rem, 4vw, 3.25rem)" }}>
            Real People. Real Jobs.<br /><span style={{ color: "#F0A500" }}>Real Results.</span>
          </h2>
          <p className="mt-6" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>
            Working professionals with full schedules and a history of falling off programmes. Here's what happened when the plan finally fit their life.
          </p>
        </FadeUp>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            { name: "Rahul, 34", job: "Senior Manager, Bengaluru", city: "Bengaluru", result: "Lost 11kg", quote: "I work 60-hour weeks. Nagz built everything around that. It actually worked." },
            { name: "Priya, 31", job: "Startup Founder, Mumbai", city: "Mumbai", result: "Lost 7.5kg", quote: "First time a plan was actually mine. 7.5kg gone and I have energy again." },
            { name: "Arjun, 38", job: "Finance Director, Hyderabad", city: "Hyderabad", result: "Lost 9kg", quote: "Weekly adjustments made everything different. That's what I'd been missing for years." },
          ].map((c, i) => (
            <FadeUp key={c.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4, borderColor: "#F0A500" }}
                className="p-1 h-full transition-colors"
                style={{ backgroundColor: "#1A1A1A", border: "1px solid #2A2A2A", borderRadius: 12 }}
              >
                <BeforeAfterPlaceholder name={c.name.split(",")[0]} city={c.city} result={c.result} />
                <div className="p-6">
                  <div className="text-3xl font-extrabold" style={{ color: "#F0A500", fontFamily: "Syne, sans-serif" }}>{c.result}</div>
                  <div className="mt-2 text-white" style={{ fontFamily: "DM Sans, sans-serif" }}>{c.name} — {c.job}</div>
                  <span className="inline-block mt-3 text-[0.65rem] uppercase tracking-[0.16em] px-3 py-1 rounded-full" style={{ backgroundColor: "rgba(30,111,217,0.15)", color: "#7AB0F5", fontFamily: "Syne, sans-serif" }}>
                    12 Weeks · 1-on-1
                  </span>
                  <p className="mt-4 italic text-sm leading-relaxed" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>"{c.quote}"</p>
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>

        <FadeUp className="text-center mt-12">
          <Link to="/transformations" className="inline-flex items-center gap-2 font-semibold uppercase tracking-wider text-sm" style={{ color: "#F0A500", fontFamily: "DM Sans, sans-serif" }}>
            See All Transformations →
          </Link>
        </FadeUp>
      </Section>

      {/* SECTION 6 — ABOUT SNAPSHOT */}
      <Section bg="white">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
          <FadeUp>
            <EyebrowLabel variant="blue">Your Coach</EyebrowLabel>
            <h2 className="mt-5 font-bold leading-[1.05]" style={{ color: "#141414", fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Someone Who Gets<br />What Your Life Actually Looks Like.
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed" style={{ color: "#3a3a3a", fontFamily: "DM Sans, sans-serif" }}>
              Nagendra isn't selling a lifestyle. He's a coach with a background in exercise science, nutrition, and yoga therapy — and his entire approach is built around making it work for people who have a real life outside the gym. He keeps intake small on purpose. Every client works with Nagz directly.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {["Certified Personal Trainer", "Yoga Therapy Practitioner", "Nutrition & TDEE Coach"].map((c) => (
                <span key={c} className="px-4 py-2 text-xs rounded-full font-medium" style={{ backgroundColor: "rgba(30,111,217,0.08)", color: "#1E6FD9", fontFamily: "DM Sans, sans-serif" }}>
                  {c}
                </span>
              ))}
            </div>
            <Link to="/about" className="inline-flex items-center gap-2 mt-8 font-semibold text-sm uppercase tracking-wider" style={{ color: "#F0A500", fontFamily: "DM Sans, sans-serif" }}>
              Read the Full Story →
            </Link>
          </FadeUp>
          <FadeUp delay={0.1}>
            <ImagePlaceholder id="IMG-03" description="Close-up portrait Nagz, warm light, slight smile, trustworthy" aspect="4/5" tone="light" />
          </FadeUp>
        </div>
      </Section>

      {/* SECTION 7 — FINAL CTA */}
      <section className="relative py-28 md:py-36 overflow-hidden" style={{ backgroundColor: "#0F0F0F" }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(circle at center, rgba(240,165,0,0.05), transparent 60%)" }}
        />
        <div className="mx-auto max-w-4xl px-6 text-center relative">
          <FadeUp>
            <EyebrowLabel variant="gold">Get Started</EyebrowLabel>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="mt-6 font-extrabold text-white leading-[1.05]" style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.4rem, 5vw, 3.75rem)" }}>
              One Free Call.<br />No Pressure. Just an<br /><span style={{ color: "#F0A500" }}>Honest Conversation.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="mt-7 text-lg" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>
              We'll talk about where you are, what you've tried, and what's actually in the way. 20 minutes. Free. If it's not the right fit, we'll tell you that too.
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <div className="mt-10">
              <GoldButton to="/landing" size="lg">Book Your Free Call →</GoldButton>
            </div>
            <p className="mt-6 text-sm" style={{ color: "#888880", fontFamily: "DM Sans, sans-serif" }}>
              Spots are limited each month. Nagz works with a small number of clients at a time.
            </p>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
