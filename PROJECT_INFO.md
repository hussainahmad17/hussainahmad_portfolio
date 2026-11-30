# PROJECT_INFO

Single source of truth for every personal fact used on this website.

**How to read this file**

- Values without a marker are **verified** — taken from your public GitHub profile and repositories on 2026-09-06.
- `[REQUIRED]` — the site needs this. It is currently missing, or a safe fallback is in use. Fill it in.
- `[CONFIRM]` — a value is in place but was inferred. Confirm it before you publish.

**Where these values live in code**

| Content | File |
| --- | --- |
| Identity, contact, links, availability | `src/data/site.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Skills / technical stack | `src/data/stack.ts` |
| AI engineering capabilities | `src/data/capabilities.ts` |
| Engineering process and principles | `src/data/process.ts` |
| Currently exploring | `src/data/now.ts` |
| Work experience | `src/data/experience.ts` |
| Education | `src/data/education.ts` |
| Testimonials | `src/data/testimonials.ts` |

Nothing on this site is invented. Every claim traces back to a public repository or to a field you fill in below. Sections whose data is empty do not render at all — the site never shows a placeholder to a visitor.

---

# Personal Information

- **Name:** Hussain Ahmad
- **Professional Title:** AI Software Engineer
- **Short Bio:** `[CONFIRM]` — currently: "AI Software Engineer building intelligent, production-ready software and autonomous AI systems." Derived from your GitHub bio: *"AI Software Engineer | Web Developer | Business Automation Expert"*.
- **Location:** Faisalabad, Pakistan
- **Email:** `[REQUIRED]` — **blocking.** The contact CTA and every mailto link stay disabled until this is set in `src/data/site.ts`.
- **Phone:** `[REQUIRED — optional]` — leave blank if you would rather not publish one.
- **LinkedIn:** https://www.linkedin.com/in/hussainahmaddev/
- **GitHub:** https://github.com/hussainahmad17
- **Production domain:** `[CONFIRM]` — currently `https://hussainahmad.me`, taken from the value you committed to `.env.example`. This is the fallback in `src/data/site.ts`. **`.env.example` is documentation only — Vercel never reads it.** To make it authoritative, set `NEXT_PUBLIC_SITE_URL` in Vercel's dashboard and redeploy.
- **Availability:** `[CONFIRM]` — currently: "Open to AI engineering roles and freelance work." Set to `null` in `src/data/site.ts` to hide the availability pill.
- **Timezone:** `[CONFIRM]` — currently PKT (UTC+5).
- **X / Twitter:** `[REQUIRED — optional]` — omitted from the site while blank.

---

# Professional Experience

## Position 1

- **Company:** Quantum Bytes Solution *(verified — listed on your GitHub profile)*
- **Role:** `[REQUIRED]`
- **Dates:** `[REQUIRED]` — start – end, or "Present"
- **Employment type:** `[REQUIRED]` — full-time / part-time / contract / internship
- **Location:** `[REQUIRED]` — on-site / remote / hybrid
- **Responsibilities:** `[REQUIRED]` — 3–5 concrete bullets
- **Achievements:** `[REQUIRED]` — measurable, verifiable outcomes only

> The Experience section renders from `src/data/experience.ts`, which is currently **empty**, so the section does not appear anywhere. Nothing false is shown. Fill this in to switch it on.

## Position 2 (add as many as apply)

- Company:
- Role:
- Dates:
- Responsibilities:
- Achievements:

---

# Projects

The site lists exactly three projects, in this order. Every description was written from the actual source code — not guessed. Each case study has a "concepts" section (see `concepts` in `src/data/projects.ts`) that explains every technique in plain words.

## 1. Scale Cart — System design in a working store

- **Repository:** https://github.com/hussainahmad17/System-Design (folder `projects/imtiaz_mart`)
- **Live URL:** https://scalecart.duckdns.org *(verified — responds over HTTPS)*
- **Verified stack:** React 19 + Vite + React Router; Node.js + Express 5 + Zod; MongoDB/Mongoose with multi-document transactions and Atlas Search; Redis (cache, shared rate limits, pub/sub); Nginx (reverse proxy, least-connections load balancer over 3 processes); systemd template units; rolling-restart deploy script; OpenAI + MCP support chatbot.
- **Verified concepts:** horizontal scaling, load balancing, failover, rolling deploys, graceful shutdown, cache-aside, single-flight stampede protection, versioned cache keys, fail-open cache, connection pooling, compound indexes, keyset pagination, covered queries, ACID orders, overselling guard, idempotency keys, Bloom filter with pub/sub sync, shared rate limiting, scrypt, rotating refresh tokens, full-text search with synonyms and typo tolerance.
- **Measured result:** single-flight caching cut a load-test stampede from 291 identical DB queries to 1 (from the comment in `backend/src/lib/cache.js`).
- **Screenshots:** `[REQUIRED — optional]` — drop images into `public/projects/scale-cart/`.
- **When you add a new concept** to Scale Cart, add it to the matching group in `concepts`.

## 2. Data Structures & Algorithms

- **Repository:** https://github.com/hussainahmad17/DSA
- **Verified contents:** 38 Python problems across arrays, two pointers, binary search, hashing, matrices, stacks, linked lists, heaps, and recursion/backtracking. Many solved twice (brute force, then optimal) with complexity comments.
- **Keep it current:** when you solve new problems, update the "Problems solved" number in `results` and add any new technique to `concepts`.
- **Known gaps in the repo:** `linkedlist/sll/delete/index.py` is empty, and the LeetCode 128 "optimal" version is unfinished. The site does not claim either.

