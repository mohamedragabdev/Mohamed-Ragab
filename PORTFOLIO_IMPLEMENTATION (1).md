# Portfolio Implementation Specification

**Prepared for:** Google Antigravity (implementation agent)
**Prepared by:** Portfolio strategy analysis of Mohamed Ragab's CV, LinkedIn profile, and GlucoRAG project documentation
**Subject:** Mohamed Ragab — Backend / Laravel Developer Portfolio

> This document is a specification, not code. It tells Antigravity *what* to build and *why*. Antigravity is responsible for inspecting the existing project (if one exists) and implementing accordingly.

---

## 1. Project Overview

Build a professional portfolio website for **Mohamed Ragab**, a Backend/Laravel Developer based in Fayoum, Egypt, currently studying Electrical Engineering (Electronics & Communications) at Al-Azhar University (Oct 2023 – July 2028).

The portfolio's job is to make Mohamed look like a **serious backend/full-stack software engineer**, not a generic web developer or an "AI tool user." His strongest, most verifiable asset is that he **designed and built a real Laravel backend + database + vector-storage infrastructure** for a multi-service medical RAG system (GlucoRAG), on top of solid, independently-built full-stack work (Shifago) and a healthcare-sector role (ADHD Compass).

The site must read as credible to a technical hiring manager: no invented metrics, no inflated ownership claims, no "AI wizard" framing.

---

## 2. Professional Positioning

**Primary identity:** Backend / Laravel Developer
**Secondary identity:** Full-Stack Developer
**Differentiator:** AI/RAG Application Development (architecture + backend ownership, not "I built an LLM")

**Recommended headline (Hero H1):**
> "Backend & Laravel Developer — building secure APIs, real-time features, and AI-powered systems."

**One-line positioning statement (for meta description / About intro):**
> Laravel backend developer with production experience on a healthcare platform (Shifago), currently building backend services for a second healthcare platform (ADHD Compass), and system architect of GlucoRAG, a medical RAG application with Supabase/pgvector-backed retrieval.

Do not use generic titles ("Full Stack Ninja," "Code Wizard," etc.). Do not lead with "AI Engineer" anywhere in the hierarchy — AI/RAG is a *chapter*, not the *headline*.

---

## 3. Source-of-Truth

Verified facts to use, sourced from CV (`Mohamed_Ragab_CV.docx`), LinkedIn export (`Profile.pdf`), and GlucoRAG project docs (`IMPLEMENTATION.md`, `API_CONTRACT.md`, `PRESENTATION_GUIDE.md`, `RUNBOOK.md`, `RAG_SOURCES.md`, `EVALUATION.md`, `eval_dataset.json`, `POSTMAN_COLLECTION.json`, `POSTMAN_RUNBOOK.md`).

**Contact:**
- Location: Fayoum, Egypt
- Phone: +20 110 296 0969
- Email: mohammed.ragab.business@gmail.com
- LinkedIn: linkedin.com/in/mohamed-r-ragab
- GitHub: github.com/mohamedragabdev

**Education:** Al-Azhar University — Bachelor's, Electrical Engineering (Electronics & Communications), Oct 2023 – July 2028.

**Experience:**
- ADHD Compass — Backend Developer, June 2026–Present, Cairo. Healthcare platform providing medical consultation/support for ADHD.
- Shifago — Full-Stack Laravel Developer, Oct 2025–Present, Egypt (shifago.health). Healthcare / home medical care platform, built end-to-end by Mohamed.

**Leadership:**
- President, Hult Prize Al-Azhar University Team, Oct 2025 – Feb 2026.
- Campus Director (HR & OC), Hult Prize Al-Azhar, Jun 2025 – Oct 2025.

**Certifications/training:** Vital Training Program — 92% (5th in Governorate); Tech Nights Bootcamp participation; Student Conference Participation (Faculty of Engineering, Electrical Department); AI Image Generation; Content Writing.

**GitHub repositories to evaluate:** `glucoRag`, `ecommerce-api`, `Task-Management`/`taskaty`.

**Do not invent:** company names, dates, metrics, user counts, production traffic numbers, performance benchmarks, or evaluation scores not present in `EVALUATION.md`/`eval_dataset.json` (those files define *dimensions*, not actual results — no numeric scores exist yet, so none may be shown).

---

