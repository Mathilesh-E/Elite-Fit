import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { AIConcierge } from "@/components/site/AIConcierge";
import { trainers, INR } from "@/lib/site-data";

export const Route = createFileRoute("/trainers/$id")({
  loader: ({ params }) => {
    const trainer = trainers.find((t) => t.id === params.id);
    if (!trainer) throw notFound();
    return { trainer };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.trainer.name} — ${loaderData.trainer.role} · ELITEFIT` },
          { name: "description", content: loaderData.trainer.bio },
          { property: "og:title", content: `${loaderData.trainer.name} — ELITEFIT Chennai` },
          { property: "og:description", content: loaderData.trainer.bio },
          { property: "og:image", content: loaderData.trainer.img },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center bg-background text-foreground">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">404</p>
        <h1 className="mt-3 text-3xl font-extrabold uppercase">Coach not found</h1>
        <Link
          to="/"
          hash="trainers"
          className="mt-6 inline-flex border border-border px-6 py-3 text-xs font-bold uppercase tracking-[0.25em] hover:border-accent"
        >
          ← Back to coaches
        </Link>
      </div>
    </div>
  ),
  component: TrainerDetail,
});

function TrainerDetail() {
  const { trainer } = Route.useLoaderData() as { trainer: (typeof trainers)[number] };
  const others = trainers.filter((t) => t.id !== trainer.id);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-32">
        <Link
          to="/"
          hash="trainers"
          className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent hover:underline"
        >
          ← Coaches
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-[5fr_7fr]">
          <div className="relative overflow-hidden border border-border bg-surface">
            <img src={trainer.img} alt={trainer.name} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
              {trainer.role}
            </p>
            <h1 className="mt-3 text-5xl font-extrabold uppercase leading-[0.9] tracking-tighter md:text-7xl">
              {trainer.name}
            </h1>
            <p className="mt-2 text-sm uppercase tracking-[0.25em] text-muted-foreground">
              {trainer.cert} · {trainer.experience}
            </p>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">{trainer.bio}</p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <Block label="Specialities" items={trainer.spec} />
              <Block label="Languages" items={trainer.languages} />
            </div>

            <div className="mt-10 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                  Private Session
                </p>
                <p className="mt-1 text-3xl font-extrabold tracking-tight">
                  {INR(trainer.pricePerSession)}
                  <span className="text-sm font-normal text-muted-foreground"> / session</span>
                </p>
              </div>
              <div className="flex gap-3">
                <Link
                  to="/consultation"
                  hash={trainer.id}
                  className="bg-primary px-6 py-3 text-[10px] font-bold uppercase tracking-[0.25em] text-primary-foreground hover:opacity-90"
                >
                  Book a session
                </Link>
                <Link
                  to="/contact"
                  className="border border-border px-6 py-3 text-[10px] font-bold uppercase tracking-[0.25em] hover:border-accent"
                >
                  Message
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
            More Coaches
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.id}
                to="/trainers/$id"
                params={{ id: o.id }}
                className="group border border-border bg-surface/30 p-6 transition-colors hover:bg-surface"
              >
                <h3 className="text-lg font-extrabold uppercase">{o.name}</h3>
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  {o.role}
                </p>
                <span className="mt-4 inline-flex text-[10px] font-bold uppercase tracking-[0.25em] text-accent">
                  View →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
      <AIConcierge />
    </main>
  );
}

function Block({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((s) => (
          <span
            key={s}
            className="border border-border px-2 py-1 text-[10px] uppercase tracking-widest text-foreground"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
