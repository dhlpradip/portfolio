import type { StaticImageData } from "next/image";
import { naksha } from "./nepal-naksha";
import nakshaMap from "@/public/demos/nepal-naksha.webp";
import kailekoCard from "@/public/demos/kaileko.webp";
import emptyOrchestraLogo from "@/public/empty-orchestra.svg";
import expressAcademyLogo from "@/public/express-academy.svg";
import learnAgenticAiLogo from "@/public/learn-agentic-ai.svg";
import fastapiAcademyLogo from "@/public/fastapi-academy.svg";
import agentKitLogo from "@/public/agent-kit.svg";
import neuralErrorsCard from "@/public/neural-errors.svg";
import nepalElectionCard from "@/public/nepal-election.svg";
import nepaliCnnCard from "@/public/nepali-cnn.svg";
import sendThemASongLogo from "@/public/sendthemasong.svg";
import nestjsAcademyLogo from "@/public/nestjs-academy.svg";
import preetyFlowerShopLogo from "@/public/demos/flowers.webp";

export type CaseStudySection = {
  heading: string;
  paragraphs: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  packageUrl?: string;
  heroImage: StaticImageData;
  sections: CaseStudySection[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: naksha.slug,
    title: naksha.title,
    tagline: "A React map that lets developers work with Nepal's 77 districts as actual places and data, not just shapes on a screen.",
    year: "2026",
    stack: ["React", "TypeScript", "SVG", "npm"],
    repoUrl: naksha.github,
    liveUrl: "https://dhlpradip.github.io/nepal-naksha-demo/",
    packageUrl: naksha.npm,
    heroImage: nakshaMap,
    sections: [
      {
        heading: "Why I built it",
        paragraphs: [
          "I wanted a Nepal map I could put into a React application and immediately use for something. A district picker needs more than a picture: the selected district has to connect to names, provinces, and the rest of the application's data.",
          "I built Nepal Naksha as a reusable component and published it as nepal-naksha-react, so the map can be used without copying boundary paths or rebuilding the same interactions for every project.",
        ],
      },
      {
        heading: "Getting the geography right",
        paragraphs: [
          "The map covers all 77 districts and seven provinces using Nepal's post-2015 federal boundaries. Each district has a shape and metadata, including its English and Nepali names and headquarters. I used the bilingual district data from sandipbgt/nepal-data as a source for that metadata.",
          "Names are a practical problem in real applications. A dataset might say Kavre, while the canonical name is Kavrepalanchok; another might say Chitwon instead of Chitwan. The package resolves common aliases and Devanagari input to one district identity, so selection and highlighting work with data people actually have.",
        ],
      },
      {
        heading: "A map that fits the product around it",
        paragraphs: [
          "The basic interaction is a controlled district picker: a React app passes the selected value and receives the district and its metadata when someone clicks the map. The same component can highlight a list of locations, focus on one province, switch labels and tooltips to Nepali, or colour districts from application data with a choropleth callback.",
          "I added routes between district centres or custom map coordinates for delivery and travel views. Routes can carry their own colour, stroke, and hover label. That makes the map useful for showing a journey or service area, rather than ending at a click handler.",
        ],
      },
      {
        heading: "Packaging it for other developers",
        paragraphs: [
          "I kept the runtime package free of extra dependencies beyond React and React DOM peers, exported the district and province data alongside the component, and published TypeScript definitions with the package. It can be used in Next.js and other React setups without bringing in a mapping service.",
          "The interactive example on this portfolio uses the published package. Pick a district there and the same metadata API returns its Nepali name, province, and headquarters.",
        ],
      },
    ],
  },
  {
    slug: "kaileko",
    title: "Kaileko",
    tagline:
      "A visual history game that began as a frontend developer's deliberate step into production backend engineering.",
    year: "2026",
    stack: [
      "React",
      "TypeScript",
      "Express",
      "MongoDB Atlas",
      "Cloudflare R2",
      "GitHub Actions",
      "Vercel",
      "Render",
      "Playwright",
      "Vitest",
    ],
    // repoUrl: "https://github.com/dhlpradip/kaileko",
    liveUrl: "https://kaileko.erpradeepdahal.com.np",
    heroImage: kailekoCard,
    sections: [
      {
        heading: "Why I built it",
        paragraphs: [
          "Coming from a frontend background, I wanted meaningful hands-on backend experience—not another tutorial. I stepped beyond the frontend and discovered that the real engineering begins where the UI ends: data integrity, authorization, deployment, observability, and recovering safely when production behaves differently from development.",
          "Kaileko (कहिलेको, meaning ‘from when?’) gave that learning a real product constraint. Players see a historical photograph from Nepal, guess when it was taken, and score points based on how close they are.",
        ],
      },
      {
        heading: "The product",
        paragraphs: [
          "Each game contains five rounds, with a daily challenge, scoring, player history and statistics, leaderboards, and authentication. The historical photos are in the public domain, with photographers attributed and credited.",
          "Behind the player experience is an admin workflow for reviewing, publishing, and archiving photos. Curators can bulk-import CSV files or collect photos from URLs, but imports remain review-only: automation can prepare content without silently publishing it.",
        ],
      },
      {
        heading: "Architecture",
        paragraphs: [
          "Kaileko is a pnpm monorepo with a React and Vite client, a TypeScript and Express API, and shared contracts. MongoDB Atlas stores users, games, and photo metadata, while private Cloudflare R2 buckets hold the media itself.",
          "The browser talks to the Vercel deployment through same-origin /api rewrites, which forward requests to the API on Render. Authorized media routes stream private R2 objects through the API rather than exposing storage credentials or relying on cross-origin signed redirects.",
          "Authentication uses short-lived access tokens, rotating refresh tokens in secure cookies, CSRF protection, and role-based access control. Development, test, and production use separate databases and buckets so automated tests cannot mutate real or local working data.",
        ],
      },
      {
        heading: "Production engineering",
        paragraphs: [
          "The import pipeline is intentionally idempotent. Checksums and stable source identities prevent retries and restarted GitHub Actions jobs from duplicating media. URL collection is rate-limited, production runs are guarded, and dry runs validate manifests without writing anything.",
          "Quality is layered across unit tests for scoring and domain rules, API integration tests, and Playwright end-to-end flows. Structured logs carry request IDs through failures while public error responses stay deliberately generic.",
        ],
      },
      {
        heading: "What production taught me",
        paragraphs: [
          "The most useful lessons came from failures that local happy paths missed. End-to-end cleanup once deleted development uploads, so test media moved into task-owned temporary directories. A signed R2 redirect returned 200, yet the browser could not consume its body cross-origin; proxying bytes through the API fixed the actual boundary instead of masking it.",
          "Clean Render builds exposed workspace configuration and production dependency assumptions. Atlas enforced its own network boundary. Later, publication allowed a photo without historical context while the stored game snapshot still required it, causing production game creation to fail until both schemas expressed the same rule.",
          "Each incident changed the design, not just the line that crashed: isolate environments, align validation across boundaries, keep imports repeatable, and log enough safe context to diagnose failures without leaking internals.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "Kaileko is a deployed full-stack product with a production API, private media infrastructure, secure administration, automated content workflows, and a tested player experience.",
          "More importantly, it changed how I think about product engineering. I still care deeply about the interface, but now I also ask what happens on retry, who is authorized, which system owns the truth, how data survives a failure, and whether production can explain what went wrong.",
        ],
      },
    ],
  },
  {
    slug: "empty-orchestra",
    title: "Empty Orchestra",
    tagline:
      "A karaoke maker that strips vocals from any song, or an entire YouTube playlist, and hands back a studio-quality instrumental.",
    year: "2026",
    stack: [
      "Express",
      "TypeScript",
      "React",
      "Vite",
      "Tailwind v4",
      "yt-dlp",
      "Demucs",
      "ffmpeg",
      "Docker",
    ],
    repoUrl: "https://github.com/dhlpradip/empty-orchestra",
    heroImage: emptyOrchestraLogo,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Karaoke means \"empty orchestra\" in Japanese, and that emptiness is exactly what's hard to find. Instrumental versions exist for chart hits, but good luck finding one for a Nepali classic or an album deep cut. I wanted a tool where any song goes in and a clean instrumental comes out, whether the source is a local file or a YouTube link.",
          "The bar was: upload a song or paste a YouTube URL (playlists included), wait a few minutes, download both the instrumental and the original in high-quality formats.",
        ],
      },
      {
        heading: "Architecture",
        paragraphs: [
          "The app is a pnpm workspace with two packages: an Express + TypeScript API and a Vite + React client styled with Tailwind v4 and shadcn components on Base UI.",
          "The interesting part is the processing pipeline, which runs entirely as child processes: yt-dlp fetches audio from YouTube, Demucs (Meta's htdemucs model, running in a project-local Python venv with two-stems mode) separates vocals from everything else, and ffmpeg encodes the result to AAC m4a or 320k MP3.",
          "Jobs flow through an in-memory FIFO queue with concurrency 1, because vocal separation is memory-hungry and running two Demucs jobs at once would grind a laptop to a halt. Job state persists to a JSON file so a restart doesn't lose history, and the frontend polls every 1.5 seconds for progress.",
        ],
      },
      {
        heading: "Decisions and trade-offs",
        paragraphs: [
          "Child processes over Python bindings: keeping yt-dlp, Demucs, and ffmpeg as separate executables means each tool can be upgraded independently, crashes stay isolated from the API server, and progress can be parsed off stderr in real time.",
          "Two-stems mode over full four-stem separation: karaoke only needs vocals-vs-everything, and two-stems roughly halves processing time.",
          "Polling over WebSockets: with concurrency 1 and jobs measured in minutes, a 1.5-second poll is indistinguishable from push updates, and removes a whole class of connection-management code.",
          "The signature UI detail: job progress renders as a karaoke lyric line that fills with yellow as the pipeline advances, using background-clip: text. The progress bar is the product.",
        ],
      },
      {
        heading: "Gotchas worth knowing",
        paragraphs: [
          "yt-dlp goes stale fast. YouTube changes its internals constantly, and most \"YouTube import is broken\" reports trace back to an outdated yt-dlp binary rather than a bug in the app.",
          "Demucs model downloads happen on first run, so the Docker image (node:20-slim + a Python venv + ffmpeg) pre-warms the model to keep first-job latency sane in deployment.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "Open source under MIT, verified end-to-end with both upload and YouTube import producing valid stereo instrumentals. Local runs never need Docker. Clone, install, and sing.",
        ],
      },
    ],
  },
  {
    slug: "express-academy",
    title: "Express Academy",
    tagline:
      "An 18-day interactive Express.js bootcamp where every exercise is auto-graded by a real test harness, in JavaScript or TypeScript, your pick.",
    year: "2026",
    stack: [
      "Express",
      "TypeScript",
      "React",
      "Vite",
      "npm workspaces",
      "esbuild",
      "tsc LanguageService",
      "Docker",
    ],
    repoUrl: "https://github.com/dhlpradip/express-academy",
    heroImage: expressAcademyLogo,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "As a frontend developer learning backend properly, I kept hitting the same wall with tutorials: watching someone else write servers doesn't build the muscle. I wanted a course that behaves like a strict code reviewer. You write the handler, it runs real requests against your code and tells you exactly what failed.",
          "So the course is a grader-first platform: 18 days of lessons, each with exercises that a local grading server executes and scores.",
        ],
      },
      {
        heading: "Architecture",
        paragraphs: [
          "It's an npm-workspaces monorepo: a React/Vite course UI, an Express grading server, and a shared package of exercise specs. Your submission is loaded into a sandboxed child process, the grader boots it as a live Express app, then fires declarative test specs at it, covering method, path, expected status, JSON assertions, and header checks.",
          "Every exercise ships in both JavaScript and TypeScript, with separate starters, solutions, and saved code per language. TypeScript submissions get transpiled with esbuild for speed, but they're also type-checked with strict tsc first, a warm LanguageService keeps that under ~50ms, and type errors block the run, just like CI would.",
          "The later days needed the grader to grow: timing-sensitive specs (delayMs, typed variable capture between steps) test background job queues and cron behavior, and per-exercise environment injection tests 12-factor config handling.",
        ],
      },
      {
        heading: "Decisions and trade-offs",
        paragraphs: [
          "Days are sequentially gated. Locked days return 403 and deep links redirect to your frontier. That was a deliberate request-to-self: no skipping ahead to the fun parts before the fundamentals stick.",
          "External services are simulated in-process: day 15's Redis is a fake-Redis client, day 16's job queue is homegrown. Zero-setup grading beat realism. Nobody abandons a course because they learned on a fake Redis, but plenty abandon one because Docker Compose wouldn't start.",
          "The capstone arc builds a complete Notes API over four days, then days 15–18 (\"Beyond the Request\") cover caching, background jobs, cron with graceful shutdown, and Docker, the things that separate toy servers from production ones.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "28 reference solutions, 87 behavior tests, each passing in both languages, validated by a single npm run check quality gate that also asserts all TypeScript reference code is strict-clean. It has a sibling: FastAPI Academy, the same platform rebuilt for Python with a databases arc (raw SQL with an injection test, SQLAlchemy, MongoDB) and 116 passing tests.",
        ],
      },
    ],
  },
  {
    slug: "learn-agentic-ai",
    title: "Learn Agentic AI",
    tagline:
      "An 8-day course for building AI agents in Python from first principles, graded deterministically, runnable offline, zero API costs.",
    year: "2026",
    stack: [
      "Python",
      "FastAPI",
      "React",
      "Vite",
      "SSE",
      "MCP",
      "RAG",
    ],
    repoUrl: "https://github.com/dhlpradip/learn-agentic-ai",
    heroImage: learnAgenticAiLogo,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Agent frameworks make everything feel like magic. You call a function, tokens stream out, tools somehow get invoked. I wanted to understand the machinery underneath: the tool-call loop, structured output parsing, retrieval pipelines, evals. And I wanted to practice it without burning API credits on every exercise run.",
        ],
      },
      {
        heading: "The key idea: a fake LLM you can grade against",
        paragraphs: [
          "The course's engine is llmlab, a deterministic fake LLM laboratory that mirrors the real SDK shapes (a FakeOpenAI, a FakeAnthropic, and MiniMCP for the Model Context Protocol). Exercises import it exactly like the real SDKs, but responses are deterministic, which makes them gradeable: the same input always produces the same output, so a test harness can assert on agent behavior precisely.",
          "That one decision unlocks everything else: the course is free to run, works offline, and never flakes because a provider had a bad day. Swapping in a real SDK afterward is a one-line import change, because the shapes match.",
        ],
      },
      {
        heading: "What the 8 days cover",
        paragraphs: [
          "Provider adapters and streaming, structured output with validation and retries, the tool-calling loop written from scratch, MCP client and server, RAG with prompt-injection defense, a mini agent framework that ties it together, evals for measuring agent quality, and a FastAPI + SSE capstone that streams an agent's work to the browser.",
          "The platform reuses the architecture I built for Express Academy and FastAPI Academy: a React/Vite client talks to a FastAPI grader that spawns each submission in an isolated child runner. Grader tests here are named Python snippets executed against your module, not HTTP specs, closer to how you'd actually unit-test agent code.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "Eight days, a 33-test quality gate passing end-to-end, and all three courses (Express, FastAPI, Agentic AI) run side-by-side on separate ports, a personal backend-to-AI curriculum that grades itself.",
        ],
      },
    ],
  },
  {
    slug: "fastapi-academy",
    title: "FastAPI Academy",
    tagline:
      "An 18-day interactive FastAPI bootcamp with a databases arc covering raw SQL, SQLAlchemy, MongoDB, and Docker, with every exercise graded automatically.",
    year: "2026",
    stack: [
      "Python",
      "FastAPI",
      "SQLite",
      "SQLAlchemy",
      "MongoDB",
      "React",
      "TypeScript",
      "Docker",
    ],
    repoUrl: "https://github.com/dhlpradip/learn-fastapi",
    heroImage: fastapiAcademyLogo,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "After building Express Academy for Node, I wanted the same muscle-building workout for Python's web stack, and I wanted it to cover the thing most web courses skip past: databases, done properly, from raw SQL upward.",
          "Same philosophy as its sibling: no passive tutorials. A grading server runs real requests against your FastAPI app and tells you exactly what failed.",
        ],
      },
      {
        heading: "Architecture",
        paragraphs: [
          "The platform is a FastAPI grader that boots each submission in an isolated child process under uvicorn, paired with a React + TypeScript client that fetches exercise specs straight from the grader. A single npm run setup creates the Python virtualenv and installs everything; the whole course runs offline.",
          "It deliberately shares no code with Express Academy, with the grader specs, runner, and client rebuilt Python-first, but the two run side by side on different ports, so you can work through both stacks in parallel.",
        ],
      },
      {
        heading: "The databases arc",
        paragraphs: [
          "The distinctive part of this course is a multi-day data arc: raw SQL on a real sqlite3 database, including an exercise where the grader actively attempts SQL injection against your endpoint and fails you if it succeeds, then SQLAlchemy (with the StaticPool gotcha that bites everyone testing against in-memory SQLite), transactions and atomicity, and MongoDB via an in-process fake driver.",
          "Real database engines where it matters (SQLite is genuinely embedded, so injection and transaction semantics are real), simulated services where setup friction would kill momentum (no one should need a Mongo cluster to learn query syntax).",
        ],
      },
      {
        heading: "Decisions and trade-offs",
        paragraphs: [
          "Every lesson carries Django comparison notes. I was working near Django at my day job at the time, so each FastAPI concept is anchored to its Django equivalent. Learning two frameworks' shapes at once turned out to be cheaper than learning them separately.",
          "The course ends with a Docker day and ships a working Dockerfile and docker-compose (Postgres + Redis) so the exit ramp from 'course' to 'real project' is already paved.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "18 days, 116 grader tests, all passing via a single npm run check quality gate. Together with Express Academy and Learn Agentic AI, it forms a self-graded curriculum that took me from React developer to working across the backend.",
        ],
      },
    ],
  },
  {
    slug: "nestjs-academy",
    title: "NestJS Academy",
    tagline:
      "An 18-day interactive NestJS bootcamp covering decorators, modules, providers, guards, pipes, interceptors, TypeORM, and JWT auth, with every exercise auto-graded by a NestJS grader that is itself meta-proof the framework works.",
    year: "2026",
    stack: [
      "NestJS",
      "TypeScript",
      "React",
      "Vite",
      "npm workspaces",
      "tsc",
      "reflect-metadata",
      "Docker",
    ],
    repoUrl: "https://github.com/dhlpradip/learn-nestjs",
    heroImage: nestjsAcademyLogo,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "After shipping Express Academy (Node) and FastAPI Academy (Python), the backend trilogy needed its third act: a course on the framework that thinks in decorators, modules, and dependency injection. NestJS enforces an opinionated architecture from the start, and that's exactly the muscle I wanted to build after years of unopinionated Express middleware.",
          "The same philosophy carried over: write code, run real HTTP requests against it, see exactly what failed. But NestJS brought a new challenge, decorator metadata. The grader had to compile student code with emitDecoratorMetadata, which ruled out esbuild and forced a full tsc compile step for every submission.",
        ],
      },
      {
        heading: "Architecture",
        paragraphs: [
          "The platform is an npm-workspaces monorepo: a React/Vite course UI, a NestJS grading server, and a shared package of exercise specs. Writing the grader itself in NestJS was a deliberate choice, because it means every deployment proves the framework works the way the lessons claim.",
          "The critical architectural difference from Express Academy is the compilation pipeline. NestJS decorators (especially @Injectable, @Controller, and the DI system) need design-time metadata that tsc emits with emitDecoratorMetadata, something esbuild doesn't support. The grading pipeline spawns tsc.js as a child process with --experimentalDecorators --emitDecoratorMetadata --module commonjs, renames the output from .js to .cjs (the server is ESM), and then passes it to a CommonJS child runner via require().",
        ],
      },
      {
        heading: "The child runner sandbox",
        paragraphs: [
          "The child runner is a .cjs file that loads reflect-metadata first, runs require() on the compiled student module, then calls NestFactory.create() to boot the student's app. It listens on port 0 (OS-assigned, avoiding conflicts), fires declarative test specs with Node's built-in http module, and communicates results via a @@RESULTS@@ marker on stdout.",
          "Tests support a declarative DSL: expected status codes, deep-subset JSON assertions, bodyContains string checks, and a save/interpolate mechanism that chains requests, so a create-endpoint captures an ID and the next test uses it in a GET path. This chaining was essential for the TypeORM and JWT days where exercises build on earlier state.",
        ],
      },
      {
        heading: "Lessons across 4 arcs",
        paragraphs: [
          "Foundations (days 1-4) cover the NestJS CLI, modules, controllers, decorators, DTOs, and providers. Building APIs (days 5-8) adds CRUD, validation pipes, exception filters, guards, and interceptors. Data (days 9-12) tackles TypeORM with SQLite, relations and migrations, MongoDB via Mongoose, and environment configuration. Production (days 13-18) goes deeper: JWT auth with guards, CORS and rate limiting, file uploads with validation, caching with interceptors, background job queues, and a WebSocket capstone that builds a real-time chat module.",
          "Each arc mirrors the same trajectory in Express and FastAPI academies, letting a student compare how the three frameworks handle the same problems, routing, validation, persistence, and auth, side by side.",
        ],
      },
      {
        heading: "Meta: the grader proves the framework",
        paragraphs: [
          "The grading server is itself a NestJS application with @Controller, @Injectable services, and NestFactory.create in the child runner. This is the strongest possible advertisement for the course's material: every deploy of the grader runs the same patterns the lessons teach. The child-runner.cjs's require() + NestFactory.create cycle is exactly what a capstone deploy script would do.",
          "The tsc compilation approach also solves a real problem: without emitDecoratorMetadata, NestJS can't resolve constructor-injected dependencies by type. The grader demonstrates exactly the kind of build-pipeline nuance you encounter when deploying real NestJS applications, and the course covers it in the Production arc.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "18 days, 54 grader tests across all reference solutions, validated by a single npm run check quality gate that compiles, boots, and closes every exercise's NestJS module. Together with Express Academy, FastAPI Academy, and Learn Agentic AI, it completes a self-graded backend-to-AI curriculum spanning Node, Python, and TypeScript.",
        ],
      },
    ],
  },
  {
    slug: "agent-kit",
    title: "agent-kit",
    tagline:
      "One AI-coding workflow that travels with you, a single source of truth every assistant reads, whatever the tool, whatever the provider.",
    year: "2026",
    stack: [
      "Shell",
      "AGENTS.md",
      "Claude Code",
      "Cursor",
      "Copilot",
      "MCP",
    ],
    repoUrl: "https://github.com/dhlpradip/agent-kit",
    heroImage: agentKitLogo,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Every AI coding tool demands its own instruction file: Claude Code reads CLAUDE.md, Cursor wants .mdc rules, Copilot has copilot-instructions.md, Windsurf and Aider have their own formats. Keep them all by hand and they drift apart within a week, so the guidance your assistants follow depends on which editor you happened to open.",
          "I wanted to write my engineering conventions once and have every tool obey the same brief.",
        ],
      },
      {
        heading: "The approach",
        paragraphs: [
          "The kit standardizes on AGENTS.md, the open, tool-agnostic standard, as the single source of truth, then generates thin adapters for everything else: a CLAUDE.md that imports AGENTS.md, Cursor rule files, a Copilot symlink, Windsurf, Gemini, and Aider bridges.",
          "An install.sh detects the project's stack from its manifests, React, Next.js, Express, Python, FastAPI, or agentic-AI, and assembles AGENTS.md from composable modules, so an Express API and a Python agent project get different, relevant guidance from the same kit. Python-AI projects additionally get an .mcp.json and a provider-agnostic .env.example.",
        ],
      },
      {
        heading: "Decisions and trade-offs",
        paragraphs: [
          "Composition over monolith: conventions live in small module files that the installer stitches together, so fixing a rule fixes it for every stack that includes that module.",
          "Adapters over waiting for standards adoption: not every tool reads AGENTS.md natively yet (Claude Code still doesn't, as of 2026), so the kit meets each tool where it is rather than betting on convergence.",
          "It also ships a shared command and skill library, so custom workflows, not just static instructions, travel between tools too.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "One ./install.sh in any repo and every assistant I use reads the same conventions. The kit now bootstraps all of my personal projects, including the three interactive courses and this portfolio's sibling repos.",
        ],
      },
    ],
  },
  {
    slug: "neural-network-errors",
    title: "Neural Network Errors",
    tagline:
      "An interactive guide to why neural networks fail to train, built as a presentation for my Master's studies, designed to outlive the lecture.",
    year: "2026",
    stack: ["HTML", "CSS", "JavaScript", "Interactive visualization"],
    repoUrl: "https://github.com/dhlpradip/neural-network-errors",
    liveUrl: "https://neural-errors.erpradeepdahal.com.np",
    heroImage: neuralErrorsCard,
    sections: [
      {
        heading: "The context",
        paragraphs: [
          "For my M.Sc. in Intelligent Systems, I had to present the practical issues of neural network training, drawing the material from Goodfellow, Bengio, and Courville's Deep Learning. I could have made slides. But the whole point of these failure modes is how they behave, and behavior is exactly what static slides can't show.",
          "So the presentation became an interactive web page instead: the audience watches curves diverge and weights collapse live, and the artifact keeps working as a study reference long after the class ended.",
        ],
      },
      {
        heading: "What it covers",
        paragraphs: [
          "The five failure modes every practitioner eventually meets: underfitting, overfitting, vanishing and exploding gradients, convergence difficulties, and local or spurious optima, paired with their remedies: L1/L2 regularization and dropout, parameter sharing and convolutional structure, early stopping, deeper architectures, and better optimizers.",
        ],
      },
      {
        heading: "The interactive demos",
        paragraphs: [
          "Each concept has a manipulable visual: a polynomial-fit playground where you crank model complexity and watch it swing from underfit to overfit, live training-versus-validation error curves, weight distributions morphing under different regularization modes, a convolution filter-sharing demo, and a loss-landscape view that builds intuition for optimizer behavior, local optima, and saddle points.",
        ],
      },
      {
        heading: "Decisions and trade-offs",
        paragraphs: [
          "The entire site is a single self-contained index.html, with no build step, no framework, no dependencies. That was a presentation-day constraint turned feature: it opens from a file:// URL, survives a venue with no Wi-Fi, and will still render unchanged in a decade.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "Presented for my Master's coursework and now live on its own subdomain, where it doubles as the revision reference I wish I'd had before building my undergraduate CNN project.",
        ],
      },
    ],
  },
  {
    slug: "nepal-election-2082",
    title: "Nepal Election Candidates 2082",
    tagline:
      "Every candidate in Nepal's 2082 general election, searchable and filterable, official Election Commission data made actually browsable.",
    year: "2026",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "shadcn/ui",
      "Vercel",
    ],
    repoUrl: "https://github.com/dhlpradip/nepal-election-candidates-2082",
    liveUrl: "https://nepal-election-candidates-2082.vercel.app",
    heroImage: nepalElectionCard,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Ahead of Nepal's 2082 general election, the candidate information voters actually needed was scattered and hard to browse. The Election Commission publishes the data, but 'published' and 'usable by someone deciding who represents their constituency' are very different things.",
          "I wanted a page where anyone could answer, in seconds: who is standing in my constituency, and for which party?",
        ],
      },
      {
        heading: "The build",
        paragraphs: [
          "A Next.js App Router application in TypeScript: candidate cards with party branding, filter and search controls over party and constituency, per-constituency information, and shadcn/ui components with loading skeletons to keep the browsing experience smooth over a large candidate list.",
          "Since discoverability was the entire point, it ships proper sitemap and robots metadata routes, so someone searching for their constituency should land here.",
        ],
      },
      {
        heading: "Decisions and trade-offs",
        paragraphs: [
          "The data belongs to the Election Commission of Nepal, and the site says so plainly. It adds presentation, search, and speed, not editorial opinion. Neutrality is a feature: every party gets the same card, the same filters, the same treatment.",
          "Shipping speed mattered more than architectural purity here; the election has a date, and a civic tool that launches after the vote is worthless. Next.js on Vercel meant the gap between 'data ready' and 'live URL' was hours.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "Live during the 2082 election cycle at a public URL, giving voters a fast, neutral way to explore who was on their ballot.",
        ],
      },
    ],
  },
  {
    slug: "nepali-character-recognition",
    title: "Handwritten Nepali Character Recognition",
    tagline:
      "A deep CNN that reads handwritten Devanagari, my undergraduate final-year project, reaching 99% validation accuracy.",
    year: "2019",
    stack: ["Python", "Keras", "Deep CNN", "Flask"],
    repoUrl:
      "https://github.com/dhlpradip/Handwritten-Nepali-Character-Recognition-using-Deep-CNN",
    heroImage: nepaliCnnCard,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Handwritten character recognition is a solved demo for Latin script, and a genuinely hard problem for Devanagari, where characters share a connecting headline (dika), differ by subtle strokes, and handwriting styles vary enormously. For our final-year Computer Engineering project at IOE, my team of four took on recognizing handwritten Nepali characters.",
        ],
      },
      {
        heading: "The approach",
        paragraphs: [
          "We built a deep convolutional neural network in Keras, trained on a labeled dataset of handwritten Devanagari characters, and wrapped it in a Flask interface so anyone could try the model against their own handwriting rather than taking our accuracy numbers on faith.",
        ],
      },
      {
        heading: "The experiment that mattered",
        paragraphs: [
          "We trained the same architecture under two optimizers, Adam and Nadam, and compared them properly instead of trusting defaults. Nadam, which adds Nesterov momentum to Adam's adaptive learning rates, consistently outperformed and carried the model to 99% validation accuracy.",
          "As an undergraduate lesson, that comparison outlasted the accuracy number: the optimizer is a hyperparameter, and measuring beats assuming.",
        ],
      },
      {
        heading: "Looking back",
        paragraphs: [
          "This project, built with Anish Baral, Diwash Khanal, and Prabin Baskota, is where my interest in machine learning started. Years later it led me back: my Master's work on neural network training failures is, in a real sense, the theory behind everything we debugged empirically here.",
        ],
      },
    ],
  },
  {
    slug: "send-them-a-song",
    title: "Send Them A Song",
    tagline:
      "A digital mixtape postcard, where you pick songs from YouTube, write a note, and share a link that opens as an animated card with a cassette illustration and built-in player.",
    year: "2026",
    stack: [
      "Next.js 16",
      "TypeScript",
      "React",
      "Tailwind v4",
      "Framer Motion",
      "Upstash Redis",
      "YouTube IFrame API",
    ],
    repoUrl: "https://github.com/dhlpradip/sendthemasong",
    liveUrl: "https://mixtape.erpradeepdahal.com.np",
    heroImage: sendThemASongLogo,
    sections: [
      {
        heading: "The idea",
        paragraphs: [
          "A mixtape has always said more than a playlist link. The hand-picked tracks, the paper sleeve, the act of handing it over, all of it communicates care. Send Them A Song brings that feeling to the web: build a mixtape from YouTube songs, write a note, and share a URL that opens as an animated postcard with a cassette illustration, a center crease, and playback controls tucked inside the card itself.",
          "No sign-up, no database (originally), no backend. The entire mixtape was encoded into the URL as compressed JSON, working entirely client-to-client. I wanted the shortest path from \"I want to send this\" to \"they've opened it.\"",
        ],
      },
      {
        heading: "Matters of craft",
        paragraphs: [
          "The card opens with a book-like animation, a cover page in portrait that flips to reveal a two-page landscape spread. The left page shows the greeting, message, and a cassette SVG I drew by hand. The right page lists the songs in a scrollable area. Below both, a player bar spans the full width with prev, play/pause, next, and play all.",
          "Every element is designed to feel warm and human, with cream paper tones, soft gradients, a script font for the greeting, and a light blue background that mimics a desk surface. The cursor-driven cover shadow is a small detail that makes the card feel physical.",
          "The cassette SVG has a label on the bottom half that displays the mixtape title and a \"from → to\" inscription, the same personal touch you'd write on a real tape.",
        ],
      },
      {
        heading: "The encoding problem",
        paragraphs: [
          "URL length became the interesting constraint. The first version stored the entire mixtape as base64-encoded JSON in the URL. With 20 songs, that payload alone ran over 3,000 characters, too long for practical sharing. I solved it in two stages.",
          "Stage one: compress each song's URL by storing only the YouTube video ID (11 chars instead of 45), and use single-character JSON keys. Stage two: store the payload server-side instead. When the user saves their mixtape, it POSTs to a Redis-backed API (Upstash), gets back an 8-character ID, and that's the entire URL. Old links still work. The receiver detects the format and fetches accordingly.",
        ],
      },
      {
        heading: "Player without a face",
        paragraphs: [
          "The receiver plays YouTube tracks with zero visual UI. The YouTube IFrame API player is a hidden 1×1 pixel element. No video, no suggestion sidebar, no branding. Just audio. The custom player bar with prev/next and auto-advance gives a controlled listening experience.",
          "Spotify embeds and direct audio files are also supported, each with their own renderer inside the song list.",
        ],
      },
      {
        heading: "What I'd do differently",
        paragraphs: [
          "The builder page uses a debounced search that queries YouTube via a server-side scrape of ytInitialData. It works, but it's fragile, as YouTube changes page structure often. If I rebuilt this, I'd use the YouTube Data API with a proper API key.",
          "I'd also explore a simpler KV-free option: encode in a URL shortener's redirect (a link that 302s to the long URL), keeping the zero-infrastructure spirit while keeping URLs short.",
        ],
      },
    ],
  },
  {
    slug: "preety-flower-shop",
    title: "Preety Flower Shop",
    tagline:
      "A full-stack flower shop built for a Kathmandu-based business, with a customer storefront, a WhatsApp-backed checkout, and an admin portal running on AWS serverless infrastructure. Deployed and functional, though the shop never adopted it as their day-to-day system.",
    year: "2026",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "shadcn/ui",
      "AWS Lambda",
      "API Gateway",
      "DynamoDB",
      "S3 + CloudFront",
      "Cognito",
      "SST",
    ],
    liveUrl: "https://prettyflowershop.com",
    heroImage: preetyFlowerShopLogo,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Preety Flower Shop is a real flower business in Naxal, Kathmandu. Like most small Nepali shops, it took orders over the phone and on WhatsApp, which worked until it didn't: no catalog for customers to browse, prices quoted one at a time, and every order depended on remembering a conversation. The owner needed a storefront customers could browse on their own, plus a simple way to see and manage what came in.",
          "There was one hard constraint from the start: no payment gateway. Online payment adoption for small businesses in Nepal is spotty, and the owner already trusted a Fonepay QR code and cash on delivery. So the checkout had to feel complete without ever touching money.",
        ],
      },
      {
        heading: "Architecture",
        paragraphs: [
          "The site is a pnpm workspace with three pieces: a Next.js app (apps/web) holding both the public storefront and the admin portal, a shared package (packages/core) with the DynamoDB repositories and Zod schemas, and a UI package of shadcn components. All infrastructure is declared with SST v3: an API Gateway REST API fronting Lambda handlers, a single-table DynamoDB, a private S3 bucket served only through CloudFront, and a Cognito user pool for the admin.",
          "The API is deliberately thin. Each Lambda handler parses the request with a Zod schema before touching the database, resolves product prices server-side so the client can never inflate or undercut a total, and writes the order through a shared core repository. Routes are split between public ones (products, categories, orders) and admin ones (orders, products, categories, presigned image uploads), with the admin routes protected by a Cognito JWT authorizer that rejects unauthenticated requests before any handler code runs.",
          "DynamoDB uses a single-table design with PK/SK prefixes (PRODUCT#, CATEGORY#, ORDER#) and two GSIs, one listing products by category and one grouping orders by status. All timestamps are stored in UTC and rendered in NPT (UTC+5:45) on the frontend, a small detail that matters when every order deadline is a same-day delivery.",
        ],
      },
      {
        heading: "Checkout without a payment gateway",
        paragraphs: [
          "The interesting constraint shaped the entire order flow. There is no payment step. When a customer checks out, the API creates the order with status PENDING_CONFIRMATION and returns the order id and total. The frontend then hands the customer two things: a WhatsApp deep link prefilled with their order details and the shop's Fonepay QR code, and a fallback cash-on-delivery option. The owner confirms the order in the admin portal, which flips the status and starts the fulfillment lifecycle.",
          "Keeping money off the platform also kept the trust surface small. The shop never holds card data, never reconciles payments, and the only payout path is one the owner already uses daily. The order total is still computed and stored server-side, so the WhatsApp message and the admin view always agree on the price.",
        ],
      },
      {
        heading: "The admin portal",
        paragraphs: [
          "The admin side lives in the same Next.js app under route groups, with a login flow against the Cognito pool and a JWT passed to the API. It handles products, categories, and orders, with a status workflow that moves an order from PENDING_CONFIRMATION through CONFIRMED, PREPARING, READY, and DELIVERED (or CANCELLED).",
          "Image uploads use presigned S3 URLs: the admin asks the API for a short-lived URL scoped to the uploads/ prefix, the browser PUTs the image directly to S3, and CloudFront serves it with a year-long cache TTL. The bucket stays fully private throughout, so the only public surface is the CDN.",
        ],
      },
      {
        heading: "Cost and ops from day one",
        paragraphs: [
          "The whole backend is designed around a small-business budget. Lambdas run on ARM64 (Graviton) with 256 MB and a 10-second timeout, every function gets a reserved concurrency of 10, and DynamoDB is on-demand billing. CloudWatch alarms and an AWS Budget are wired to an SNS topic that emails the owner: Lambda error rate, invocation spikes, API Gateway 5xx, DynamoDB throttling, and spend alerts at $10 and $25 a month. The escalation playbook is written down, starting with setting reserved concurrency to 0 as the kill switch.",
          "SST makes the whole stack redeployable from a config file, and the security posture is documented as code: no public S3 access, least-privilege IAM per function, throttling and WAF on the API, short token expiry and MFA on the admin pool. For a project built for a real business, that boundary between 'it works' and 'it is safe and cheap to run' was the part worth doing properly.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "Being honest about where this landed: the site was built, deployed, and fully functional, but the shop never actually adopted it. Orders kept flowing through the owner's phone and WhatsApp as before, and the admin portal never became their daily workflow. So today the live site works but reads like a demo, stocked with sample products rather than the shop's real catalog.",
          "That is the most instructive part of the project. Building for a real business exposed the gap between what a developer counts as done (everything works, every flow is tested) and what makes a small shop switch to new software (a daily habit they'd have to change, setup someone has to do, a reason the old way is actually painful). The product was not the failure. The adoption plan was the missing piece, and I would start there next time: define who maintains the catalog, seed it with real inventory, and hand the owner a reason to open the admin panel on day one.",
        ],
      },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}