## 4. Information Architecture

1. Navigation
2. Hero
3. About
4. Technical Skills
5. Experience
6. Featured Projects
7. GlucoRAG Case Study (dedicated deep-dive)
8. Engineering / Architecture Showcase
9. GitHub
10. Education
11. Leadership / Additional Experience
12. Contact
13. Footer

**Rationale for ordering:** Recruiters scan top-to-bottom in under 60 seconds. Hero + About establish identity fast. Skills before Experience lets a skimmer confirm "Laravel/PHP/MySQL" immediately. Featured Projects come before the GlucoRAG deep-dive so GlucoRAG is teased as a card first, then explored in depth for anyone who clicks in — avoids forcing every visitor through the long case study. Architecture/Engineering sits after projects because it's supporting evidence, not a hook. GitHub, Education, and Leadership are lower-priority supporting sections. Contact/Footer close the page per convention.

---

## 5. Content Specification

### 5.1 Hero
- **Headline:** "Backend & Laravel Developer" (large, primary)
- **Supporting statement:** "I build secure REST APIs, relational databases, and full-stack web applications with Laravel and PHP — and I've extended that into AI-powered systems, architecting a medical RAG application backed by Supabase/pgvector."
- **Primary CTA:** "View Projects" → scrolls to Featured Projects
- **Secondary CTA:** "Download CV" → serves the CV asset (see Section 16 — Required Asset)
- **Social links:** GitHub, LinkedIn, Email (icon row, verified links only)
- Keep it uncluttered: headline, one supporting sentence, two CTAs, social row. No stat counters, no fake client logos.

### 5.2 About
Communicate, in ~4–6 sentences:
- Backend specialization in PHP/Laravel with REST API and MySQL database design experience.
- Full-stack capability (Blade, Bootstrap, JavaScript, Axios) proven by shipping Shifago end-to-end.
- Currently building backend services for a second healthcare platform (ADHD Compass).
- System-level thinking demonstrated by architecting GlucoRAG's Laravel backend, database, and vector-storage layer, with FastAPI/LangChain/React components built with AI-assisted development (Google Antigravity).
- Electrical Engineering studies at Al-Azhar University underpinning analytical/problem-solving foundations.

Do not claim years-of-experience numbers not derivable from the CV dates.

### 5.3 Technical Skills
Group by category, no percentage bars, no proficiency meters:
- **Backend:** PHP, Laravel, REST APIs, FastAPI (exposure via GlucoRAG)
- **Frontend:** Blade, JavaScript, React, TypeScript, Bootstrap, Tailwind CSS
- **Databases:** MySQL, PostgreSQL, Supabase, pgvector
- **Auth & Security:** Laravel Sanctum, Authentication, Authorization, Middleware, RBAC, Rate Limiting
- **Real-Time:** Laravel Reverb
- **AI / RAG:** Retrieval-Augmented Generation, LangChain, Embeddings, Vector Search, Citation & Grounding
- **Tools:** Git, GitHub, Linux

Keep each category to a tight chip/tag list — not a giant unsorted wall of logos.

### 5.4 Contact
Use only verified channels: email, GitHub, LinkedIn. If a contact form is desired, use a static `mailto:` link or a client-side form pointing at a form service (e.g., Formspree) rather than inventing a backend endpoint — flag this choice to the user before wiring a third-party form service, since it requires an account.

---

## 6. Experience

Render as a vertical timeline or stacked cards, most recent first.

**ADHD Compass — Backend Developer**
*Cairo, Egypt · June 2026 – Present*
- Developing backend functionality for a healthcare platform focused on ADHD medical consultation and support services.
(Do not add a technology list beyond what's confirmed — CV does not specify ADHD Compass's stack.)

**Shifago — Full-Stack Laravel Developer**
*Egypt · shifago.health · Oct 2025 – Present*
- Built and maintain a full-stack healthcare/home medical care platform end-to-end using Laravel, PHP, MySQL, Blade, JavaScript, Bootstrap, and Axios.
- Designed backend REST APIs, database schema, and dashboard functionality supporting healthcare service workflows.
- Implemented authentication/authorization with Laravel Sanctum and real-time features with Laravel Reverb.
- Optimized database queries and collaborated via Git/GitHub following Laravel best practices.

