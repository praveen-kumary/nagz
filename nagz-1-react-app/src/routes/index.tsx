import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { EyebrowLabel } from "../components/EyebrowLabel";
import { AmberButton, OutlineAmberButton } from "../components/Buttons";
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

const display = "Bebas Neue, sans-serif";
const body = "Manrope, sans-serif";

function HomePage() {
  return (
    <>
      {/* S1 — HERO */}
      <section className="relative overflow-hidden pt-32 md:pt-40 pb-16 md:pb-24" style={{ backgroundColor: "var(--ink)", minHeight: "100vh" }}>
        <div
          aria-hidden
          className="absolute pointer-events-none"
          style={{
            right: "-10%",
            top: "20%",
            width: 600,
            height: 600,
            background: "radial-gradient(circle, rgba(232,147,10,0.06) 0%, transparent 70%)",
            zIndex: 0,
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 md:px-12 grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <EyebrowLabel variant="amber">For Working Professionals</EyebrowLabel>
            </motion.div>
            <h1
              className="mt-7"
              style={{
                fontFamily: display,
                fontSize: "clamp(64px, 9vw, 120px)",
                lineHeight: 0.95,
                color: "var(--snow)",
              }}
            >
              {["YOU'RE BUSY,", "STRESSED,", "AND THE WEIGHT"].map((line, i) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  style={{ display: "block" }}
                >
                  {line}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: "block", color: "var(--amber)" }}
              >
                WON'T MOVE.
              </motion.span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 max-w-[480px]"
              style={{ color: "var(--fog)", fontFamily: body, fontWeight: 300, fontSize: 18, lineHeight: 1.7 }}
            >
              1-on-1 fat loss coaching built around your actual schedule — not some ideal version of your life.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <AmberButton to="/landing">Book Your Free Call</AmberButton>
              <OutlineAmberButton to="/transformations">See Transformations</OutlineAmberButton>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 uppercase"
              style={{ color: "var(--fog-2)", fontFamily: body, fontSize: 11, letterSpacing: "0.14em", fontWeight: 500 }}
            >
              {["1-on-1 Coaching", "No Crash Diets", "Fits Your Schedule", "12-Week System"].map((it) => (
                <span key={it} className="flex items-center gap-3">
                  <span style={{ color: "var(--amber)" }}>·</span>
                  {it}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
            style={{ borderLeft: "1px solid var(--ink-4)" }}
          >
            <ImagePlaceholder
              id="IMG-01"
              description="Nagz full body portrait — dark studio, direct eye contact, dark clothing, confident stance, NOT flexing, moody dramatic lighting"
              height="80vh"
            />
          </motion.div>
        </div>
      </section>

      {/* S2 — PROBLEM */}
      <Section bg="chalk">
        <FadeUp className="text-center max-w-[640px] mx-auto">
          <EyebrowLabel variant="cobalt">Sound Familiar?</EyebrowLabel>
          <h2 className="mt-6" style={{ fontFamily: display, fontSize: "clamp(48px, 7vw, 72px)", lineHeight: 0.95, color: "var(--ink)" }}>
            YOU'RE NOT FAILING.<br />THE PLAN WAS NEVER<br />BUILT FOR YOU.
          </h2>
          <p className="mt-5" style={{ color: "var(--fog)", fontFamily: body, fontWeight: 300, fontSize: 18 }}>
            Here's what's actually going on.
          </p>
        </FadeUp>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            { tag: "THE TRAP", title: "No Time, No Results", body: "A programme that needs 2 hours at the gym every day was never going to survive a 10-hour work day. You needed something designed for a real schedule — not an ideal one." },
            { tag: "THE NOISE", title: "You've Tried Everything", body: "Keto. Intermittent fasting. YouTube workouts. Calorie counting. They each worked for about 3 weeks. The problem isn't discipline — it's that none of it was sustainable within your actual life." },
            { tag: "THE REAL COST", title: "Eating Fine, Nothing Moves", body: "You're not eating terribly. You're reasonably active. But the scale hasn't moved in months and you're running low on energy by 3pm. Something in the system is off — and you need someone to find it." },
          ].map((c, i) => (
            <FadeUp key={c.tag} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="group h-full p-10"
                style={{
                  backgroundColor: "var(--chalk-2)",
                  borderTop: "3px solid var(--cobalt)",
                  borderRadius: 0,
                  transition: "border-color 0.25s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderTopColor = "var(--amber)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderTopColor = "var(--cobalt)")}
              >
                <span
                  className="inline-block uppercase"
                  style={{
                    backgroundColor: "rgba(27,95,212,0.08)",
                    color: "var(--cobalt)",
                    border: "1px solid rgba(27,95,212,0.2)",
                    fontFamily: body,
                    fontSize: 10,
                    letterSpacing: "0.18em",
                    fontWeight: 700,
                    padding: "6px 14px",
                    borderRadius: 100,
                  }}
                >
                  {c.tag}
                </span>
                <h3 className="mt-5" style={{ fontFamily: body, fontWeight: 700, fontSize: 20, color: "var(--ink)" }}>
                  {c.title}
                </h3>
                <p className="mt-3" style={{ fontFamily: body, fontWeight: 400, fontSize: 15, color: "var(--fog)", lineHeight: 1.7 }}>
                  {c.body}
                </p>
              </motion.div>
            </FadeUp>
          ))}
        </div>

        <FadeUp className="text-center mt-12">
          <p className="italic" style={{ color: "var(--fog)", fontFamily: body, fontWeight: 300, fontSize: 17 }}>
            This is exactly what the coaching is built to fix.
          </p>
        </FadeUp>
      </Section>

      {/* S3 — METHOD */}
      <Section bg="ink-2">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14 lg:gap-20 items-start">
          <FadeUp>
            <EyebrowLabel variant="amber">The System</EyebrowLabel>
            <h2 className="mt-6" style={{ fontFamily: display, fontSize: "clamp(56px, 7vw, 80px)", lineHeight: 0.95, color: "var(--snow)" }}>
              A PLAN THAT<br />ACTUALLY FITS<br /><span style={{ color: "var(--amber)" }}>YOUR LIFE.</span>
            </h2>
            <p className="mt-7 max-w-[380px]" style={{ color: "var(--fog)", fontFamily: body, fontWeight: 300, fontSize: 17, lineHeight: 1.7 }}>
              Not a PDF you download and forget. A real coaching relationship — weekly check-ins, real adjustments, and someone in your corner the entire time.
            </p>
            <div className="mt-10">
              <ImagePlaceholder
                id="IMG-05"
                description="Nagz coaching at desk, reviewing notes, warm side lighting, candid not posed"
                height="280px"
              />
            </div>
          </FadeUp>

          <div>
            {[
              { n: "01", t: "Nutrition That Makes Sense", b: "Built around your TDEE, your food preferences, and your lifestyle. No meal plans ripped from the internet that you'll abandon in week two. You eat real food, in real portions, that actually fits your day." },
              { n: "02", t: "Training You'll Actually Do", b: "Full gym, home setup, or 30 minutes between back-to-back calls — the programme is engineered around what you actually have, not what's ideal on paper." },
              { n: "03", t: "Sleep and Stress — Actually Fixed", b: "High cortisol and poor sleep silently destroy fat loss results. Most coaches pretend this doesn't exist. Yoga therapy principles are integrated into the method from day one." },
              { n: "04", t: "Weekly Check-ins That Do Something", b: "Every week we review your data, your feedback, and what's shifted. Not a morale boost — a diagnostic review. Whatever isn't working gets changed. Immediately." },
            ].map((b, i, arr) => (
              <FadeUp key={b.n} delay={i * 0.1}>
                <div
                  className="flex gap-7 py-9"
                  style={{ borderBottom: i === arr.length - 1 ? "none" : "1px solid var(--ink-4)" }}
                >
                  <div style={{ fontFamily: display, fontSize: 56, color: "var(--amber)", opacity: 0.25, lineHeight: 1, minWidth: 60 }}>
                    {b.n}
                  </div>
                  <div className="flex-1">
                    <h3 style={{ fontFamily: body, fontWeight: 700, fontSize: 18, color: "var(--snow)" }}>{b.t}</h3>
                    <p className="mt-2" style={{ fontFamily: body, fontWeight: 400, fontSize: 15, color: "var(--fog)", lineHeight: 1.7 }}>
                      {b.b}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </Section>

      {/* S4 — WHO IT'S FOR */}
      <Section bg="chalk">
        <div className="grid lg:grid-cols-[0.7fr_1fr] gap-12 lg:gap-20 items-center">
          <FadeUp>
            <ImagePlaceholder
              id="IMG-02"
              description="Candid professional in work clothes — warm amber tones, on phone or at laptop, busy and capable energy, NOT a gym photo, real person not a model"
              height="600px"
              tone="chalk"
            />
          </FadeUp>
          <FadeUp delay={0.1}>
            <EyebrowLabel variant="cobalt">Is This You?</EyebrowLabel>
            <h2 className="mt-6" style={{ fontFamily: display, fontSize: "clamp(48px, 7vw, 72px)", lineHeight: 0.95, color: "var(--ink)" }}>
              MADE FOR PEOPLE<br />WHO HAVE A LOT<br />GOING ON.
            </h2>

            <div className="mt-12 grid sm:grid-cols-2 gap-10">
              <div>
                <h3 className="uppercase" style={{ fontFamily: body, fontWeight: 700, fontSize: 13, letterSpacing: "0.14em", color: "var(--amber)", marginBottom: 20 }}>
                  This is you
                </h3>
                <ul className="space-y-3.5">
                  {[
                    "You work full time and time is genuinely tight",
                    "You've started and stopped programmes more than once",
                    "You want to feel good again, not chase a six-pack",
                    "You need a plan that fits your life, not the other way",
                    "You're ready to properly commit to something real",
                  ].map((s) => (
                    <li key={s} className="flex gap-3" style={{ fontFamily: body, fontWeight: 400, fontSize: 15, color: "var(--ink-2)", lineHeight: 1.5 }}>
                      <Check size={16} style={{ color: "var(--amber)", flexShrink: 0, marginTop: 2 }} />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="uppercase" style={{ fontFamily: body, fontWeight: 700, fontSize: 13, letterSpacing: "0.14em", color: "var(--fog)", marginBottom: 20 }}>
                  This isn't for you
                </h3>
                <ul className="space-y-3.5">
                  {[
                    "You want a generic plan you could Google for free",
                    "You're not willing to change anything at all",
                    "You expect visible results in 2 weeks flat",
                    "You want hype and motivation, not real coaching",
                  ].map((s) => (
                    <li key={s} className="flex gap-3" style={{ fontFamily: body, fontWeight: 400, fontSize: 15, color: "var(--fog)", lineHeight: 1.5 }}>
                      <X size={16} style={{ color: "var(--fog)", flexShrink: 0, marginTop: 2 }} />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12">
              <p className="italic mb-5" style={{ color: "var(--fog)", fontFamily: body, fontWeight: 300, fontSize: 16 }}>
                If the left column sounds like you — let's talk.
              </p>
              <AmberButton to="/landing">Book a Free Call</AmberButton>
            </div>
          </FadeUp>
        </div>
      </Section>

      {/* S5 — RESULTS */}
      <Section bg="ink-2">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-8">
          <FadeUp>
            <h2 style={{ fontFamily: display, fontSize: "clamp(56px, 7vw, 80px)", lineHeight: 0.95, color: "var(--snow)" }}>
              REAL PEOPLE.<br />REAL JOBS.<br /><span style={{ color: "var(--amber)" }}>REAL RESULTS.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="max-w-[320px]" style={{ color: "var(--fog)", fontFamily: body, fontWeight: 300, fontSize: 16, lineHeight: 1.7 }}>
              Every one of these clients had a packed schedule and a history of falling off programmes. Here's what happened when the plan finally fit their life.
            </p>
          </FadeUp>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {[
            { name: "Rahul, 34", role: "Senior Manager", city: "Bengaluru", result: "LOST 11KG", quote: "I work 60-hour weeks. Nagz built everything around that. I didn't change my life — I just finally had a plan that worked within it." },
            { name: "Priya, 31", role: "Startup Founder", city: "Mumbai", result: "LOST 7.5KG", quote: "Three years of trying different things. Twelve weeks of this. The difference was that the plan was actually mine." },
            { name: "Arjun, 38", role: "Finance Director", city: "Hyderabad", result: "LOST 9KG", quote: "I'd never had a coach who looked at my check-in data and actually changed the plan. That's what made the difference." },
          ].map((c, i) => (
            <FadeUp key={c.name} delay={i * 0.12}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="h-full"
                style={{
                  backgroundColor: "var(--ink-3)",
                  border: "1px solid var(--ink-4)",
                  borderRadius: 0,
                  overflow: "hidden",
                  transition: "border-color 0.25s, transform 0.25s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--amber)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--ink-4)")}
              >
                <BeforeAfterPlaceholder name={c.name.split(",")[0]} city={c.city} result={c.result} />
                <div className="p-7">
                  <div style={{ fontFamily: display, fontSize: 48, color: "var(--amber)", lineHeight: 1 }}>{c.result}</div>
                  <div className="mt-2" style={{ fontFamily: body, fontWeight: 600, fontSize: 14, color: "var(--snow)" }}>
                    {c.name} — {c.role}
                  </div>
                  <span
                    className="inline-block mt-3 uppercase"
                    style={{
                      backgroundColor: "rgba(27,95,212,0.1)",
                      color: "var(--cobalt)",
                      border: "1px solid rgba(27,95,212,0.2)",
                      fontFamily: body,
                      fontSize: 10,
                      letterSpacing: "0.14em",
                      fontWeight: 700,
                      padding: "4px 10px",
                      borderRadius: 100,
                    }}
                  >
                    {c.city} · 12 Weeks
                  </span>
                  <p
                    className="mt-4 italic"
                    style={{
                      fontFamily: body,
                      fontWeight: 300,
                      fontSize: 14,
                      color: "var(--fog)",
                      lineHeight: 1.7,
                      borderLeft: "2px solid var(--ink-4)",
                      paddingLeft: 16,
                    }}
                  >
                    {c.quote}
                  </p>
                </div>
              </motion.article>
            </FadeUp>
          ))}
        </div>

        <FadeUp className="text-center mt-12">
          <Link
            to="/transformations"
            className="inline-flex items-center gap-2 uppercase"
            style={{ color: "var(--amber)", fontFamily: body, fontWeight: 700, fontSize: 13, letterSpacing: "0.14em" }}
          >
            See All Transformations →
          </Link>
        </FadeUp>
      </Section>

      {/* S6 — ABOUT SNAPSHOT */}
      <Section bg="chalk">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
          <FadeUp>
            <EyebrowLabel variant="cobalt">Your Coach</EyebrowLabel>
            <h2 className="mt-6" style={{ fontFamily: display, fontSize: "clamp(48px, 7vw, 72px)", lineHeight: 0.95, color: "var(--ink)" }}>
              SOMEONE WHO GETS<br />WHAT YOUR LIFE<br />ACTUALLY LOOKS LIKE.
            </h2>
            <div className="mt-7 max-w-[480px] space-y-5" style={{ color: "var(--fog)", fontFamily: body, fontWeight: 400, fontSize: 17, lineHeight: 1.75 }}>
              <p>
                Nagendra isn't selling a lifestyle. He's a coach with a background in exercise science, nutrition, and yoga therapy — and his entire approach is built around one thing: making it work for people who have a real life outside the gym.
              </p>
              <p>
                He keeps his intake deliberately small. Every client works directly with Nagz — not an assistant, not an automated programme. You get the coach, every time.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {["Certified Personal Trainer", "Yoga Therapy Practitioner", "Nutrition & TDEE Coach"].map((c) => (
                <span
                  key={c}
                  style={{
                    backgroundColor: "rgba(27,95,212,0.06)",
                    border: "1px solid rgba(27,95,212,0.2)",
                    color: "var(--cobalt)",
                    fontFamily: body,
                    fontWeight: 600,
                    fontSize: 12,
                    letterSpacing: "0.1em",
                    padding: "8px 18px",
                    borderRadius: 100,
                  }}
                >
                  {c}
                </span>
              ))}
            </div>
            <Link
              to="/about"
              className="inline-flex items-center mt-8 uppercase"
              style={{ color: "var(--amber)", fontFamily: body, fontWeight: 700, fontSize: 13, letterSpacing: "0.12em" }}
            >
              Read the Full Story →
            </Link>
          </FadeUp>
          <FadeUp delay={0.1}>
            <ImagePlaceholder
              id="IMG-03"
              description="Close-up portrait Nagz — warm natural light, direct eye contact, slight smile, trustworthy and grounded, clean neutral background, NOT a gym selfie"
              height="560px"
              tone="chalk"
            />
          </FadeUp>
        </div>
      </Section>

      {/* S7 — FINAL CTA */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "var(--ink)", padding: "140px 24px" }}>
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(232,147,10,0.05) 0%, transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-[720px] text-center">
          <FadeUp>
            <EyebrowLabel variant="amber">Get Started</EyebrowLabel>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="mt-6" style={{ fontFamily: display, fontSize: "clamp(64px, 9vw, 110px)", lineHeight: 0.95, color: "var(--snow)" }}>
              ONE FREE CALL.<br />NO PRESSURE.<br />JUST AN HONEST<br /><span style={{ color: "var(--amber)" }}>CONVERSATION.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="mt-7 mx-auto max-w-[500px]" style={{ color: "var(--fog)", fontFamily: body, fontWeight: 300, fontSize: 18, lineHeight: 1.7 }}>
              We'll talk about where you are, what you've tried, and what's actually getting in the way. 20 minutes. Free. If it's not the right fit, we'll tell you that too.
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <div className="mt-10">
              <AmberButton to="/landing" size="lg">Book Your Free Call</AmberButton>
            </div>
            <p className="mt-5" style={{ color: "var(--fog-2)", fontFamily: body, fontWeight: 400, fontSize: 13 }}>
              Spots are limited each month. Nagz works with a small number of clients at a time.
            </p>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