## 3. Generative AI Engineering Lab (LangChain / LangGraph)

- **Repository:** https://github.com/hussainahmad17/Gen-AI
- **Verified contents:** LangGraph sequential, parallel, conditional and LLM workflows (Jupyter); LangChain chains (simple, parallel, conditional); document loaders; embedding models; Chroma and FAISS vector stores; multi-query retriever; contextual-compression retriever; structured output via Pydantic and TypedDict.
- **Framing:** presented on the site as an engineering lab and reference-implementation set — **not** as a product. That framing is deliberate and accurate.

## Projects deliberately not featured

You have 41 public repositories. CogniFlow, EduNexus, the Support & Issue Tracker, EchoPersona and smaller exercises (WeatherApp, tic-tac-toe, CRUD and auth demos) are intentionally not listed. A short, strong set outperforms a long, average one. Say the word if you want any added back.

---

# Skills

Listed skills are restricted to what is demonstrated in your public repositories.

- **AI:** Python, LangChain, LangGraph, OpenAI API, embeddings, RAG pipelines, vector search, agent workflows (sequential / parallel / conditional), structured output (Pydantic), retrievers (multi-query, contextual compression), prompt design
- **Backend:** Node.js, Express, REST APIs, JWT auth, RBAC, Socket.IO, Bull queues, Joi validation, Nodemailer / Resend, PDFKit, Multer
- **Databases:** MongoDB / Mongoose, Redis, Astra DB (vector), Chroma, FAISS, Prisma, GraphQL
- **Frontend:** Next.js, React, TypeScript, Tailwind CSS, Vite, shadcn/ui, EJS
- **Cloud / DevOps:** Nginx (reverse proxy, load balancing), Linux (systemd), Vercel, GitHub Actions, Cloudinary, Firebase (FCM), Git
- **Testing:** Jest, Supertest, mongodb-memory-server
- **Other:** Data Structures & Algorithms (Python)

**Additional skills to add:** `[REQUIRED — optional]` — Docker, PostgreSQL, FastAPI, Nginx, Linux and AWS appear in the original brief's suggested stack, but I found no evidence of them in your repositories, so I did **not** list them. Confirm any you genuinely use and I will add them.

---

# Education

- **Degree:** `[REQUIRED]`
- **University:** `[REQUIRED]`
- **Dates:** `[REQUIRED]`
- **Relevant coursework / distinctions:** `[REQUIRED]`

> Renders from `src/data/education.ts`, currently **empty**, so the block is hidden. I will not publish a degree you have not confirmed.

---

# Testimonials

None supplied, so the testimonials section is **not rendered anywhere** on the site. This is correct behaviour: fabricated testimonials are the fastest way to lose a technical reader's trust.

To switch it on, add entries to `src/data/testimonials.ts`:

- Name:
- Role:
- Company:
- Testimonial:
- Permission to publish (yes / no):

---

# Resume

- **Resume file:** `[REQUIRED]` — put a PDF at `public/hussain-ahmad-resume.pdf` and set `resumeUrl` in `src/data/site.ts`. Resume links stay hidden while it is missing, rather than pointing at a 404.

---

# Brand

- **Preferred colors:** `[CONFIRM]` — currently a near-black canvas (`#08090B`) with a single mint-signal accent (`#5EF2C0`) and warm off-white text, chosen to avoid the default blue/purple "AI gradient" look. Change the tokens at the top of `src/app/globals.css`.
- **Preferred fonts:** `[CONFIRM]` — Geist Sans and Geist Mono, self-hosted via the `geist` package: no external font requests, no layout shift.
- **Logo:** `[REQUIRED — optional]` — currently a typographic monogram. Drop an SVG at `public/logo.svg` if you have one.
- **Profile photo:** `[REQUIRED — optional]` — a square photo at `public/hussain-ahmad.jpg`, minimum 800×800, then set `photo` in `src/data/site.ts`. Until then the About page shows a typographic panel rather than a broken image.
- **Open Graph image:** generated automatically from your name and title in `src/app/opengraph-image.tsx`.

---

# Assets

Create these folders and drop screenshots in; the case studies pick them up from the `images` array on each project in `src/data/projects.ts`:

```
public/projects/scale-cart/
public/projects/dsa/
public/projects/generative-ai-lab/
```

Preferred format: 1600×1000 PNG or WebP, real product screenshots. Where none exist, each case study renders its generated architecture diagram instead of a fake screenshot.

---

# Environment variables

See `.env.example`.

| Variable | Needed for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, Open Graph. Required in production. |
| `CONTACT_TO_EMAIL` | Where contact-form messages are delivered. |
| `RESEND_API_KEY` | Sending mail. Free tier at https://resend.com is enough. |
| `RESEND_FROM_EMAIL` | A verified sender address, e.g. `site@yourdomain.com`. |

If the Resend variables are absent, the contact form does **not** silently swallow messages. It fails loudly with a clear error and the UI falls back to a direct email link. Nothing pretends to work.

---

# What I need from you, in priority order

1. **Email address** — unblocks the entire contact surface.
2. **Production domain** — SEO, canonical URLs, Open Graph.
3. **Resume PDF** — recruiters look for it first.
4. **Education** (degree, university, dates) — expected by international recruiters.
5. **Quantum Bytes Solution role and dates** — turns on the Experience section.
6. **Project screenshots** — the single biggest visual upgrade available.
7. **Any real metrics** from the projects — only if genuinely measured.
10. **Extra skills not visible in your repos** — Docker, PostgreSQL, FastAPI, and so on.