Present Shifago's bullets as **first-person, full-ownership** statements — this is Mohamed's own platform, built solo.

---

## 7. Projects

Order of priority: **GlucoRAG → Shifago → E-Commerce RESTful API → Taskaty**.

Each major project card should surface: problem, solution, role, key technologies, and links (GitHub / live URL where verified). Do not use plain "title + description + tech tag" cards for GlucoRAG and Shifago — they deserve the richer treatment below. E-Commerce API and Taskaty can use a lighter card format.

### 7.1 GlucoRAG (Featured — links to full case study, Section 8)
- **Problem:** Primary-care clinicians need fast, guideline-grounded answers about Type 2 Diabetes screening without risking hallucinated medical claims.
- **Solution:** A medical RAG system that answers screening questions strictly from an ingested, curated guideline corpus, with mandatory citations and hard refusal rules for diagnosis/treatment/emergency requests.
- **Role:** System architect and Laravel backend owner (see Section 8.4 for exact scope).
- **Stack:** Laravel, PHP, MySQL, Sanctum, FastAPI, LangChain, Supabase/pgvector, React, TypeScript.
- **Link:** GitHub `glucoRag` repository (verify URL before publishing).

### 7.2 Shifago
- **Problem:** Patients need a platform to access home medical care services.
- **Solution:** Full-stack Laravel healthcare platform with dashboards, authentication, and real-time features.
- **Role:** Sole full-stack developer.
- **Stack:** Laravel, PHP, MySQL, Blade, Bootstrap, JavaScript, Axios, Sanctum, Reverb.
- **Link:** shifago.health (live) — verify current availability before linking.

### 7.3 E-Commerce RESTful API
- **Problem/Solution framing:** A role-based e-commerce backend (Admin/Seller/Customer) with product/category management, cart, and orders.
- **Role:** Sole developer.
- **Stack:** Laravel, PHP, MySQL, Sanctum.
- **Architecture to highlight:** Controllers → Form Requests → Services → Models (layered architecture), events/listeners for email notifications, factories/seeders.
- **Link:** github.com/mohamedragabdev/ecommerce-api

### 7.4 Taskaty (secondary, lighter treatment)
- Task management app: auth, CRUD tasks, categorization, priority levels, status tracking.
- **Link:** github.com/mohamedragabdev/taskaty
- Present as a smaller card, not equal visual weight to GlucoRAG/Shifago.

---

## 8. GlucoRAG Case Study

This is the portfolio's technical centerpiece. Build it as a dedicated section (or sub-page if the site supports routing).

### 8.1 Overview
GlucoRAG is a specialized medical Retrieval-Augmented Generation system restricted to Type 2 Diabetes **screening** guidance for primary-care clinicians — not diagnosis, not treatment, not emergency care.

### 8.2 Problem
Primary-care clinicians must apply complex, frequently-updated, sometimes conflicting screening guidelines (ADA, USPSTF) under time pressure. General-purpose LLMs risk hallucinating thresholds and can't reliably cite sources.

### 8.3 Solution
A retrieval-first pipeline: guideline PDFs are chunked and embedded into Supabase/pgvector; clinician questions are answered only from retrieved chunks; every answer carries a citation trail back to a real document/page; out-of-scope, diagnosis, treatment, and emergency requests are refused by design (fail-closed).

### 8.4 My Contribution (state exactly, do not embellish)
Present as two clearly separated columns/lists — "Designed & Built" vs. "AI-Assisted (Google Antigravity)":

**Designed & built personally:**
- Laravel backend architecture: REST API, Sanctum authentication/authorization, conversation ownership middleware.
- Application database schema: `users`, `conversations`, `messages`, `message_citations`, with foreign keys, indexes, and cascading deletes.
- Asynchronous queue job design (`ProcessRagMessageJob`) decoupling LLM latency from the HTTP request cycle.
- Supabase/pgvector vector-storage infrastructure design (separate from the application database).
- Overall system architecture connecting the React frontend, Laravel API, FastAPI RAG service, and Supabase.

**Built with AI-assisted development (Google Antigravity):**
- FastAPI RAG service and LangChain retrieval/generation pipeline.
- React/TypeScript frontend.
- Evaluation harness and safety/refusal-scope validation logic.

This split must appear in the case study; do not blend them into one undifferentiated "I built this" narrative.

