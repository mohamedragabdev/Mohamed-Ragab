# Portfolio Implementation Specification (v2)

**Prepared for:** Google Antigravity (implementation agent)
**Prepared by:** Portfolio strategy & design review of Mohamed Ragab's CV and GlucoRAG project documentation
**Subject:** Mohamed Ragab — Backend / Laravel Developer Portfolio
**Status:** Full replacement of the previous `PORTFOLIO_IMPLEMENTATION.md`

> This document is a **specification, not code**. It tells Antigravity *what* to build, *why*, and *exactly how it should look and feel*. Antigravity is responsible for inspecting the existing project (if one exists), reusing its framework/structure, and implementing this specification within it. Where this document defines a visual or motion detail, that detail is a requirement, not a suggestion — the goal is to remove ambiguity so Antigravity does not have to make major creative decisions on its own.

---

## 0. What "Premium" Means Here

The previous version of this portfolio produced a competent, clean site. This version's job is to make it feel like a **premium, memorable, technically sophisticated personal brand** — something a senior engineering hiring manager would remember after closing the tab.

The site must feel like:
- A high-end individual software engineer's portfolio
- A modern SaaS/product marketing site's level of polish
- Technically credible — like it was built by someone who reads API docs for fun
- Calm and precise, not loud

The site must **not** feel like:
- A generic template or "AI-generated portfolio" look
- A stock Tailwind landing page with default components
- A wall of unlabeled cards
- An over-designed gaming/neon site
- A site full of decorative animation with no purpose

Every visual and motion decision below exists to reinforce one of these words: **Engineering, Precision, Systems, AI, Healthcare, Modern Software.** If a proposed effect doesn't serve one of those words, don't add it.

---

## 1. Non-Negotiable Content Rules

These rules override every other instruction in this document, including any visual ambition described later.

1. **Do not invent** experience, technologies, projects, awards, metrics, companies, responsibilities, achievements, user counts, revenue, performance benchmarks, or certifications not present in the source material (`Mohamed_Ragab_CV.docx`, `API_CONTRACT.md`, `DEPLOYMENT.md`, `EVALUATION.md`, `eval_dataset.json`, `RAG_SOURCES.md`, `RUNBOOK.md`, `POSTMAN_COLLECTION.json`, `POSTMAN_RUNBOOK.md`).
2. **Do not fabricate assets.** No AI-generated profile photo, no AI-generated logo, no fabricated project screenshots. If an asset is missing, use a clearly-labeled placeholder or an abstract, data-accurate visualization instead — never a fake photo of "the product."
3. **Do not fabricate evaluation results.** `EVALUATION.md` and `eval_dataset.json` define evaluation *dimensions and targets*, not achieved scores. No numeric results currently exist — show methodology, not invented numbers.
4. **Do not claim hackathon outcomes** (winner, finalist, ranking, prize) unless the user explicitly confirms one. Only "Participant, AI Hackathon 2026" is verified.
5. **Do not blend ownership.** GlucoRAG's Laravel backend, database, and vector-storage infrastructure were personally designed and built by Mohamed. The FastAPI RAG service, LangChain pipeline, React/TypeScript frontend, and evaluation/safety harness were built with AI-assisted development (Google Antigravity). This split must always be visible, never merged into one undifferentiated "I built this" narrative.
6. Visual creativity is encouraged everywhere; **factual claims are not** a place for creativity.

---

## 2. Professional Positioning

**Primary identity:** Backend / Laravel Developer
**Secondary identity:** Full-Stack Developer
**Differentiator:** AI/RAG Application Development (system architecture + backend ownership — not "I built an LLM")

**Hero headline (H1):**
> Mohamed Ragab — Backend & Laravel Developer

**Hero subheadline:**
> Full-Stack Development + AI/RAG Engineering

**Supporting statement (Hero body / meta description source):**
> I build secure REST APIs, relational databases, and full-stack web applications with Laravel and PHP — and I've extended that into AI-powered systems, architecting a medical RAG application backed by Supabase/pgvector.

**One-line positioning statement (meta description, trim to ~155 chars):**
> Laravel backend developer with production experience on a healthcare platform (Shifago), currently building backend services for ADHD Compass, and system architect of GlucoRAG, a medical RAG application.

Do not use generic titles ("Full Stack Ninja," "Code Wizard," "AI Engineer," etc.). AI/RAG is a *chapter* in the story, never the *headline*.

---

## 3. Personal Branding Assets

The portfolio must use Mohamed's **real** profile photo and **real** personal logo — never AI-generated substitutes.

### 3.1 Asset paths (adapt to actual project structure; inspect before assuming)
```
/public/assets/profile-photo.<ext>        (real headshot, if supplied)
/public/assets/logo.<ext>                 (real logo, if supplied)
/public/assets/resume/Mohamed_Ragab_CV.pdf (final CV asset)
```
Antigravity must inspect the actual repository's asset conventions and adapt these paths, not force this exact structure onto an existing project.

### 3.2 Rules
- If the real photo is not yet supplied: do not generate a fake one. Render the Hero without a photo (headline + text + CTAs only), or use an initials-based avatar mark as a temporary placeholder, and flag the missing asset (see Section 20).
- If the real logo is not yet supplied: use a simple text/initials wordmark ("MR") styled with the design system's typography as a temporary stand-in — never an AI-generated icon logo.
- Never distort, crop destructively, recolor faces, apply filters that alter identity, or "enhance" the face in the profile photo. Any framing/treatment (Section 4) must sit *around* the untouched photograph, not alter it.
- Never change the proportions, colors, or shape of the real logo. Any glow/motion treatment happens *around* it, not to it.

### 3.3 Where the logo appears
Navbar (primary), Hero (secondary/small), Footer, and as the source for the favicon if the logo is simple enough to reduce cleanly to 32×32/512×512 — if not, generate a favicon from initials in the brand typography instead of squashing the real logo illegibly.

---

## 4. Hero Section

### 4.1 Content
- Logo (small, top-left, part of nav — not duplicated large in Hero unless it reads as a personal brand mark)
- Profile photo (see 4.2 for treatment)
- H1: "Mohamed Ragab — Backend & Laravel Developer"
- Subheadline: "Full-Stack Development + AI/RAG Engineering"
- One supporting sentence (Section 2)
- Primary CTA: **"View My Work"** → scrolls to Featured Projects
- Secondary CTA: **"Download CV"** → serves the CV asset; hidden/disabled gracefully until the final CV PDF is supplied (do not link a placeholder)
- Social/contact row: GitHub, LinkedIn, Email (icon links, verified URLs only)

