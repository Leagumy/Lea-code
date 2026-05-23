import { Compass, MoveRight } from "lucide-react";
import { LongitudeHero } from "@/components/longitude-hero";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--color-primary)] text-[var(--color-text)]">
      {/* Fixed brand bar */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 md:px-10">
        <a href="/" className="flex items-center gap-2 font-[var(--font-display)] text-lg tracking-wide">
          <Compass className="h-4 w-4 text-[var(--color-accent)]" aria-hidden />
          <span>
            Longitude <em className="not-italic text-[var(--color-accent)]">7</em>
          </span>
        </a>
        <nav aria-label="Primary" className="hidden gap-8 text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)] md:flex">
          <a href="#collection" className="hover:text-[var(--color-text)] transition-colors">Collection</a>
          <a href="#movement" className="hover:text-[var(--color-text)] transition-colors">Movement</a>
          <a href="#atelier" className="hover:text-[var(--color-text)] transition-colors">Atelier</a>
        </nav>
        <a
          href="#enquire"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--color-accent)] hover:text-[var(--color-text)] transition-colors"
        >
          Private Enquiry <MoveRight className="h-3.5 w-3.5" aria-hidden />
        </a>
      </header>

      {/* Scroll-scrubbed hero — Longitude 7 navy accent.
          Lives in a small Client Component so the function prop (frameUrl)
          isn't serialised across the RSC boundary. */}
      <LongitudeHero />

      {/* Continuation panel — proves the scrub releases cleanly */}
      <section
        id="collection"
        className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 py-32 md:px-10"
      >
        <header className="grid items-end gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs tracking-widest text-[var(--color-text-muted)]">N° 01</span>
            <span className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
              The Collection
            </span>
          </div>
          <h2
            className="m-0 max-w-[22ch] font-[var(--font-display)] font-light leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.01em" }}
          >
            Three references. Each a study in restraint, measured in fractions of a millimetre.
          </h2>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            { ref: "L7-001", name: "The Meridian", spec: "39 mm · Platinum" },
            { ref: "L7-002", name: "The Solstice", spec: "41 mm · White Gold" },
            { ref: "L7-003", name: "The Azimuth", spec: "40 mm · Tantalum" },
          ].map((w) => (
            <article
              key={w.ref}
              className="group border border-[var(--color-border)] bg-[var(--color-secondary)] p-8 transition-colors hover:border-white/20"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                Ref. {w.ref}
              </p>
              <h3
                className="mt-4 font-[var(--font-display)] font-normal"
                style={{ fontSize: "var(--text-xl)" }}
              >
                {w.name}
              </h3>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">{w.spec}</p>
              <div className="mt-8 flex items-center justify-between border-t border-[var(--color-border)] pt-5">
                <span className="font-[var(--font-display)] text-base">On enquiry</span>
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[var(--color-accent)]">
                  Discover
                  <MoveRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Movement section */}
      <section
        id="movement"
        className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 py-32 md:px-10"
      >
        <header className="grid items-end gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs tracking-widest text-[var(--color-text-muted)]">N° 02</span>
            <span className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
              The Movement
            </span>
          </div>
          <h2
            className="m-0 max-w-[22ch] font-[var(--font-display)] font-light leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.01em" }}
          >
            A manufacture calibre engineered to a tolerance of two seconds per day, finished entirely by hand.
          </h2>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            { label: "Calibre", value: "L7-Cal.01", detail: "In-house · 27 jewels" },
            { label: "Power Reserve", value: "72 hours", detail: "Double barrel · manual wind" },
            { label: "Frequency", value: "4 Hz", detail: "28,800 vph · silicon escapement" },
          ].map((spec) => (
            <div
              key={spec.label}
              className="border border-[var(--color-border)] bg-[var(--color-secondary)] p-8"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                {spec.label}
              </p>
              <p
                className="mt-4 font-[var(--font-display)] font-normal"
                style={{ fontSize: "var(--text-xl)" }}
              >
                {spec.value}
              </p>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">{spec.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Atelier section */}
      <section
        id="atelier"
        className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 py-32 md:px-10"
      >
        <header className="grid items-end gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs tracking-widest text-[var(--color-text-muted)]">N° 03</span>
            <span className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
              The Atelier
            </span>
          </div>
          <h2
            className="m-0 max-w-[22ch] font-[var(--font-display)] font-light leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.01em" }}
          >
            Twelve watchmakers. One address in Geneva. Every component touched no fewer than four times.
          </h2>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Anglage",
              body: "Each bevelled edge is drawn by hand across Arkansas stone until it holds a single unbroken reflection.",
            },
            {
              title: "Perlage",
              body: "Circular graining applied to every hidden plate surface — seen only by those who service the watch.",
            },
            {
              title: "Côtes de Genève",
              body: "Parallel stripes polished at a constant angle across the main plate, a signature of the maison.",
            },
            {
              title: "Dial Printing",
              body: "Indices applied in three passes of platinum lacquer, dried under controlled humidity between each layer.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="border border-[var(--color-border)] bg-[var(--color-secondary)] p-8"
            >
              <h3
                className="font-[var(--font-display)] font-normal"
                style={{ fontSize: "var(--text-xl)" }}
              >
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <footer
        id="enquire"
        className="border-t border-[var(--color-border)] px-6 py-12 text-xs uppercase tracking-[0.18em] text-[var(--color-text-muted)] md:px-10"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span>© {new Date().getFullYear()} Longitude 7 SA</span>
          <span>46°12′ N — 06°09′ E</span>
        </div>
      </footer>
    </main>
  );
}