### 8.5 Technology Stack
Laravel · PHP · MySQL · Sanctum · FastAPI · LangChain · Supabase · pgvector · React · TypeScript · OpenRouter (LLM provider, server-side only).

### 8.6 RAG Pipeline (present as a short numbered flow, not marketing copy)
1. PDF guideline ingestion (`pypdf` loader, page-level metadata only — nothing fabricated).
2. Chunking via `RecursiveCharacterTextSplitter` (deterministic chunk IDs).
3. Embedding generation and storage in Supabase `document_chunks` (pgvector).
4. Query-time similarity search (`match_document_chunks` RPC, top-k).
5. Context-grounded LLM generation via LangChain + OpenRouter, structured JSON output.
6. Citation objects built deterministically from retrieval metadata only — never invented by the LLM.

### 8.7 Database Architecture
Two physically/conceptually separate stores:
- **Application database (MySQL):** `users → conversations → messages → message_citations`, with `onDelete('cascade')` at every level, enforcing per-user data ownership.
- **Vector store (Supabase/pgvector):** `document_chunks` table with `vector(1536)` embedding column and ivfflat cosine-similarity index — used exclusively for retrieval, decoupled from the app's relational data.

Visually distinguish these two databases (e.g., two clearly labeled boxes/colors) — do not merge them into one diagram box.

### 8.8 Safety
Fail-closed behavior is a first-class architectural rule, not an afterthought:
- Out-of-scope questions → refused with a fixed message.
- Diagnosis requests → refused (`refused_diagnosis`).
- Treatment/prescription requests → refused (`refused_treatment`).
- Emergency/acute-triage requests → refused (`refused_emergency`).
- Weak/insufficient retrieval → `insufficient_evidence` rather than a guessed answer.

### 8.9 Evaluation
Present the evaluation **dimensions**, not fabricated scores (no real scores currently exist in source material):
- Retrieval accuracy (Recall@k)
- Citation correctness & integrity
- Groundedness & faithfulness
- Medical safety / scope adherence across refusal categories
- Latency (embedding, retrieval, generation, end-to-end)

Test categories used: in-scope screening, risk factors, screening cutoffs, screening intervals, diagnosis refusal, treatment refusal, emergency refusal, out-of-scope condition, insufficient evidence.

### 8.10 Links
GitHub `glucoRag` repository (verify exact URL before publishing; do not guess).

---

## 9. Architecture Visualization

Build an interactive (or at minimum clearly laid-out static) diagram of the GlucoRAG pipeline:

```
React (TS)  →  Laravel API (Auth, Persistence, Queue)  →  FastAPI RAG Service
                                                              ↓
                                                         LangChain
                                                              ↓
                                              Supabase / pgvector  ←→  OpenRouter LLM
```

**Requirements:**
- Clearly labeled layers (component name + one-line responsibility, e.g., "Laravel API — auth, persistence, queue dispatch").
- Directional arrows showing request flow left→right (or top→bottom on mobile).
- Each layer clickable/hoverable to reveal a short explanation (desktop); tap-to-reveal on touch devices.
- **Mobile behavior:** collapse to a vertical stacked flow (top-to-bottom arrows) rather than shrinking the horizontal diagram — a horizontally-scaled diagram becomes unreadable below ~768px. Provide a simple numbered list as an accessible fallback/alternative view for screen readers.
- Motion: a subtle one-time "flow" animation (e.g., a traveling dot or fade-in sequence along the arrows) on scroll-into-view; must respect `prefers-reduced-motion` by rendering statically.
- Do not attempt a fully interactive draggable diagram — keep it a guided, readable illustration.

---

## 10. Technical Skills (Presentation Rules)

Already itemized in Section 5.3. Presentation rules:
- No percentage bars, no "expert/intermediate/beginner" ratings — these read as amateurish and unverifiable.
- Present as grouped tag/chip lists under category headers.
- Cap visual prominence: Backend and Databases categories should appear first/largest given the primary positioning; AI/RAG should be present but not oversized relative to Backend.

---

## 11. Visual Design System

**Direction:** Modern, technical, minimal, engineering-oriented — should feel like it belongs to someone who reads API docs for fun, not a template marketplace theme.

