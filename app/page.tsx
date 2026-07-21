import Image from "next/image";

const EMAIL = "glennpatrickm@gmail.com";
const GITHUB = "https://github.com/glennpatrickm-boop";
const RESUME =
  "https://github.com/glennpatrickm-boop/topdeck-cards/blob/main/docs/Glenn_Mariano_Freelance_Resume.pdf";
const LINKEDIN = "https://www.linkedin.com/in/Glenn-Patrick-Mariano";

const SERVICES = [
  {
    icon: "🛍️",
    title: "E-commerce builds",
    body: "Shopify stores and custom storefronts — theme customization, hand-written Liquid sections, Admin API integrations, product catalog pipelines.",
  },
  {
    icon: "⚡",
    title: "Landing pages & CRO",
    body: "Conversion-focused pages built from your design files — faithful to the pixel, mobile-first, semantic HTML, and fast enough to score 95+ on Lighthouse.",
  },
  {
    icon: "🧩",
    title: "Full-stack web apps",
    body: "React front ends with Java/Spring Boot or Node.js backends, REST APIs, databases, and CI/CD pipelines — from architecture to deployment.",
  },
];

const CASE_STUDIES = [
  {
    name: "TopDeck — TCG card shop",
    platform: "Custom-coded · Next.js / React / Tailwind on Vercel",
    shot: "/shots/topdeck.webp",
    story:
      "A complete e-commerce demo built and deployed in a single day: conversion-optimized landing page, filterable catalog, product pages with a pure-CSS 3D holo effect, persistent cart, and validated checkout.",
    metrics: [
      "63 fully static routes — every page pre-rendered",
      "55-card catalog built by a scripted data pipeline",
      "Zero webfont payload; images proxied for reliability",
    ],
    live: "https://topdeck-cards.vercel.app",
    liveNote: null as string | null,
    source: "https://github.com/glennpatrickm-boop/topdeck-cards",
  },
  {
    name: "Atelier Mura — fashion label",
    platform: "Full-stack · React (Vite) SPA + Spring Boot 3 API",
    shot: "/shots/atelier.webp",
    story:
      "An editorial brand site backed by a real Java service: a Vite/React front end over a layered Spring Boot API with a Flyway-migrated PostgreSQL data model. Built as a monorepo by design — the same architecture I work in professionally.",
    metrics: [
      "Spring Boot 3 · JPA · Flyway migrations · validated DTOs",
      "22 API tests (MockMvc + DataJpaTest), H2/Postgres profiles",
      "Graceful degradation — the site renders even if the API sleeps",
    ],
    live: "https://atelier-mura.vercel.app",
    liveNote: null as string | null,
    source: "https://github.com/glennpatrickm-boop/atelier-mura",
  },
  {
    name: "Haisuki Collectibles — Shopify store",
    platform: "Shopify · custom Liquid sections + Admin GraphQL API",
    shot: "/shots/haisuki.webp",
    story:
      "The same shop rebuilt natively on Shopify: hand-written hero and featured-collection sections in Liquid, a rebuilt homepage template deployed via the API, and the full catalog imported programmatically — no manual data entry, no zip files.",
    metrics: [
      "2 custom Liquid sections with schema settings",
      "55 products + smart collections via Admin GraphQL",
      "Theme files deployed with themeFilesUpsert — scripted & repeatable",
    ],
    live: "https://haisuki-collectibles.myshopify.com",
    liveNote: "store password: nayshu" as string | null,
    source: "https://github.com/glennpatrickm-boop/topdeck-cards/tree/main/shopify",
  },
];

const PROCESS = [
  {
    title: "Hear about problems early",
    body: "If a build is trending past a budget or a design detail is ambiguous, you'll know at hour 10 — not hour 30.",
  },
  {
    title: "GitHub on everything",
    body: "Clean, described commits and tidy handoffs. You always know what changed, when, and why. Never a zip file.",
  },
  {
    title: "Design-faithful builds",
    body: "Your designer's file is the contract — spacing, type, and states land exactly as drawn, on every screen size.",
  },
  {
    title: "Honest hours",
    body: "Tracked, reported, and predictable. Estimates are commitments I flag before breaking, not after.",
  },
];

const STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Shopify · Liquid",
  "Node.js",
  "Java · Spring Boot",
  "REST APIs",
  "Oracle · PL/SQL",
  "CI/CD · Docker",
];

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-borderc bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <span className="text-lg font-extrabold tracking-tight">
            <span className="foil-text">Glenn Mariano</span>
          </span>
          <nav aria-label="Primary" className="flex items-center gap-5 text-sm">
            <a href="#work" className="hidden text-muted transition-colors hover:text-accent-2 sm:inline">
              Work
            </a>
            <a href="#process" className="hidden text-muted transition-colors hover:text-accent-2 sm:inline">
              How I work
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="rounded-full bg-accent px-4 py-1.5 font-semibold text-white transition-opacity hover:opacity-90"
            >
              Email me
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_0%,rgb(139_92_246/0.18),transparent_70%)]"
          />
          <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:py-28">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-2">
              Full-stack web developer · Philippines · works your hours
            </p>
            <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
              Fast, conversion-focused storefronts and web apps —
              <span className="foil-text"> built clean, shipped on time.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted">
              Shopify and custom Next.js/React builds, backed by 3+ years of
              enterprise full-stack engineering. Every project below is live,
              open-source, and verifiable — no mockups, no stock claims.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${EMAIL}?subject=Project inquiry`}
                className="rounded-full bg-accent px-7 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Email me — {EMAIL}
              </a>
              <a
                href="#work"
                className="foil-ring rounded-full px-7 py-3 text-sm font-semibold transition-colors hover:text-accent-2"
              >
                See my work
              </a>
            </div>
          </div>
        </section>

        {/* Services */}
        <section aria-label="Services" className="border-y border-borderc bg-surface">
          <ul className="mx-auto grid max-w-5xl gap-4 px-4 py-10 sm:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s.title} className="rounded-2xl border border-borderc bg-surface-2 p-5">
                <span aria-hidden className="text-2xl">{s.icon}</span>
                <h2 className="mt-2 text-base font-bold">{s.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Case studies */}
        <section id="work" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-16">
          <h2 className="text-2xl font-bold">
            Recent work <span className="text-muted">— live &amp; verifiable</span>
          </h2>
          <div className="mt-8 space-y-10">
            {CASE_STUDIES.map((c) => (
              <article
                key={c.name}
                className="tile-lift overflow-hidden rounded-3xl border border-borderc bg-surface"
              >
                <div className="grid gap-0 lg:grid-cols-2">
                  <a
                    href={c.live}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${c.name} live site`}
                    className="block"
                  >
                    <Image
                      src={c.shot}
                      alt={`${c.name} — homepage screenshot`}
                      width={1440}
                      height={900}
                      className="h-full w-full object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 512px"
                    />
                  </a>
                  <div className="p-6 sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-widest text-accent-2">
                      {c.platform}
                    </p>
                    <h3 className="mt-2 text-xl font-extrabold">{c.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{c.story}</p>
                    <ul className="mt-4 space-y-1.5 text-sm">
                      {c.metrics.map((m) => (
                        <li key={m} className="flex gap-2">
                          <span aria-hidden className="text-accent-2">✦</span>
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-semibold">
                      <a
                        href={c.live}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-accent px-5 py-2 text-white transition-opacity hover:opacity-90"
                      >
                        View live
                      </a>
                      <a
                        href={c.source}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-borderc px-5 py-2 text-muted transition-colors hover:border-accent hover:text-foreground"
                      >
                        Source code
                      </a>
                      {c.liveNote && (
                        <span className="text-xs font-normal text-muted">({c.liveNote})</span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Process */}
        <section id="process" className="border-y border-borderc bg-surface">
          <div className="mx-auto max-w-5xl scroll-mt-20 px-4 py-14">
            <h2 className="text-2xl font-bold">How I work</h2>
            <p className="mt-2 max-w-xl text-sm text-muted">
              Agencies and store owners don&apos;t lose sleep over code — they lose
              sleep over surprises. My job is to remove them.
            </p>
            <ul className="mt-7 grid gap-4 sm:grid-cols-2">
              {PROCESS.map((p, i) => (
                <li key={p.title} className="rounded-2xl border border-borderc bg-surface-2 p-5">
                  <span className="font-mono text-xs text-accent-2">0{i + 1}</span>
                  <h3 className="mt-1 text-base font-bold">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Stack */}
        <section aria-label="Tech stack" className="mx-auto max-w-5xl px-4 py-12">
          <ul className="flex flex-wrap justify-center gap-2">
            {STACK.map((t) => (
              <li
                key={t}
                className="rounded-full border border-borderc bg-surface px-4 py-1.5 text-xs font-medium text-muted"
              >
                {t}
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section className="mx-auto max-w-5xl px-4 pb-20">
          <div className="foil-ring rounded-3xl px-6 py-12 text-center sm:px-12">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Have a design that needs building?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted">
              Tell me about the project — I reply within one business day with an
              honest read on scope, timeline, and fit.
            </p>
            <a
              href={`mailto:${EMAIL}?subject=Project inquiry`}
              className="mt-7 inline-block rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              {EMAIL}
            </a>
            <p className="mt-5 flex flex-wrap justify-center gap-4 text-sm">
              <a href={GITHUB} target="_blank" rel="noreferrer" className="text-muted hover:text-accent-2">
                GitHub
              </a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="text-muted hover:text-accent-2">
                LinkedIn
              </a>
              <a href={RESUME} target="_blank" rel="noreferrer" className="text-muted hover:text-accent-2">
                Resume (PDF)
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-borderc py-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} Glenn Patrick Mariano · Baguio City, Philippines ·
        built with Next.js, no template
      </footer>
    </>
  );
}
