import Link from "next/link";
import { Section } from "@/components/site";
import { defaultBrand } from "@/lib/branding";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="panel alert-glow overflow-hidden p-6">
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-ember">Live Simulation Platform</p>
        <h1 className="text-4xl font-bold leading-tight">Would you survive if disaster hit in the next 5 minutes?</h1>
        <p className="mt-3 max-w-2xl text-frost/80">{defaultBrand.tagline}</p>
        <div className="mt-5 flex gap-3">
          <Link href="/play" className="rounded-xl bg-ember px-5 py-3 font-semibold">Play Free Simulation</Link>
          <Link href="/how-it-works" className="rounded-xl border border-white/20 px-5 py-3">Test Your Survival Instincts</Link>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <Section title="How it works">
          <ol className="space-y-2 text-frost/80">
            <li>Select scenario → receive live narrative alerts.</li>
            <li>Choose actions before timer expires.</li>
            <li>Face consequences and get a brutal final analysis.</li>
          </ol>
        </Section>
        <Section title="Scenario types">
          <p className="text-frost/80">Nuclear warnings, intruder nights, toxic gas leaks, civil unrest, collapse events, and multi-disaster chaos.</p>
        </Section>
        <Section title="Leaderboard teaser">
          <p className="text-frost/80">Daily / weekly / monthly rankings with medals, streaks, and percentile pressure.</p>
        </Section>
        <Section title="Premium edge">
          <p className="text-frost/80">Unlimited runs, detailed reports, custom scenario generator, advanced analytics, and no ads.</p>
        </Section>
      </div>
    </div>
  );
}