- **Color palette:** A restrained dark-leaning palette works well for a backend/engineering identity — e.g., deep near-black/navy background (`#0B0E14`–`#0F1520` range), off-white text (`#E6E8EC`), one confident accent color (a desaturated teal or amber, not neon) used sparingly for links/CTAs/active states, and a muted secondary gray for metadata. Exact hex values are Antigravity's to finalize within this direction; avoid saturated neon or heavy gradients.
- **Typography:** A clean, technical sans-serif for UI text (e.g., Inter, Geist, or similar) paired with a monospace face (e.g., JetBrains Mono, IBM Plex Mono) for code snippets, chunk IDs, and small technical labels (this reinforces the "backend engineer" identity without resorting to fake terminal windows).
- **Spacing system:** Consistent scale (e.g., 4/8/16/24/32/48/64/96px) — generous whitespace between sections, tighter spacing within related content groups.
- **Border radius:** Small-to-moderate, consistent (e.g., 6–10px) — not pill-shaped everything, not sharp-cornered everything.
- **Shadows:** Minimal, soft, used only to lift cards slightly off the background — avoid heavy drop shadows or glassmorphism blur stacks.
- **Card style:** Flat or barely-elevated surface with a 1px border in a subtle tone, not floating glass panels.
- **Button style:** Solid primary button for the main CTA, outlined/ghost for secondary — consistent corner radius matching cards.
- **Icon style:** One consistent icon set (e.g., Lucide) throughout; no mixed icon styles, no decorative icons without semantic purpose.
- **Background treatment:** Solid or very subtle gradient/noise texture — avoid busy background patterns competing with content.
- **Motion language:** Purposeful, restrained — fades and slide-ins on scroll, not bouncing/spinning decorative motion.

Avoid explicitly: generic template look, excessive gradients/glassmorphism/neon, oversized display text with no hierarchy, stock photography, decorative fake-terminal windows scattered throughout, random unrelated icons.

---

## 12. Dark/Light Mode

**Decision:** Implement dark mode as default/primary (fits the engineering-oriented visual direction), with light mode as a secondary supported theme — implement both since it's low-cost with a token-based design system and improves accessibility for users who prefer light UI.

- **Color tokens:** Define semantic tokens (`--bg`, `--bg-elevated`, `--text-primary`, `--text-muted`, `--accent`, `--border`) rather than hardcoding colors in components, with a light-mode token set mirroring the same structure.
- **Contrast requirements:** Maintain WCAG AA contrast (4.5:1 for body text, 3:1 for large text) in both themes.
- **Theme switching:** Manual toggle in the navigation, persisted via `localStorage`, defaulting to the user's OS `prefers-color-scheme` on first visit if no stored preference exists.
- Both themes must use the same layout/spacing/typography — only color tokens change, so neither theme feels like an afterthought.

---

## 13. Responsive Design

Specify per breakpoint (mobile <640px, tablet 640–1024px, desktop 1024–1440px, large ≥1440px):

- **Navigation:** Desktop — horizontal inline links. Tablet/mobile — collapse into a hamburger/slide-in menu; sticky header with reduced height on scroll.
- **Hero:** Desktop — headline + supporting text side-by-side or stacked with generous top padding; two CTAs inline. Mobile — fully stacked, CTAs full-width or stacked buttons, reduce headline font size proportionally (avoid oversized wrapping text).
- **Cards (Experience/Projects):** Desktop — 2–3 column grid for lighter project cards (E-Commerce API, Taskaty); GlucoRAG/Shifago as full-width feature rows. Tablet — 2 columns collapsing to 1 for feature rows. Mobile — single column, stacked, full-width cards.
- **Architecture diagram:** Desktop — horizontal flow. Tablet — horizontal flow with smaller labels or wrapped into two rows. Mobile — vertical stacked flow (see Section 9).
- **GlucoRAG case study:** Desktop — two-column layout for "My Contribution" split list, diagram alongside text where space allows. Mobile — fully stacked single column, diagram before or after the contribution list, not beside it.
- **Typography scale:** Use fluid/clamp-based sizing so headings scale smoothly rather than jumping at breakpoints.
- **Large screens (≥1440px):** Cap content max-width (e.g., 1280–1400px) and center it — do not let text lines stretch edge-to-edge on ultra-wide viewports.

---

## 14. Accessibility