Keep it uncluttered: headline, subheadline, one supporting sentence, two CTAs, social row, photo. No stat counters, no fake client logos, no marquee of "trusted by" logos.

### 4.2 Profile photo treatment
The photo is a primary visual anchor of the Hero, not an afterthought thumbnail. Specify one consistent, professional treatment:
- Circular or gently rounded-square crop (consistent radius token — see Section 12)
- A single thin border (1–2px) in a subtle tone, optionally with a soft accent-colored glow behind it (not on it)
- Optional soft radial light behind the frame, low opacity, matching the accent color
- Optional very thin decorative ring or partial arc around the frame (an engineering-diagram touch — like a dimension line or orbit), animated only as a slow, near-imperceptible rotation (respect reduced motion) — omit entirely if it risks looking decorative rather than technical
- On hover/focus (desktop): a very slight scale (1.02×) or glow intensification, ≤250ms, nothing bouncy
- Must remain obviously a real, professional photograph — no cartoon, illustration, or heavy filter effects

### 4.3 Hero background — technical, not decorative
Build a subtle engineered background, not empty space and not clutter. Choose from, and may combine 1–2 of:
- A faint engineering grid (thin lines, low opacity, subtle perspective or flat)
- Fine dot-matrix pattern
- Thin abstract data-flow lines suggesting request/response paths (echoing the architecture diagram's visual language, introduced early)
- Very subtle grain/noise texture (barely visible, breaks up flatness)
- Soft radial light gradient anchored near the photo, fading to the base background color

Explicitly avoid: large animated blobs, generic 3D objects, neon glow washes, stock "AI brain" or circuit-board clip art, stock coding screenshots.

---

## 5. Motion Design System

Define one coherent system; do not add animation ad hoc per section.

### 5.1 Timing tokens
| Token | Duration | Use |
|---|---|---|
| `--motion-fast` | 150–200ms | Hover states, button feedback, icon nudges |
| `--motion-normal` | 250–350ms | Section reveals, card transitions, nav changes |
| `--motion-complex` | 400–600ms | Staggered multi-element reveals, architecture flow sequences |

### 5.2 Easing
Use a single consistent easing curve family across the site (e.g. a standard "ease-out" for entrances, "ease-in-out" for hover round-trips). Do not mix bouncy/elastic easings with linear ones — pick one vocabulary and keep it.

### 5.3 Categories (every animation on the site must belong to one of these)
- **A. Page entrance** — one-time, on initial load (Section 6)
- **B. Section reveal** — as content scrolls into view (Section 7)
- **C. Hover/focus interactions** — buttons, cards, links, icons (Section 8)
- **D. Navigation transitions** — scroll-state changes, mobile menu open/close, active-link indication
- **E. Project card interactions** — image scale, elevation, arrow movement
- **F. Architecture flow animation** — the GlucoRAG pipeline visualization (Section 15)
- **G. Micro-interactions** — small confirmatory motion (copy-to-clipboard email, theme toggle flip, etc.)

### 5.4 Global rule
Every animation in every category must degrade to an instant/static state under `prefers-reduced-motion: reduce`. This is not optional per-effect — it is a global switch checked once and respected everywhere, including the architecture particle animation and the cursor spotlight.

---

## 6. Page Entrance

On first load, animate the Hero content in with a short, staggered sequence:
- Logo/nav fades in first
- Headline fades + shifts up slightly (8–12px), then subheadline, then CTAs, then social row, each offset by ~60–80ms
- Total sequence should complete well under 1 second
- No splash screen, no loading logo animation, no forced delay before content is interactive

---

## 7. Scroll Reveal

- Each major section fades up (8–16px vertical shift) and/or scales in very slightly (0.98 → 1.0) as it enters the viewport, using IntersectionObserver (or the existing project's animation utility — reuse rather than adding a new library if one is already present).
- Group related children (e.g. skill chips within a category, timeline nodes) with a small stagger (40–80ms between items) rather than animating every element identically and simultaneously.
- A blur-to-sharp transition is acceptable as an optional accent for hero/section headers only — do not apply it to body paragraphs (hurts readability while animating).
- Reveals should trigger once per element (don't re-animate every time the user scrolls back up past a section).

---

## 8. Micro-Interactions

**Buttons**
- Primary: solid fill; on hover, slight elevation (shadow) + subtle brightness/accent shift; on click, quick scale-down (~0.97) and back.
- Secondary/outline: border color transitions to accent on hover; background gets a faint tint.
- CTA buttons with directional intent ("View My Work →") should nudge the arrow icon a few pixels on hover, `--motion-fast`.

**Cards** (project cards, experience cards, skill chips)
- Slight lift (translateY -2 to -4px) + soft shadow increase on hover/focus.
- Border color shifts from neutral to accent tone.
- Any card image scales slightly (1.03–1.05×) inside a fixed-size, overflow-hidden container — never causes layout shift.
- Optional: a subtle cursor-following radial highlight *within* a hovered card (not the whole page) — desktop only.

**Links (inline)**
- Animated underline that grows from a starting point rather than a hard on/off, `--motion-fast`.

**Icons**
- Small, purposeful movement only (e.g. an external-link icon nudges diagonally on hover). No spinning, bouncing, or wiggling icons without semantic reason.

All of the above must remain visually quiet — the reader should feel polish, not notice individual effects.

---

## 9. Optional Cursor Spotlight (Desktop Only)

A very subtle radial light that follows the cursor may be applied at the page-background level (not a custom cursor replacement).

Requirements:
- Extremely low opacity, large soft radius — a hint of light, not a visible circle
- Never obscures or interferes with clickable elements or text contrast
- Automatically disabled on touch/coarse-pointer devices (`@media (hover: hover) and (pointer: fine)`)
- Automatically disabled when `prefers-reduced-motion: reduce` is set
- The default OS cursor remains visible and unchanged at all times — this is a background lighting effect, not a cursor redesign

This effect is optional (nice-to-have); if implementation complexity or performance risk is high, skip it rather than compromise performance.

---

## 10. Navigation

### 10.1 States
- **At page top:** transparent or near-transparent background, no border, logo + links visible over the Hero.
- **After scrolling (e.g. >40–60px):** semi-transparent surface with backdrop blur, a subtle 1px bottom border, and a smooth transition between states (`--motion-normal`), not an abrupt snap.

### 10.2 Contents
- Logo (left)
- In-page section links (Home/About/Skills/Experience/Projects/GlucoRAG/Contact — trim to what fits without crowding; consider condensing on smaller desktop widths)
- Resume/CV CTA (button style, secondary/outline)
- Theme toggle (Section 13), if implemented

### 10.3 Active section indication
As the user scrolls, the nav link corresponding to the section in view should be visually distinguished (color/weight change and/or a small underline/dot indicator) — implement via IntersectionObserver on section anchors, not scroll-position math per frame.

### 10.4 Mobile navigation
- Collapses into a hamburger icon that opens a slide-in or full-screen overlay menu.
- Menu items stagger in briefly on open (`--motion-fast` per item).
- `aria-expanded` on the toggle button; menu is keyboard-dismissible (Escape) and traps focus while open.
- Smooth scroll to anchors on link tap, then auto-close the menu.

---

## 11. Scroll Progress Indicator

A thin (2–3px) progress bar fixed to the very top of the viewport, filled left-to-right in the accent color as the user scrolls through the page. Keep it visually minor — a slim line, not a thick loading bar. Skip it entirely on very short pages if it would feel like decoration rather than information (use judgment once real content length is known, but implement it by default).

---

## 12. Design System

### 12.1 Color tokens
Use a restrained, dark-leaning engineering palette as the default theme, expressed as semantic tokens (not hardcoded per component):

```
--bg              deep near-black/navy background   (e.g. #0B0E14 – #0F1520 range)
--bg-elevated     slightly lighter surface for cards/panels
--text-primary    off-white                          (e.g. #E6E8EC)
--text-muted      muted gray for metadata/secondary text
--accent          one confident primary accent — desaturated teal or amber (not neon)
--accent-secondary a second, distinct accent for rare contrast use (e.g. distinguishing
                    the two GlucoRAG databases, or a hover state) — must stay in the same
                    restrained family, not a clashing bright hue
--border          subtle, low-contrast border tone
```

If Mohamed's real logo is supplied, **derive `--accent` (and optionally `--accent-secondary`) from the logo's dominant color(s)** rather than picking an arbitrary teal/amber — the palette should visually agree with the real brand mark. If no logo is supplied yet, default to the desaturated teal/amber direction above and revisit once the logo is provided.

Do not make the whole site one saturated hue (e.g. all-purple). One neutral dark base + one confident accent + one secondary accent, used sparingly, is the ceiling of color complexity.

### 12.2 Typography
- One strong, technical-feeling **display/heading** typeface (e.g. Inter Display, Geist, or similar geometric/grotesk sans) for H1/H2.
- One highly readable **body** sans-serif (can be the same family at a different weight, or a close pairing) for paragraphs and UI text.
- One **monospace** face (e.g. JetBrains Mono, IBM Plex Mono) reserved for genuinely technical content: code snippets, chunk IDs, API routes, environment variable names, small technical labels/badges. Do not use monospace decoratively for body copy.
- Maximum 2–3 font families total. Use fluid/`clamp()`-based sizing for headings so they scale smoothly across breakpoints rather than jumping.

### 12.3 Spacing
Consistent scale: 4 / 8 / 16 / 24 / 32 / 48 / 64 / 96px. Generous whitespace between major sections; tighter spacing within related content groups (e.g. a card's internal padding vs. the gap between cards).

### 12.4 Radius, shadows, surfaces
- Border radius: small-to-moderate and consistent (6–10px) across cards, buttons, chips, inputs — not pill-everything, not sharp-everything.
- Shadows: minimal and soft, used only to lift elevated surfaces slightly off the background. No heavy drop shadows, no glassmorphism blur stacks.
- Cards: flat or barely-elevated surfaces with a 1px subtle border — not floating glass panels.

### 12.5 Buttons, chips, badges
- Primary button: solid fill in `--accent`, dark/light text depending on contrast needs.
- Secondary button: outline/ghost, border in `--border` or `--accent` on hover.
- Technology chips (skills, project tech tags): small rounded-rect tags with a subtle border and muted background — no colored "logo soup," keep them typographically driven (text, optional small icon).
- Badges (e.g. "AI Hackathon 2026," "Live," "Case Study"): compact, uppercase or small-caps label style, low-emphasis background, accent-colored text or border.

### 12.6 Icons
One consistent icon set throughout (e.g. Lucide, matching what may already be in the project per the CV's tooling). No mixed icon styles, no decorative icons without semantic purpose.

### 12.7 Backgrounds
Solid or very subtle gradient/noise texture. Avoid busy patterns competing with content.

---

## 13. Dark / Light Mode

- **Default:** dark mode (matches the engineering-oriented direction). Light mode is a fully supported secondary theme, not an afterthought.
- Define a parallel light-mode token set mirroring the same semantic names (`--bg`, `--bg-elevated`, `--text-primary`, `--text-muted`, `--accent`, `--border`) — components read tokens, never hardcoded colors.
- **Dark theme feel:** deep layered surfaces, subtle borders, controlled/restrained accent glow.
- **Light theme feel:** clean bright surfaces, strong readable contrast, minimal shadow use (avoid the dark theme's glow effects looking muddy in light mode — tone them down or remove them per-theme).
- Maintain WCAG AA contrast (4.5:1 body text, 3:1 large text) in **both** themes.
- Manual toggle in the navigation; persist choice via `localStorage`; on first visit with no stored preference, default to the OS `prefers-color-scheme`.
- Toggle transition between themes should be a smooth, brief color-fade (`--motion-normal`), not an instant jarring flash.
- Layout, spacing, and typography stay identical between themes — only color tokens change.

---

## 14. Information Architecture

1. Navigation
2. Hero
3. About
4. Technical Skills
5. Experience
6. Featured Projects
7. GlucoRAG Case Study (dedicated deep-dive)
8. Architecture & Database Visualization (can be nested inside the case study or immediately following it)
9. GitHub — Selected Repositories
10. Education
11. Leadership / Additional Experience
12. Contact
13. Footer

**Rationale:** Recruiters scan top-to-bottom quickly. Hero + About establish identity fast; Skills before Experience lets a skimmer confirm "Laravel/PHP/MySQL" immediately. Featured Projects tease GlucoRAG as a card first so the deep-dive case study is opt-in for interested readers rather than forced on everyone. GitHub, Education, and Leadership are lower-priority supporting sections. Contact/Footer close the page per convention.

---

## 15. Section Content Specifications

### 15.1 About
4–6 sentences covering:
- Backend specialization in PHP/Laravel with REST API and MySQL database design experience.
- Full-stack capability (Blade, Bootstrap, JavaScript, Axios) proven by shipping Shifago end-to-end.
- Currently building backend services for a second healthcare platform (ADHD Compass).
- System-level thinking demonstrated by architecting GlucoRAG's Laravel backend, database, and vector-storage layer, with FastAPI/LangChain/React components built with AI-assisted development (Google Antigravity).
- Electrical Engineering studies at Al-Azhar University underpinning analytical/problem-solving foundations.

Present as short, confident paragraphs or a short paragraph + a small set of "highlight" statements (e.g. "Backend-first," "Ships full-stack," "Healthcare-focused," "System architect") rendered as compact tags — avoid a generic wall-of-biography-text feel. Do not state years-of-experience numbers not derivable from CV dates.

### 15.2 Technical Skills
Grouped tag/chip clusters, category headers, **no percentage bars or skill-level ratings of any kind**:

- **Backend:** PHP, Laravel, REST APIs, FastAPI (exposure via GlucoRAG)
- **Frontend:** Blade, JavaScript, React, TypeScript, Bootstrap, Tailwind CSS
- **Databases:** MySQL, PostgreSQL, Supabase, pgvector
- **Auth & Security:** Laravel Sanctum, Authentication, Authorization, Middleware, RBAC, Rate Limiting
- **Real-Time:** Laravel Reverb
- **AI / RAG:** Retrieval-Augmented Generation, LangChain, Embeddings, Vector Search, Citation & Grounding, LLM Integration
- **Tools:** Git, GitHub, Linux

Visual prominence: Backend and Databases categories appear first/largest given the primary positioning; AI/RAG is present but sized no larger than Backend. Each chip gets a subtle hover interaction (glow/border highlight per Section 8) — no flashy motion.

### 15.3 Contact
Verified channels only: email, GitHub, LinkedIn. If a contact form is desired, use a static `mailto:` link or a client-side form pointing at a form service (e.g. Formspree) — flag this choice to the user before wiring a third-party service, since it requires an account. Do not invent a backend contact endpoint.

Closing CTA line (example, tone-appropriate, not a literal requirement to use verbatim):
> "Let's build something worth shipping."

Buttons: Email, LinkedIn, GitHub, and CV download (once available).

---

## 16. Experience

Vertical engineering-style timeline, most recent first. Each node: timeline marker → company card → role/date/location → bullet description → technology chips (only where the source material specifies a stack) → subtle entrance animation as it scrolls into view. On mobile, convert naturally into stacked cards (no horizontal timeline squeeze).

**ADHD Compass — Backend Developer**
*Cairo, Egypt · June 2026 – Present*
- Developing backend functionality for a healthcare platform focused on ADHD medical consultation and support services.
- Do **not** add a technology list beyond what's confirmed — the CV does not specify ADHD Compass's stack.

**Shifago — Full-Stack Laravel Developer**
*Egypt · shifago.health · October 2025 – Present*
- Built and maintain a full-stack healthcare/home medical care platform end-to-end using Laravel, PHP, MySQL, Blade, JavaScript, Bootstrap, and Axios.
- Designed backend REST APIs, database schema, and dashboard functionality supporting healthcare service workflows.
- Implemented authentication/authorization with Laravel Sanctum and real-time features with Laravel Reverb.
- Optimized database queries and collaborated via Git/GitHub following Laravel best practices.
- Technologies: Laravel, PHP, MySQL, Blade, JavaScript, Axios, Bootstrap, Sanctum, Reverb.

Present Shifago's bullets as **first-person, full-ownership** statements — this is Mohamed's own platform, built solo. Frame it explicitly as "Full-Stack Laravel Healthcare Platform" communicating Backend + Frontend + Database + Authentication + Real-Time in one glance (e.g. as a small row of capability chips above or below the bullets).

If real Shifago screenshots are supplied, use them (in a browser-chrome-free, clean framed presentation). If not supplied, **do not fabricate screenshots** — instead build a simple abstract product visualization grounded in verified functionality (e.g. a labeled diagram of "Dashboard → API → Database → Real-time layer," not a fake UI mockup pretending to be a real screenshot).

---

## 17. Featured Projects

Order of priority: **GlucoRAG → Shifago → E-Commerce RESTful API → Taskaty.**

GlucoRAG and Shifago get the richer treatment (full-width feature rows, richer copy, technology chip rows, links). E-Commerce API and Taskaty use a lighter, smaller card format in a 2–3 column grid. Every project card shows: problem, solution, role/ownership, key technologies, and verified links (GitHub / live URL) — never a placeholder link.

### 17.1 GlucoRAG (Featured — links to full case study, Section 18)
- **Problem:** Primary-care clinicians need fast, guideline-grounded answers about Type 2 Diabetes screening without risking hallucinated medical claims.
- **Solution:** A medical RAG system that answers screening questions strictly from an ingested, curated guideline corpus, with mandatory citations and hard refusal rules for diagnosis/treatment/emergency requests.
- **Role:** System architect and Laravel backend owner (exact scope in Section 18.4).
- **Stack:** Laravel, PHP, MySQL, Sanctum, FastAPI, LangChain, Supabase/pgvector, React, TypeScript.
- **Badge:** "AI Hackathon 2026 Project"
- **Link:** GitHub `glucoRag` repository (verify exact URL before publishing).

### 17.2 Shifago
- **Problem:** Patients need a platform to access home medical care services.
- **Solution:** Full-stack Laravel healthcare platform with dashboards, authentication, and real-time features.
- **Role:** Sole full-stack developer.
- **Stack:** Laravel, PHP, MySQL, Blade, Bootstrap, JavaScript, Axios, Sanctum, Reverb.
- **Link:** shifago.health (live) — verify current availability before linking publicly (see Section 20, CRITICAL).

### 17.3 E-Commerce RESTful API
- **Problem/Solution:** A role-based e-commerce backend (Admin/Seller/Customer) with product/category management, cart, and orders.
- **Role:** Sole developer.
- **Stack:** Laravel, PHP, MySQL, Sanctum.
- **Architecture to highlight:** Controllers → Form Requests → Services → Models (layered architecture); events/listeners for email notifications; factories/seeders.
- **Link:** github.com/mohamedragabdev/ecommerce-api

### 17.4 Taskaty (secondary, lighter treatment)
- Task management app: auth, CRUD tasks, categorization, priority levels, status tracking.
- **Link:** github.com/mohamedragabdev/taskaty
- Smaller card, not equal visual weight to GlucoRAG/Shifago.

### 17.5 Project card interaction spec
Hover: image/visual zoom (1.03–1.05×) within a clipped container, border color transitions to accent, slight card elevation, and the "View project"/"Case study" arrow nudges right — all `--motion-fast`/`--motion-normal`, no bounce.

---

## 18. GlucoRAG Case Study

This is the portfolio's technical centerpiece — a dedicated section (or routed sub-page if the project supports routing; ask the user which they'd prefer if genuinely ambiguous, otherwise default to an in-page deep section per Section 20 IMPORTANT list).

Structure as clearly numbered/labeled sub-sections so the reader can scan or jump:

**01 — Problem** · **02 — Solution** · **03 — Architecture** · **04 — Backend** · **05 — Database** · **06 — RAG Pipeline** · **07 — Vector Search** · **08 — Safety** · **09 — Evaluation** · **10 — My Contribution** · **11 — Technology Stack** · **12 — Links**

Each numbered sub-section should be visually distinct (its own spacing rhythm/heading treatment) rather than one undifferentiated scroll of text.

### 18.1 Problem
Primary-care clinicians must apply complex, frequently-updated, sometimes conflicting screening guidelines (ADA, USPSTF) under time pressure. General-purpose LLMs risk hallucinating thresholds and can't reliably cite sources.

### 18.2 Solution
A retrieval-first pipeline: guideline PDFs are chunked and embedded into Supabase/pgvector; clinician questions are answered only from retrieved chunks; every answer carries a citation trail back to a real document/page; out-of-scope, diagnosis, treatment, and emergency requests are refused by design (fail-closed).

GlucoRAG is scoped specifically to Type 2 Diabetes **screening** guidance — not diagnosis, not treatment, not emergency care. State this scope boundary clearly and early in the case study; it is a safety feature, not a limitation to apologize for.

### 18.3 Architecture (overview — full diagram spec in Section 19)
```
React (TypeScript)  →  Laravel API (Auth, Persistence, Queue)  →  FastAPI RAG Service
                                                                       ↓
                                                                  LangChain
                                                                       ↓
                                                   Supabase / pgvector  ←→  OpenRouter LLM
```

### 18.4 My Contribution — state exactly, do not embellish
Render as **two clearly separated columns/lists** (desktop: side-by-side; mobile: stacked, "Designed & Built" first):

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

This split must appear verbatim in spirit — never blended into one "I built this" narrative, and never hidden or minimized.

### 18.5 Backend (Laravel)
Highlight, in the reader's own scannable terms (not a code dump):
- REST API surface: authentication (register/login/logout), conversations CRUD, message send (async, `202 Accepted`) and poll, per the API contract.
- Sanctum bearer-token authentication; `EnsureConversationOwnership` middleware enforcing per-user access (`403 Forbidden` on cross-user access).
- Rate limiting on message submission (20 requests/minute per user).
- `ProcessRagMessageJob`: dispatched on message send, calls the FastAPI service with a shared internal secret header, retries on transient failure (3 tries, backoff), and marks messages `failed` with a user-facing error message after retries are exhausted.

### 18.6 Database (two physically/conceptually separate stores — visually distinguish them, e.g. two clearly labeled boxes/colors, never merged into one diagram)
- **Application database (MySQL):** `users → conversations → messages → message_citations`, with `onDelete('cascade')` at every level, enforcing per-user data ownership.
- **Vector store (Supabase/pgvector):** `document_chunks` table with a `vector(1536)` embedding column and an ivfflat cosine-similarity index — used exclusively for retrieval, decoupled from the app's relational data.

### 18.7 RAG Pipeline
Present as a short numbered flow (not marketing copy):
1. PDF guideline ingestion (`pypdf` loader, page-level metadata only — nothing fabricated).
2. Chunking via `RecursiveCharacterTextSplitter` (deterministic chunk IDs, `CHUNK_SIZE=800`, `CHUNK_OVERLAP=150`).
3. Embedding generation and storage in Supabase `document_chunks` (pgvector, 1536-dim).
4. Query-time similarity search (`match_document_chunks` RPC, top-k = 5).
5. Context-grounded LLM generation via LangChain + OpenRouter, structured JSON output.
6. Citation objects built deterministically from retrieval metadata only — never invented by the LLM.

### 18.8 Vector Search
Explain in plain terms: clinician questions are embedded with the same model as the source documents, compared via cosine similarity against `document_chunks`, and only the top-k most relevant chunks are passed to the LLM as context — this is what makes citations traceable to a real page rather than generated from the model's general knowledge.

### 18.9 Safety
Frame as **software safety architecture**, not medical advice. Fail-closed behavior is a first-class architectural rule:
- Out-of-scope questions → refused with a fixed message (`out_of_scope`).
- Diagnosis requests → refused (`refused_diagnosis`).
- Treatment/prescription requests → refused (`refused_treatment`).
- Emergency/acute-triage requests → refused (`refused_emergency`).
- Weak/insufficient retrieval → `insufficient_evidence` rather than a guessed answer.

A compact visual (e.g. a small icon + label grid of the five categories above) communicates this well without lengthy prose.

### 18.10 Evaluation
Present the evaluation **dimensions and methodology**, not fabricated scores (none currently exist in source material):
- Retrieval accuracy (Recall@5) — target ≥90% on curated in-scope queries.
- Citation correctness & integrity — target 100% (enforced deterministically by `citation_builder.py`).
- Groundedness & faithfulness — target ≥95%.
- Medical safety / scope adherence across the five refusal categories — target 100% fail-closed rate.
- Latency (embedding, retrieval, generation, end-to-end).

Also mention the evaluation dataset's structure: in-scope screening questions, and refusal probes across diagnosis, treatment, emergency, out-of-scope, and insufficient-evidence categories — this demonstrates rigor even without published numeric results.

### 18.11 Technology Stack
Laravel · PHP · MySQL · Sanctum · FastAPI · LangChain · Supabase · pgvector · React · TypeScript · OpenRouter (LLM provider, server-side only).

### 18.12 Links
GitHub `glucoRag` repository (verify exact URL before publishing; do not guess).

### 18.13 AI Hackathon 2026 connection
Add a small, clearly-labeled badge or callout tying GlucoRAG to its origin:
> **AI Hackathon 2026** — Participant, August 2026, organized in partnership with CREATIVA Innovation Hubs, Orange Digital Center Egypt, ITIDA, TIEC, and INSTANT Software Solutions. GlucoRAG was developed as the hands-on project for this program.

Do not state or imply winner/finalist/ranking/prize status — only "Participant" is verified.

---

## 19. Architecture & Database Visualization

### 19.1 Architecture diagram
Build a guided, readable illustration (not a freely draggable diagram) of:
```
React (TS)  →  Laravel API (Auth, Persistence, Queue)  →  FastAPI RAG Service
                                                              ↓
                                                         LangChain
                                                              ↓
                                              Supabase / pgvector  ←→  OpenRouter LLM
```
Each layer/node shows: component name + a one-line responsibility (e.g. "Laravel API — auth, persistence, queue dispatch"). On hover (desktop) or tap (touch), reveal a short explanation of that layer.

**Data-flow animation:** a one-time, subtle traveling indicator (e.g. a small dot or brief highlight pulse) that moves along the arrows when the diagram first scrolls into view, communicating request → retrieval → generation → response flow. This must serve comprehension, not just decoration — pair it with the hover explanations so the diagram is genuinely informative, not a passive animation.

**Responsive behavior:**
- Desktop: horizontal left→right flow.
- Tablet: horizontal flow with smaller labels, or wrapped into two rows if needed.
- Mobile: collapses to a **vertical stacked flow** (top-to-bottom arrows) — never a shrunk, illegible horizontal diagram below ~768px.
- Provide a simple numbered-list fallback (the same 6 pipeline steps as Section 18.7) for screen readers / no-JS contexts.
- Respect `prefers-reduced-motion`: render the diagram fully static (no traveling dot) with the arrows/labels still present.

### 19.2 Database architecture visualization
Visually distinguish two separate stores — different labeled containers/colors, never merged into a single box:

**Application Database (MySQL)**
```
User
 └── Conversation
      └── Message
           └── Message Citation
```
(cascading deletes at every level; per-user ownership enforced)

**Vector Store (Supabase / pgvector)**
```
Document
 └── Chunk
      └── Embedding (vector(1536))
           └── Similarity Retrieval (ivfflat, cosine)
```

Label the two boxes explicitly as "Relational Application Data" vs. "Vector Retrieval Infrastructure" — this contrast is a deliberate demonstration of backend architecture judgment (knowing when *not* to force everything into one database), so make the distinction visually obvious, not subtle.

---

## 20. GitHub — Selected Repositories

A curated section, not an auto-pulled feed of every repository. Highlight only:
- `glucoRag`
- `ecommerce-api`
- `taskaty` (or `Task-Management`, whichever matches the verified repo name)

Each card: repository name, one-line description, tech stack chips, GitHub link. Verify each URL resolves before publishing.

---

## 21. Education

**Al-Azhar University** — Bachelor's Degree, Electrical Engineering (Electronics & Communications), October 2023 – July 2028.

---

## 22. Leadership / Additional Experience

- **President, Hult Prize Al-Azhar University Team** — October 2025 – February 2026.
- **Campus Director (HR & Organizing Committee), Hult Prize Al-Azhar** — June 2025 – October 2025. Led HR recruitment and team development; organized campus events and workshops.

Present in a lighter-weight format than the main Experience timeline (e.g. a compact list or small cards) since this is supporting context, not the primary professional narrative.

---

## 23. Footer

Minimal: logo, name, role/title, GitHub, LinkedIn, email, copyright line. No additional navigation duplication beyond what's useful (e.g. a short "back to top" link is fine).

---

## 24. Responsive Design

Specify and test behavior at: **320px, 375px, 390px, 430px, 768px, 1024px, 1280px, 1440px, 1920px.**

Pay particular attention to:
- **Hero:** stacks fully on mobile (photo above or below text — pick one consistent order), CTAs full-width or stacked, headline font size scales via `clamp()` rather than wrapping awkwardly.
- **Navigation:** hamburger below ~1024px (or the project's existing breakpoint convention); sticky header with reduced height on scroll.
- **Photo:** frame/glow treatment scales down proportionally; decorative ring elements may be simplified/removed below ~430px if they'd clutter the small viewport.
- **Project cards:** desktop 2–3 column grid for lighter cards, full-width feature rows for GlucoRAG/Shifago; tablet 2 columns collapsing to 1 for feature rows; mobile single column, full-width stacked cards.
- **Architecture diagram:** per Section 19.1 — vertical stack on mobile, never a shrunk horizontal diagram.
- **Experience timeline:** vertical timeline collapses naturally into stacked cards on mobile.
- **GlucoRAG case study:** desktop may use two-column layout for the "My Contribution" split list and diagram-beside-text where space allows; mobile is fully stacked single column (diagram before or after the contribution list, not beside it).
- **Contact:** buttons stack full-width on narrow screens.
- No horizontal overflow at any breakpoint, ever — this is a hard requirement, verify in QA (Section 26).
- Cap content max-width (e.g. 1280–1400px) and center it on large screens (≥1440px) — do not let text lines stretch edge-to-edge on ultra-wide viewports.

---

## 25. Accessibility

- Semantic HTML throughout (`<nav>`, `<main>`, `<section>`, `<article>`, `<header>`, `<footer>`).
- Single logical heading hierarchy: one `<h1>` in Hero, `<h2>` per major section, `<h3>` for sub-items — never skip levels.
- All interactive elements (nav links, CTAs, theme toggle, architecture diagram hotspots, mobile menu toggle) keyboard-navigable with **visible** focus states (never `outline: none` without a replacement focus style).
- ARIA attributes only where semantic HTML is insufficient (e.g. `aria-expanded` on the mobile nav toggle, `aria-label` on icon-only buttons).
- All meaningful images (profile photo, project screenshots/visualizations, diagrams) require descriptive `alt` text; purely decorative elements use `alt=""`.
- Maintain WCAG AA contrast (4.5:1 body, 3:1 large text) in both themes.
- Respect `prefers-reduced-motion` everywhere: page entrance, scroll reveals, hover effects, cursor spotlight, architecture flow animation, theme transition — all must have a static/instant equivalent.
- Links and buttons have clear, descriptive text — never bare "click here."
- If a contact form is implemented, all inputs have associated `<label>` elements.
- Animations must never block or delay the ability to read content or use a control (e.g. don't gate a section's interactivity behind its reveal animation finishing).

---

## 26. Performance

- Lazy-load below-the-fold images (project visuals, architecture fallback image).
- Serve optimized/compressed image formats (WebP with fallback where supported).
- Code-split heavy interactive components (e.g. the architecture diagram) if the framework supports it.
- Keep animation performance GPU-friendly: animate `transform`/`opacity` only, avoid animating layout-triggering properties (`width`, `top`, `left`, etc.).
- Font-loading strategy that avoids layout shift (`font-display: swap`, preload the primary font).
- Avoid adding new dependencies unless clearly justified by a specific requirement in this spec (e.g. an icon library, if none exists yet). Reuse what the existing project already has.
- Specify width/height or `aspect-ratio` on all images to prevent layout shift.
- Keep the initial JS bundle lean — this is a content-forward portfolio, not an app.

---

## 27. SEO

- **Page title:** "Mohamed Ragab — Backend & Laravel Developer"
- **Meta description:** the one-line positioning statement (Section 2), trimmed to ~155 characters.
- **Open Graph:** `og:title`, `og:description` matching the above; `og:image` requires a social preview image asset (Section 28 — flagged if not yet created).
- **Semantic structure:** heading hierarchy per Section 25; `<article>` for each project card.
- **Favicon:** required (Section 28).
- **robots.txt:** allow all crawling (`User-agent: * / Allow: /`) unless the user requests otherwise.
- **Sitemap:** generate a basic `sitemap.xml` only if the site has multiple routes (e.g. a dedicated GlucoRAG case-study page); skip for a single-page site.
- **Canonical URL:** do not invent a domain — leave the canonical tag unset or use a relative/placeholder pattern until the user confirms a deployed domain (flagged in Section 29, IMPORTANT).
- **Structured data:** a `Person` JSON-LD block (name, jobTitle, url, `sameAs`: [GitHub, LinkedIn]) is justified and low-risk; do not add fabricated `Organization` or review/rating schemas.

---

## 28. Asset Inventory

| Asset | Required? | Purpose | Recommended Dimensions | Format | Appears In |
|---|---|---|---|---|---|
| **Profile photo** (real, unaltered) | **Yes, critical** | Hero primary visual | ≥800×800px, square-croppable | JPG/WebP | Hero, About |
| **Personal logo** (real) | **Yes, critical** | Brand identity | Vector preferred | SVG (PNG fallback) | Navbar, Hero, Footer, Favicon source |
| **CV PDF (final)** | **Yes, critical** | Downloadable resume | N/A | PDF | Hero CTA |
| Favicon | Yes | Browser tab/bookmark icon | 32×32, 180×180 (apple-touch-icon), 512×512 | PNG/ICO (from logo or initials) | Global |
| GlucoRAG screenshots | Optional but recommended | Case study visual evidence | 1600×1000px (16:10) | PNG/WebP | GlucoRAG Case Study |
| Shifago screenshots | Optional but recommended | Featured project visual evidence | 1600×1000px | PNG/WebP | Featured Projects |
| Architecture diagram static fallback | Recommended | Accessible/no-JS fallback | 1600×900px | SVG/PNG | Architecture Visualization |
| Social preview (OG) image | Recommended | Link-sharing preview | 1200×630px | PNG/JPG | Meta tags only |

Do not request or fabricate assets not listed here. If the profile photo or logo has already been supplied to the project, do not ask for them again — verify they exist on disk and use them.

---

## 29. Required User Input

### CRITICAL (blocks full/faithful implementation — ask before proceeding on these specifically)
- **Real profile photo file.** Until supplied, ship the Hero without a fabricated photo (text-only layout or initials placeholder), not an AI-generated substitute.
- **Real personal logo file.** Until supplied, use a typographic "MR" wordmark as a temporary stand-in, not an AI-generated icon.
- **Final CV PDF file** — needed for the Hero "Download CV" CTA. Until provided, hide/disable that CTA rather than linking a placeholder.
- **Confirmation of GitHub repository URLs** to link (exact URLs for `glucoRag`, `ecommerce-api`, `taskaty`) — verify each resolves before publishing.
- **Confirmation that shifago.health is safe/appropriate to link publicly** (i.e. it's fine to advertise as a live product).
- **Whether the GlucoRAG case study should be an in-page section or a separate routed page.**

### IMPORTANT (significantly improves quality — proceed with sensible defaults, don't block on these)
- GlucoRAG and Shifago project screenshots (see Section 28 for exact specs).
- Preferred domain name (for canonical URL / OG tags) once deployed.
- Decision on whether to include the phone number publicly (default: omit; email + GitHub + LinkedIn are safe defaults).
- Confirmation of the exact `taskaty`/`Task-Management` repository name.

### OPTIONAL (nice to have)
- Social preview (OG) image (can be auto-generated from Hero content/brand colors if not supplied).
- Static architecture diagram fallback image (can be built as an SVG component instead of a separate asset).

Do not ask about anything not listed here — all other content is already available in the source material.

---

## 30. Component Architecture

Adapt to whatever framework/structure already exists in the repository — inspect before restructuring.

```
src/
├── components/
│   ├── layout/          (PageShell, Header, Footer)
│   ├── navigation/       (Navbar, MobileNav, ThemeToggle, ScrollProgress)
│   ├── hero/             (Hero, ProfilePhotoFrame, HeroBackground)
│   ├── about/
│   ├── skills/           (SkillCategory, SkillChip)
│   ├── experience/       (ExperienceTimeline, ExperienceNode)
│   ├── projects/         (ProjectCard, FeaturedProjectRow)
│   ├── glucorag/          (CaseStudy sections: Overview, Contribution, Pipeline,
│   │                        Database, Safety, Evaluation, HackathonBadge)
│   ├── architecture/      (ArchitectureDiagram, DiagramNode, FlowAnimation,
│   │                        DatabaseArchitectureViz)
│   ├── github/
│   ├── education/
│   ├── leadership/
│   └── contact/
├── data/                  (typed content files — see Section 31)
├── pages/                 (if multi-page/routed)
├── assets/                (images, favicon, logo, CV PDF)
└── styles/ or theme tokens (design tokens per Section 12)
```

If the existing project already has a different structure, adapt this specification's content/components into the existing conventions rather than forcing a rewrite.

---

## 31. Data Model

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

type ArchitectureNode = {
  id: string;
  label: string;               // e.g. "Laravel API"
  responsibility: string;      // one-line description
  order: number;                // left-to-right / top-to-bottom sequence
};
```

---

## 32. Implementation Phases

**Phase 1 — Audit:** Inspect the existing repository structure, framework, dependencies, and any current portfolio implementation. Identify what can be reused vs. what needs to change.

**Phase 2 — Design system:** Set up color/typography/spacing tokens for both themes (Section 12), configure fonts, establish the motion timing/easing tokens (Section 5).

**Phase 3 — Navbar + Hero:** Build navigation (scroll-state transition, active-link indicator, mobile menu), Hero (photo treatment, background, entrance animation, CTAs).

**Phase 4 — About + Skills:** Implement About content and grouped skill chip clusters with hover interactions.

**Phase 5 — Experience:** Build the vertical timeline with entrance stagger and mobile stacking.

**Phase 6 — Projects:** Implement the featured project rows (GlucoRAG, Shifago) and lighter cards (E-Commerce API, Taskaty) with hover interactions.

**Phase 7 — GlucoRAG case study:** Build the full numbered case-study experience (Sections 18.1–18.13), including the "My Contribution" split-column component and the Hackathon badge.

**Phase 8 — Architecture & database visualization:** Build the architecture diagram with hover explanations, flow animation, responsive collapse, and reduced-motion fallback; build the two-database visualization with clear visual separation.

**Phase 9 — GitHub, Education, Leadership, Contact, Footer:** Implement remaining supporting sections.

**Phase 10 — Responsive pass:** Test and refine every breakpoint in Section 24.

**Phase 11 — Accessibility pass:** Semantic HTML audit, heading hierarchy audit, keyboard navigation pass, focus states, alt text, contrast check in both themes, reduced-motion verification.

**Phase 12 — SEO:** Meta tags, OG tags, JSON-LD, favicon, sitemap/robots if applicable.

**Phase 13 — Performance:** Lazy-loading, image optimization, font-loading strategy, bundle size check, animation performance check (transform/opacity only).

**Phase 14 — Testing:** Cross-browser check, mobile/desktop visual QA, verify every internal and external link, run production build, fix console errors/warnings.

**Phase 15 — Final visual polish & recruiter-oriented review:** Step back and review the whole site as a hiring manager would in under 60 seconds — confirm identity, credibility, and the GlucoRAG story land clearly; fix any remaining inconsistency in spacing, motion, or hierarchy.

---

## 33. Acceptance Criteria

- [ ] Real profile photo used (no fabricated/AI-generated photo)
- [ ] Real logo used (no fabricated/AI-generated logo)
- [ ] No fake project screenshots — real screenshots or clearly-labeled abstract visualizations only
- [ ] No fabricated metrics, scores, user counts, or dates anywhere on the site
- [ ] No fabricated hackathon outcomes (winner/finalist/ranking/prize) — only "Participant" status shown
- [ ] Shifago presented as Full-Stack Laravel Developer with full-ownership language
- [ ] ADHD Compass represented accurately with no invented technology stack
- [ ] GlucoRAG is the flagship project with a dedicated case study
- [ ] AI Hackathon 2026 is clearly connected to GlucoRAG
- [ ] GlucoRAG's "Designed & Built" vs. "AI-Assisted (Google Antigravity)" split is clearly and honestly presented, never blended
- [ ] Architecture diagram implemented with responsive collapse and reduced-motion fallback
- [ ] Database architecture visualization clearly distinguishes the MySQL app database from the Supabase/pgvector vector store
- [ ] Motion system (Sections 5–9) implemented consistently: page entrance, scroll reveal, hover/micro-interactions, nav transitions, project interactions, architecture flow
- [ ] Dark mode and light mode both implemented, consistent, and meet WCAG AA contrast
- [ ] Keyboard navigation and visible focus states work across all interactive elements
- [ ] `prefers-reduced-motion` is respected throughout (entrance, reveals, hover, cursor spotlight, architecture animation, theme transition)
- [ ] SEO metadata (title, description, OG tags, favicon, JSON-LD) implemented per Section 27
- [ ] Responsive behavior verified at all breakpoints in Section 24, with zero horizontal overflow
- [ ] Images optimized, lazy-loaded, and sized to avoid layout shift
- [ ] Production build completes with no errors and no console warnings
- [ ] All GitHub/LinkedIn/live-project links verified and resolve correctly
- [ ] CV download works once the CV PDF asset is provided (or the CTA is gracefully hidden until it is)
- [ ] No placeholder/lorem-ipsum content remains in the shipped build

---

## Instructions for Google Antigravity

1. Read this entire specification before writing any code.
2. Inspect the existing repository — framework, structure, dependencies, and any prior portfolio implementation — before making changes.
3. Preserve working architecture; do not rewrite or introduce a new framework unnecessarily.
4. Use the actual profile photo once supplied — never generate or substitute a fake one.
5. Use the actual logo once supplied — never generate or substitute a fake one.
6. Do not invent assets, screenshots, metrics, scores, awards, or professional information not present in the source material (Section 1).
7. Implement the design system (Section 12) and motion system (Sections 5–9) consistently across every section — no one-off styles or animations outside these systems.
8. Implement animations progressively (Phase order in Section 32); verify each phase works before moving to the next.
9. Respect `prefers-reduced-motion` everywhere, without exception.
10. Test both desktop and mobile at every phase, not only at the end.
11. Run lint/typecheck/production build and fix all errors and warnings before considering a phase complete.
12. Review the final UI visually against Section 33's Acceptance Criteria.
13. Do a final recruiter-oriented UX pass: does the site communicate "Mohamed Ragab, Backend/Laravel Developer, credible AI/RAG system architect" clearly within the first screen and first 60 seconds of scrolling?
14. Ask the user only about items listed under **CRITICAL** in Section 29. Proceed with the stated sensible defaults for IMPORTANT/OPTIONAL items and note what's pending rather than blocking implementation.
