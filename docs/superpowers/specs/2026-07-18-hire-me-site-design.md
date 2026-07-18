# Hire-me portfolio site — design spec (2026-07-18)

## Goal

A single-page personal portfolio at a Vercel URL whose only job is converting
freelance/gig clients (OnlineJobs.ph and beyond) into contacting Glenn.
Professional persona: name + work, no photo. Every claim verifiable via a link.

## Approach

Next.js (App Router) + Tailwind v4, fully static, new public repo
`glenn-portfolio`, deployed on Vercel via the existing GitHub integration.
Design language shared with topdeck-cards (dark, holo-foil gradient accents,
system fonts) so the portfolio reads as one brand.

## Page structure (single scroll)

1. **Hero** — outcome headline ("Fast, conversion-focused storefronts and web
   apps — built clean, shipped on time"), sub-line naming Shopify / Next.js /
   APIs, CTAs: "Email me" (mailto) + "See my work" (#work anchor).
2. **Services** — 3 cards: E-commerce builds (Shopify Liquid + custom),
   Full-stack web apps (React / Spring Boot / Node), Landing pages & CRO.
3. **Case studies** (#work) — TopDeck (custom Next.js) and Haisuki
   Collectibles (Shopify dev store). Each: screenshot, one-paragraph story,
   3 verifiable metrics, links to live site + source.
4. **How I work** — 4 points: communicate early; GitHub on everything; honest
   hour tracking; design-faithful builds.
5. **Tech stack** — badge row: React, Next.js, TypeScript, Tailwind,
   Shopify/Liquid, Java/Spring Boot, Node.js, Oracle APEX/PL/SQL, CI/CD.
6. **Contact** — mailto CTA (glennpatrickm@gmail.com), GitHub, LinkedIn,
   OnlineJobs.ph profile, resume PDF link (GitHub raw).

## Constraints & principles

- No fake proof: no invented testimonials/logos; metrics must be true and
  checkable (static route counts, API imports, live links, public source).
- Static only, no backend; mailto contact. Lighthouse 95+ target: system
  fonts, optimized local screenshots, minimal JS.
- Screenshots captured from the live sites, stored in `public/`.

## Delivery

GitHub repo `glennpatrickm-boop/glenn-portfolio` (public) → Vercel import
(extend GitHub-app scope) → verify mobile + desktop in browser → share URL.