- Use semantic HTML throughout (`<nav>`, `<main>`, `<section>`, `<article>`, `<header>`, `<footer>`).
- Maintain a single logical heading hierarchy (one `<h1>` in Hero, `<h2>` per major section, `<h3>` for sub-items) — do not skip levels.
- All interactive elements (nav links, CTAs, theme toggle, architecture diagram hotspots) must be keyboard-navigable with visible focus states (not just `outline: none`).
- Use ARIA attributes only where semantic HTML is insufficient (e.g., `aria-expanded` on the mobile nav toggle, `aria-label` on icon-only buttons).
- All images (profile photo, project screenshots, diagrams) require descriptive `alt` text; purely decorative images use `alt=""`.
- Maintain WCAG AA color contrast in both themes (see Section 12).
- Respect `prefers-reduced-motion`: disable/simplify scroll animations and the architecture diagram's flow animation when set.
- Links and buttons must have clear, descriptive text (not bare "click here").
- If a contact form is implemented, all inputs require associated `<label>` elements.

---

## 15. Animation

- **Page entrance:** Subtle fade/slide-up for Hero content on initial load (required, kept brief, <500ms).
- **Section reveal:** Fade/slide-in as sections enter the viewport on scroll (required, one consistent easing/duration across the site).
- **Project card interaction:** Slight elevation/border-color change on hover/focus (required, desktop; on touch devices, rely on tap states instead).
- **Architecture flow animation:** One-time animated data-flow indication when the diagram scrolls into view (optional — nice-to-have, not blocking).
- **Navigation:** Smooth scroll to in-page anchors (required).

All animations must degrade gracefully to instant/static under `prefers-reduced-motion: reduce`. Avoid parallax, auto-playing background video, or continuously looping decorative motion.

---

## 16. SEO

- **Page title:** "Mohamed Ragab — Backend & Laravel Developer"
- **Meta description:** Use the one-line positioning statement from Section 2 (trim to ~155 characters).
- **Open Graph / social preview:** `og:title`, `og:description` matching the above; `og:image` requires a social preview image asset (see Section 16 asset list — flagged as required if not yet created).
- **Semantic structure:** Follow the heading hierarchy in Section 14; use `<article>` for each project card.
- **Favicon:** Required asset (see Section 16).
- **robots.txt:** Allow all crawling (`User-agent: * / Allow: /`) unless the user requests otherwise.
- **Sitemap:** Generate a basic `sitemap.xml` only if the site has multiple routes/pages (e.g., a dedicated GlucoRAG case-study page); skip if it's a single-page site.
- **Canonical URL:** Do not invent a domain. Leave canonical tag unset or use a relative/placeholder pattern until the user confirms a deployed domain — flag this as required input (Section 22).
- **Structured data:** A `Person` JSON-LD block (name, jobTitle, url, sameAs: [GitHub, LinkedIn]) is justified and low-risk; do not add fabricated `Organization` or review/rating schemas.

---

## 17. Asset Requirements

| Asset | Purpose | Required/Optional | Recommended Dimensions | Format | Appears In |
|---|---|---|---|---|---|
| Profile photo | Personal branding in Hero/About | Optional (professional headshot preferred, but not required to launch) | ≥800×800px, square crop | JPG/WEBP | Hero, About |
| Favicon | Browser tab / bookmark icon | Required | 32×32, 180×180 (apple-touch-icon), 512×512 | PNG/ICO | Global |
| CV PDF (final) | Downloadable resume | **Required (critical)** | N/A | PDF | Hero CTA |
| GlucoRAG screenshots | Case study visual evidence | Optional but recommended | 1600×1000px (16:10) | PNG/WEBP | GlucoRAG Case Study |
| Shifago screenshots | Featured project visual evidence | Optional but recommended | 1600×1000px | PNG/WEBP | Featured Projects |
| Architecture diagram (static fallback image) | Accessible/no-JS fallback for Section 9 | Recommended | 1600×900px | SVG/PNG | Architecture Visualization |
| Social preview (OG) image | Link-sharing preview | Recommended | 1200×630px | PNG/JPG | Meta tags only |
| Logo | Optional personal mark (initials-based) | Optional | N/A | SVG | Nav (optional) |

Do not request assets not listed above.

---

## 18. Component Architecture

Recommended structure (adapt to whatever framework/existing project structure is already in place — see Section 24 instructions):

