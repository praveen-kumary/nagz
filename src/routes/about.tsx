import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle, RefreshCw, User } from "lucide-react";
import { EyebrowLabel } from "../components/EyebrowLabel";
import { AmberButton } from "../components/Buttons";
import { Section, FadeUp } from "../components/Section";
import { ImagePlaceholder } from "../components/ImagePlaceholder";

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

const display = "Bebas Neue, sans-serif";
const body = "Manrope, sans-serif";

function AboutPage() {
  return (
    <>
      {/* S1 — HERO */}
      <section className="pt-32 md:pt-40 pb-20 md:pb-28" style={{ backgroundColor: "var(--ink)" }}>
        <div className="mx-auto max-w-7xl px-6 md:px-12 grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">
          <FadeUp>
            <EyebrowLabel variant="amber">About Nagz</EyebrowLabel>
            <h1 className="mt-6" style={{ fontFamily: display, fontSize: "clamp(56px, 8vw, 96px)", lineHeight: 0.95, color: "var(--snow)" }}>
              I COACH WORKING<br />PROFESSIONALS WHO ARE<br /><span style={{ color: "var(--amber)" }}>TIRED OF STARTING OVER.</span>
            </h1>
            <p className="mt-7 max-w-xl" style={{ color: "var(--fog)", fontFamily: body, fontWeight: 300, fontSize: 18, lineHeight: 1.7 }}>
              Not a fitness influencer. Not a generic online coach. Someone who understands that your schedule is real, your stress is real — and your plan needs to account for both.
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <ImagePlaceholder
              id="IMG-04"
              description="Nagz full body, dark clean background, relaxed stance, dark clothing, warm but serious — someone who'll be straight with you"
              height="640px"
            />
          </FadeUp>
        </div>
      </section>

      {/* S2 — STORY */}
      <Section bg="chalk">
        <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-12 lg:gap-16">
          <FadeUp>
            <EyebrowLabel variant="cobalt">The Story</EyebrowLabel>
            <h2 className="mt-6" style={{ fontFamily: display, fontSize: "clamp(48px, 6vw, 64px)", lineHeight: 0.95, color: "var(--ink)" }}>
              WHY I DO THIS.
            </h2>
          </FadeUp>
          <div className="lg:border-l lg:pl-12" style={{ borderColor: "var(--amber)", borderLeftWidth: 2 }}>
            {[
              "I kept seeing the same thing — people doing everything they were told, following programmes for a few weeks, then falling off because life got in the way. Not because they were lazy. Because the programme was never designed for a person with a full-time job, a family, and actual stress.",
              "My background covers exercise science, yoga therapy, and nutrition coaching. But the thing that actually shapes how I coach is simpler: I build plans around real life, not ideal conditions. Whatever you have — in terms of time, equipment, and energy — is what we work with.",
              "Train With Nagz is deliberately small. I don't take on hundreds of clients. I take on people I can genuinely help — and I stay directly involved every step of the way until we actually get there.",
            ].map((p, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <p className="mb-7" style={{ color: "var(--fog)", fontFamily: body, fontWeight: 400, fontSize: 17, lineHeight: 1.75 }}>
                  {p}
                </p>
              </FadeUp>
            ))}
            <FadeUp delay={0.4} className="mt-8">
              <ImagePlaceholder
                id="IMG-05"
                description="Candid Nagz at desk reviewing notes, coaching mode, warm side light"
                height="320px"
                tone="chalk"
              />
            </FadeUp>
          </div>
        </div>
      </Section>

      {/* S3 — PHILOSOPHY */}
      <Section bg="ink-2">
        <FadeUp className="text-center max-w-3xl mx-auto">
          <EyebrowLabel variant="amber">How I Work</EyebrowLabel>
          <h2 className="mt-6" style={{ fontFamily: display, fontSize: "clamp(48px, 7vw, 72px)", lineHeight: 0.95, color: "var(--snow)" }}>
            NO TEMPLATES.<br />NO GUESSWORK.<br /><span style={{ color: "var(--amber)" }}>JUST A PLAN THAT FITS YOU.</span>
          </h2>
        </FadeUp>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            { Icon: CheckCircle, t: "I Keep It Simple", b: "Complicated plans don't survive a busy week. Everything is as simple as possible while still working. You'll know exactly what to do, when, and why." },
            { Icon: RefreshCw, t: "I Adjust Every Week", b: "Check-ins aren't morale boosts. I look at your numbers and your feedback — and change whatever needs changing. Immediately. The plan evolves with you, not against you." },
            { Icon: User, t: "I Look at the Whole Picture", b: "Sleep, stress, and cortisol affect your results more than most people realise. My yoga therapy background means we actually address these things — instead of ignoring them and wondering why the diet isn't working." },
          ].map((c, i) => (
            <FadeUp key={c.t} delay={i * 0.1}>
              <div
                className="p-9 h-full"
                style={{
                  backgroundColor: "var(--ink-3)",
                  borderTop: "2px solid var(--amber)",
                  borderRadius: 0,
                }}
              >
                <c.Icon size={24} style={{ color: "var(--amber)" }} />
                <h3 className="mt-5" style={{ fontFamily: body, fontWeight: 700, fontSize: 18, color: "var(--snow)" }}>
                  {c.t}
                </h3>
                <p className="mt-3" style={{ fontFamily: body, fontWeight: 400, fontSize: 15, color: "var(--fog)", lineHeight: 1.7 }}>
                  {c.b}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* S4 — CREDENTIALS */}
      <Section bg="chalk">
        <div className="grid lg:grid-cols-[0.7fr_1.3fr] gap-12 lg:gap-16">
          <FadeUp>
            <EyebrowLabel variant="cobalt">Background</EyebrowLabel>
            <h2 className="mt-6" style={{ fontFamily: display, fontSize: "clamp(48px, 6vw, 64px)", lineHeight: 0.95, color: "var(--ink)" }}>
              WHAT I'M TRAINED IN.
            </h2>
          </FadeUp>
          <div className="space-y-8">
            {[
              { t: "Certified Personal Trainer", b: "Qualified in training programme design and delivery. Every session and every week is purpose-built." },
              { t: "Yoga Therapy Practitioner", b: "Applied to recovery, stress management, and hormonal health. This is where most coaching programmes fall short." },
              { t: "Nutrition & TDEE Coach", b: "Evidence-based nutrition strategy only. No fad diets, no elimination protocols, no pseudoscience." },
              { t: "12-Week Coaching System", b: "A structured, tracked, and weekly-adjusted programme with a defined start and measurable finish." },
            ].map((b, i) => (
              <FadeUp key={b.t} delay={i * 0.08}>
                <div style={{ borderLeft: "3px solid var(--cobalt)", paddingLeft: 24 }}>
                  <h3 style={{ fontFamily: body, fontWeight: 700, fontSize: 17, color: "var(--ink)" }}>{b.t}</h3>
                  <p className="mt-1.5" style={{ fontFamily: body, fontWeight: 400, fontSize: 15, color: "var(--fog)", lineHeight: 1.7 }}>
                    {b.b}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </Section>

      {/* S5 — CTA */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "var(--ink)", padding: "140px 24px" }}>
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(232,147,10,0.05) 0%, transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-[720px] text-center">
          <FadeUp>
            <EyebrowLabel variant="amber">Let's Talk</EyebrowLabel>
            <h2 className="mt-6" style={{ fontFamily: display, fontSize: "clamp(48px, 7vw, 80px)", lineHeight: 0.95, color: "var(--snow)" }}>
              IF THIS SOUNDS LIKE<br />WHAT YOU'VE BEEN<br />LOOKING FOR —
            </h2>
            <p className="mt-4" style={{ fontFamily: display, fontSize: "clamp(28px, 4vw, 40px)", color: "var(--amber)", lineHeight: 1 }}>
              Let's find out in 20 minutes.
            </p>
            <div className="mt-10">
              <AmberButton to="/landing" size="lg">Book a Free Call</AmberButton>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
