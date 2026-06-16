import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { AIConcierge } from "@/components/site/AIConcierge";
import { programs, INR } from "@/lib/site-data";

export const Route = createFileRoute("/programs/$id")({
  loader: ({ params }) => {
    const program = programs.find((p) => p.id === params.id);
    if (!program) throw notFound();
    return { program };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.program.name} — ELITEFIT Chennai` },
          { name: "description", content: loaderData.program.summary },
          { property: "og:title", content: `${loaderData.program.name} — ELITEFIT` },
          { property: "og:description", content: loaderData.program.tagline },
          { property: "og:image", content: loaderData.program.image },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center bg-background text-foreground">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">404</p>
        <h1 className="mt-3 text-3xl font-extrabold uppercase">Program not found</h1>
        <Link
          to="/"
          hash="programs"
          className="mt-6 inline-flex border border-border px-6 py-3 text-xs font-bold uppercase tracking-[0.25em] hover:border-accent"
        >
          ← Back to programs
        </Link>
      </div>
    </div>
  ),
  component: ProgramDetail,
});

function ProgramDetail() {
  const { program } = Route.useLoaderData() as { program: (typeof programs)[number] };
  const others = programs.filter((p) => p.id !== program.id && p.cat === program.cat).slice(0, 3);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />

      {/* Hero */}
      <section className="relative h-[70vh] overflow-hidden pt-24">
        <img
          src={program.image}
          alt={program.name}
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
        <div className="relative mx-auto max-w-7xl px-6 pt-16">
          <Link
            to="/"
            hash="programs"
            className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent hover:underline"
          >
            ← Programs
          </Link>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
            {program.cat} · {program.weeks} · {program.level}
          </p>
          <h1 className="mt-3 max-w-4xl text-balance text-5xl font-extrabold uppercase leading-[0.9] tracking-tighter md:text-7xl">
            {program.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground italic">{program.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/consultation"
              hash={program.id}
              className="bg-primary px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] text-primary-foreground hover:opacity-90"
            >
              Enroll · {INR(program.pricePerMonth)}/mo
            </Link>
            <Link
              to="/tools/workout-plan"
              className="border border-foreground/30 px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] hover:border-accent hover:text-accent"
            >
              Try a Free Sample
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                Overview
              </p>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
                {program.summary}
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                Block Plan
              </p>
              <h2 className="mt-2 text-3xl font-extrabold uppercase tracking-tight">
                Week-by-Week
              </h2>
              <div className="mt-6 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
                {program.schedule.map((s, i) => (
                  <div key={s.week} className="bg-background p-6">
                    <div className="mb-2 flex items-baseline justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                        Block {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">{s.week}</span>
                    </div>
                    <h3 className="text-xl font-extrabold uppercase">{s.focus}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{s.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                Outcomes
              </p>
              <h2 className="mt-2 text-3xl font-extrabold uppercase tracking-tight">
                What you'll get
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {program.outcomes.map((o) => (
                  <li key={o} className="flex gap-3 border border-border bg-surface/30 p-4 text-sm">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-accent" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="glass-card hairline p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">From</p>
              <p className="mt-2 text-4xl font-extrabold tracking-tight">
                {INR(program.pricePerMonth)}
              </p>
              <p className="text-xs text-muted-foreground">/ month · GST extra</p>
              <Link
                to="/consultation"
                hash={program.id}
                className="mt-6 block bg-primary py-3 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-primary-foreground hover:opacity-90"
              >
                Apply Now
              </Link>
              <Link
                to="/contact"
                className="mt-2 block border border-border py-3 text-center text-[10px] font-bold uppercase tracking-[0.25em] hover:border-accent hover:text-accent"
              >
                Ask a question
              </Link>
            </div>
            <div className="border border-border p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent mb-4">
                Includes
              </p>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {program.includes.map((i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 size-1 rounded-full bg-accent" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {others.length > 0 && (
          <div className="mt-24">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
              More in {program.cat}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {others.map((o) => (
                <Link
                  key={o.id}
                  to="/programs/$id"
                  params={{ id: o.id }}
                  className="group border border-border p-6 transition-colors hover:bg-surface"
                >
                  <h3 className="text-lg font-extrabold uppercase tracking-tight">{o.name}</h3>
                  <p className="mt-2 text-xs text-muted-foreground">{o.tagline}</p>
                  <span className="mt-4 inline-flex text-[10px] font-bold uppercase tracking-[0.25em] text-accent">
                    View →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <Footer />
      <AIConcierge />
    </main>
  );
}