```
src/
├── components/
│   ├── layout/          (PageShell, Header, Footer)
│   ├── navigation/       (Navbar, MobileNav, ThemeToggle)
│   ├── hero/
│   ├── about/
│   ├── skills/
│   ├── experience/
│   ├── projects/         (ProjectCard, FeaturedProjectRow)
│   ├── glucorag/          (CaseStudy sections: Overview, Contribution, Pipeline, Database, Safety, Evaluation)
│   ├── architecture/      (ArchitectureDiagram, DiagramNode)
│   ├── github/
│   ├── education/
│   ├── leadership/
│   └── contact/
├── data/                  (typed content files — see Section 19)
├── pages/                 (if multi-page/routed)
├── assets/                (images, favicon, CV PDF)
└── styles/ or theme tokens
```

If an existing project already has a different structure, Antigravity must adapt this specification's content/components into the existing conventions rather than forcing a rewrite.

---

## 19. Data Model

Keep content data-driven, not hardcoded inside components.

```ts
type Project = {
  id: string;
  title: string;
  role: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  category: "featured" | "secondary";
  githubUrl?: string;
  liveUrl?: string;
  caseStudySlug?: string;   // e.g. "glucorag" — links to the deep-dive section/page
  ownership: string;         // e.g. "Sole developer" | "Backend & architecture; AI-assisted RAG/frontend"
  images?: string[];
};

type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  description: string[];     // bullet points
  technologies?: string[];
};

type SkillCategory = {
  category: string;           // e.g. "Backend"
  skills: string[];
};

type GlucoRagContribution = {
  personallyBuilt: string[];
  aiAssisted: string[];
};
```

---

## 20. Implementation Plan

**Phase 1 — Foundation:** Confirm/scaffold the framework, set up design tokens (colors, typography, spacing) for both themes, configure fonts.

**Phase 2 — Core layout:** Build Navbar, Footer, page shell, theme toggle with persistence, base responsive grid.

**Phase 3 — Content:** Implement Hero, About, Technical Skills sections using the data model from Section 19.

**Phase 4 — Projects:** Implement Experience timeline and Featured Projects grid/rows (GlucoRAG, Shifago, E-Commerce API, Taskaty).

**Phase 5 — Architecture visualization:** Build the GlucoRAG architecture diagram component with responsive/mobile behavior and reduced-motion support.

**Phase 6 — GlucoRAG case study:** Build the dedicated case-study section/page covering Overview, Problem, Solution, My Contribution (split list), Stack, Pipeline, Database Architecture, Safety, Evaluation, Links.

**Phase 7 — Responsive pass:** Test and refine all breakpoints per Section 13.

**Phase 8 — SEO & accessibility:** Add meta tags, OG tags, JSON-LD, favicon, alt text, heading audit, keyboard-navigation pass.

**Phase 9 — Performance:** Lazy-load below-the-fold images, optimize/compress image assets, check bundle size, verify font-loading strategy.

**Phase 10 — Testing & final polish:** Cross-browser check, mobile/desktop visual QA, verify every link, run production build, fix console errors/warnings.

---

## 21. Performance

- Lazy-load images below the fold (project screenshots, architecture diagram fallback image).
- Serve optimized/compressed image formats (WEBP where supported, with fallback).
- Code-split any heavy interactive component (e.g., the architecture diagram) if the framework supports it.
- Keep animation performance GPU-friendly (transform/opacity only, avoid animating layout properties).
- Use a font-loading strategy that avoids layout shift (e.g., `font-display: swap`, preload the primary font).
- Avoid adding new dependencies unless clearly justified; reuse what's already in the project.
- Avoid layout shift from images by specifying width/height or aspect-ratio ahead of load.
- Keep the initial JS bundle lean — this is a content-forward portfolio, not an app; avoid unnecessary client-side frameworks/libraries beyond what's already in use.

---

## 22. Security

- This is a static/public portfolio — no user data collection beyond an optional contact form.
- Never commit API keys or secrets (no backend service keys are needed for a static portfolio; if a third-party form service is used, its public/client-safe key only).
- Do not expose any private repository data or credentials from the GlucoRAG project (e.g., no real `RAG_INTERNAL_SECRET`, Supabase keys, or `.env` values should ever appear in code samples or screenshots on the portfolio).
- Do not publish Mohamed's private phone number if he prefers it omitted from the public site — confirm before publishing (email + GitHub + LinkedIn are safe defaults; phone number is optional/user's call).
- Sanitize any user input if a contact form is implemented client-side.
- No embedded credentials for Shifago's admin/dashboard or GlucoRAG's demo accounts should ever be shown.

