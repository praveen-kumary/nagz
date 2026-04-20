import { createFileRoute } from "@tanstack/react-router";
import { EyebrowLabel } from "../components/EyebrowLabel";
import { GoldButton } from "../components/Buttons";
import { Section, FadeUp } from "../components/Section";
import { ImagePlaceholder } from "../components/ImagePlaceholder";
import { motion } from "framer-motion";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Nagz — Coach for Working Professionals | Train With Nagz" },
      { name: "description", content: "Not a fitness influencer. A coach who builds plans around real schedules, real stress, and real life." },
      { property: "og:title", content: "About Nagz — Train With Nagz" },
      { property: "og:description", content: "Exercise science, yoga therapy, nutrition. A small-intake coach for people tired of starting over." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-36 pb-20 md:pt-44 md:pb-28" style={{ backgroundColor: "#0F0F0F" }}>
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
          <FadeUp>
            <EyebrowLabel variant="gold">About Nagz</EyebrowLabel>
            <h1 className="mt-6 font-extrabold text-white leading-[1.02]" style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.5rem, 5.5vw, 3.75rem)" }}>
              I Coach Working Professionals<br />Who Are Tired of<br /><span style={{ color: "#F0A500" }}>Starting Over.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed" style={{ color: "#F0EBE1", fontFamily: "DM Sans, sans-serif" }}>
              Not a fitness influencer. Not a generic online coach. Someone who understands that your schedule is real, your stress is real, and your plan needs to account for both.
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <ImagePlaceholder id="IMG-04" description="Full body portrait, Nagz relaxed stance, dark clean bg, warm but serious" aspect="3/4" />
          </FadeUp>
        </div>
      </section>

      {/* STORY */}
      <Section bg="white">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16">
          <FadeUp>
            <EyebrowLabel variant="blue">The Story</EyebrowLabel>
            <h2 className="mt-5 font-bold leading-[1.05]" style={{ color: "#141414", fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Why I Do This.
            </h2>
          </FadeUp>
          <div className="lg:border-l lg:pl-12" style={{ borderColor: "#F0A500" }}>
            {[
              "I kept seeing the same thing — people doing everything they were told, following programmes for a few weeks, then falling off because life got in the way. Not because they were lazy. Because the programme was never designed for a person with a full-time job, a family, and actual stress.",
              "My background covers exercise science, yoga therapy, and nutrition coaching. But what shapes how I coach is simpler: I build plans around real life, not ideal conditions.",
              "Train With Nagz is deliberately small. I don't take on hundreds of clients. I take on people I can genuinely help — and I stay involved every step of the way until we get there.",
            ].map((p, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <p className="mb-6 text-[17px] leading-relaxed" style={{ color: "#3a3a3a", fontFamily: "DM Sans, sans-serif" }}>{p}</p>
              </FadeUp>
            ))}
            <FadeUp delay={0.4} className="mt-8">
              <ImagePlaceholder id="IMG-05" description="Candid Nagz at desk reviewing notes, coaching mode, warm side light" aspect="16/9" tone="amber" />
            </FadeUp>
          </div>
        </div>
      </Section>

      {/* PHILOSOPHY */}
      <Section bg="dark">
        <FadeUp className="text-center max-w-3xl mx-auto">
          <EyebrowLabel variant="gold">How I Work</EyebrowLabel>
          <h2 className="mt-5 font-extrabold text-white leading-[1.05]" style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.2rem, 4vw, 3.25rem)" }}>
            No Templates. No Guesswork.<br />Just a Plan That Fits You.
          </h2>
        </FadeUp>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            { icon: "✓", t: "I Keep It Simple", b: "Complicated plans don't survive a busy week. Everything I build is as simple as possible while still being effective." },
            { icon: "↻", t: "I Adjust Every Week", b: "Check-ins aren't tick-boxes. I look at your numbers, your feedback, what's working — and change whatever needs changing. Immediately." },
            { icon: "◉", t: "I Look at the Whole Picture", b: "Sleep, stress, energy — these affect results more than most coaches realise. My yoga therapy background means we actually address this." },
          ].map((c, i) => (
            <FadeUp key={c.t} delay={i * 0.1}>
              <motion.div whileHover={{ y: -4 }} className="p-7 h-full" style={{ backgroundColor: "#1A1A1A", borderRadius: 12, borderTop: "2px solid #F0A500" }}>
                <div className="flex items-center justify-center w-12 h-12 text-2xl" style={{ color: "#F0A500", border: "1px solid #F0A500", borderRadius: "50%" }}>
                  {c.icon}
                </div>
                <h3 className="mt-5 text-xl font-bold text-white" style={{ fontFamily: "Syne, sans-serif" }}>{c.t}</h3>
                <p className="mt-3 leading-relaxed" style={{ color: "#F0EBE1", fontFamily: "DM Sans, sans-serif" }}>{c.b}</p>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* CREDENTIALS */}
      <Section bg="white">
        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-16">
          <FadeUp>
            <EyebrowLabel variant="blue">Background</EyebrowLabel>
            <h2 className="mt-5 font-bold leading-[1.05]" style={{ color: "#141414", fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              What I'm Trained In.
            </h2>
          </FadeUp>
          <div className="space-y-6">
            {[
              { t: "Certified Personal Trainer", b: "Accredited qualification in training programme design and delivery." },
              { t: "Yoga Therapy Practitioner", b: "Applied to recovery, stress management, and hormonal health in clients." },
              { t: "Nutrition & TDEE Coach", b: "Evidence-based nutrition strategy. No fad diets, no guesswork." },
              { t: "12-Week Coaching System", b: "Structured, tracked, and adjusted throughout the full programme." },
            ].map((b, i) => (
              <FadeUp key={b.t} delay={i * 0.08}>
                <div className="pl-5" style={{ borderLeft: "3px solid #1E6FD9" }}>
                  <h3 className="text-lg font-bold" style={{ color: "#141414", fontFamily: "Syne, sans-serif" }}>{b.t}</h3>
                  <p className="mt-2" style={{ color: "#3a3a3a", fontFamily: "DM Sans, sans-serif" }}>{b.b}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section bg="dark" className="text-center">
        <FadeUp className="max-w-3xl mx-auto">
          <EyebrowLabel variant="gold">Let's Talk</EyebrowLabel>
          <h2 className="mt-6 font-extrabold text-white leading-[1.05]" style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2.2rem, 4vw, 3.25rem)" }}>
            If This Sounds Like<br />What You've Been Looking For —<br />
            <span style={{ color: "#F0A500", fontSize: "0.7em" }}>Let's find out in 20 minutes.</span>
          </h2>
          <div className="mt-10">
            <GoldButton to="/landing" size="lg">Book a Free Call →</GoldButton>
          </div>
        </FadeUp>
      </Section>
    </>
  );
}