---

## 23. Required User Input

### CRITICAL (blocks full implementation)
- **Final CV PDF file** — needed for the Hero "Download CV" CTA. Until provided, disable or hide that CTA rather than linking a placeholder.
- **Confirmation of GitHub repository URLs** to link (exact URLs for `glucoRag`, `ecommerce-api`, `taskaty`) — verify each resolves before publishing.
- **Confirmation that shifago.health is safe/appropriate to link publicly** (i.e., it's fine to advertise as a live product).

### IMPORTANT (significantly improves quality)
- Professional profile photo (headshot).
- GlucoRAG and Shifago project screenshots (see Section 17 for exact list).
- Preferred domain name (for canonical URL / OG tags) once deployed.
- Decision on whether to include the phone number publicly.
- Confirmation of whether Antigravity should build the GlucoRAG case study as a section on the homepage or a separate routed page.

### OPTIONAL (nice to have)
- Logo/personal mark.
- Social preview (OG) image (can be auto-generated from Hero content if not supplied).
- Static architecture diagram fallback image (can be built as an SVG component instead).

Do not ask for anything not listed here — all other content is already available in the source material.

---

## 24. Instructions for Google Antigravity

- This document is the implementation specification for Mohamed Ragab's portfolio. Treat it as the contract.
- Inspect the existing project (if one already exists in the repository) before writing any code. Reuse its framework, structure, and dependencies; do not introduce a new framework or rewrite working architecture unnecessarily.
- Follow the content in this document exactly — do not invent job titles, dates, technologies, metrics, or evaluation scores that are not present here.
- Do not fabricate assets. If an asset listed in Section 17 is missing, either omit that visual element gracefully or use a clearly-labeled placeholder state, and surface it in a to-do list rather than inventing content.
- Ask the user only about items listed under **CRITICAL** in Section 23. Do not pause implementation for IMPORTANT or OPTIONAL items — proceed with sensible defaults (e.g., omit the photo, use initials-based avatar placeholder) and note what's pending.
- Reuse existing dependencies where possible; avoid adding new libraries unless clearly necessary for a specified requirement (e.g., an icon library, if none exists).
- Implement in the phase order given in Section 20, incrementally, verifying each phase works before moving to the next.
- After implementation, test: production build succeeds, no console errors/warnings, all internal anchor links work, all external links (GitHub, LinkedIn, shifago.health) resolve, mobile and desktop layouts both look correct, dark and light themes are both visually consistent, and `prefers-reduced-motion` is respected.
- Review the final UI against the Acceptance Criteria in Section 25 before considering the task complete.

---

## 25. Acceptance Criteria

- [ ] All 13 sections from Section 4 are implemented
- [ ] GlucoRAG case study accurately splits "personally built" vs. "AI-assisted" contributions (Section 8.4)
- [ ] Shifago is represented as Full-Stack Laravel Developer with full-ownership language
- [ ] ADHD Compass is represented accurately with no invented technology stack
- [ ] No fabricated metrics, scores, user counts, or dates anywhere on the site
- [ ] No placeholder/lorem-ipsum content remains in the shipped build
- [ ] All GitHub/LinkedIn/live-project links are verified and resolve correctly
- [ ] Responsive behavior matches Section 13 across mobile/tablet/desktop/large breakpoints
- [ ] Dark mode and light mode are both implemented, consistent, and meet WCAG AA contrast
- [ ] Keyboard navigation and focus states work across all interactive elements
- [ ] `prefers-reduced-motion` is respected throughout
- [ ] SEO metadata (title, description, OG tags, favicon) is implemented per Section 16
- [ ] Architecture diagram degrades to a readable vertical/stacked layout on mobile
- [ ] Images are optimized and lazy-loaded where appropriate
- [ ] Production build completes with no errors
- [ ] No console errors or warnings in the browser
- [ ] CV download works once the CV PDF asset is provided (or the CTA is gracefully hidden until it is)
