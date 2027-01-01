export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectChart {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  date: string;
  category: string[];
  featured?: boolean;
  wide?: boolean;
  highlightBadge?: string;
  description: string;
  architecture?: string;
  link?: string;
  demoUrl?: string;
  demoLabel?: string;
  arenaLink?: boolean;
  image?: string;
  imageAlt?: string;
  terminal?: string;
  terminalTitle?: string;
  causticaArt?: boolean;
  metrics: ProjectMetric[];
  findings: string[];
  limitations?: string[];
  charts?: ProjectChart[];
  skills: string[];
}

export interface ExperienceLink {
  label: string;
  href: string;
}

export interface ExperienceItem {
  company: string;
  title: string;
  dateRange: string;
  bullets: string[];
  links?: ExperienceLink[];
}

export interface EducationItem {
  school: string;
  degree: string;
  dateRange: string;
  image?: string;
  imageAlt?: string;
  thesisSpotlight?: {
    kicker: string;
    title: string;
    detail: string;
  };
  achievements: string[];
}

export const siteConfig = {
  name: "Gonzague Teisseire",
  kicker: "MSc @ EDHEC · Lille / London",
  availability: "Part-time now · Full-time from June 2027 · UK & EU citizen (no visa required)",
  title: "I make things, then I make people care about them.",
  roles: [
    { label: "AI products", href: "#projects" },
    { label: "from-scratch ML", href: "#derive" },
    { label: "evaluation tools", href: "#clerk" },
    { label: "interactive web apps", href: "#caustica" },
    { label: "ventures & stories", href: "#ventures" },
  ],
  photo: {
    src: "/img/hero.jpg",
    alt: "Gonzague Teisseire speaking on stage at EDHEC",
    caption: "On stage at EDHEC, 2026",
  },
  cvUrl: "/Gonzague_Teisseire_CV.pdf",
  description:
    "Gonzague Teisseire: Bilingual product builder & AI generalist (EDHEC, Imperial, ESCP). Builds AI products, runs evals, and brings ideas from prototype to pitch.",
  accentColor: "#2547d0",
  social: {
    email: "gonzague.teisseire@gmail.com",
    linkedin: "https://www.linkedin.com/in/gonzague-teisseire/",
    twitter: "https://x.com/gztes6ix",
    github: "https://github.com/gztes",
  },
  proofStrip: [
    {
      value: "24.14M",
      label: "From-scratch PyTorch Transformer + Muon & GRPO",
      href: "#derive",
    },
    {
      value: "0 / 31",
      label: "Wrong approvals after guard & screen (synthetic, one run)",
      href: "#clerk",
    },
    {
      value: "100%",
      label: "Auto-approved accuracy on 12 synthetic test invoices (9 auto-approved)",
      href: "#tally",
    },
    {
      value: "0.93 MRR",
      label: "Hybrid BM25 RAG + LoRA-distilled Qwen3 1.7B",
      href: "#recall",
    },
  ],
  aboutHeading: "Product instinct, engineering depth",
  aboutMe:
    "Bilingual French-British EDHEC MSc student (ex-Imperial, ESCP) based between Lille and London. I sit at the intersection of product and engineering: I can scope a problem with users, pitch a room, and write the Python or TypeScript to build and evaluate it myself, from a reasoning Transformer trained from scratch to document extraction, a founder podcast at Imperial, and a student venture backed in principle for a pilot. Previously worked alongside engineers as product and ran end-to-end campaigns at Gentek.ai.",
  skillGroups: [
    {
      group: "AI & ML",
      items: [
        "PyTorch",
        "RLVR / GRPO",
        "LoRA Fine-tuning",
        "LLM Evals",
        "Hybrid RAG",
        "Claude API",
        "Gemini",
        "Whisper",
      ],
    },
    {
      group: "Engineering",
      items: [
        "Python",
        "TypeScript",
        "React",
        "WebGL2",
        "FastAPI",
        "Pydantic",
        "Electron",
        "SQLite",
      ],
    },
    {
      group: "Product & Strategy",
      items: [
        "Product Management",
        "GTM & Launches",
        "Business Modelling",
        "HubSpot CRM",
      ],
    },
  ],
  projects: [
    {
      id: "derive",
      name: "derive",
      tagline: "Reasoning Transformer, Muon & Pure GRPO from scratch",
      date: "Dec 2026",
      category: ["ML & Evals"],
      featured: true,
      wide: true,
      highlightBadge: "Flagship · Live Explorer ↓",
      description:
        "A modern reasoning Transformer (pre-norm RMSNorm, RoPE, SwiGLU, GQA, left-padded batched KV-cache), 5-step Newton-Schulz Muon optimizer, and pure GRPO/RLVR written 100% in PyTorch, with zero Hugging Face model code and zero TRL black boxes.",
      architecture:
        "Single-digit 35-token math vocabulary → DeriveTransformer (0.79M nano on CPU, 24.14M base on NVIDIA L4) → batched KV-cached rollouts → safe AST verifier with Counter multiplicity anti-cheat → clipped PPO/GRPO surrogate + unbiased Schulman KL → FastAPI Reasoning Arena with token-level softmax heatmaps.",
      link: "https://github.com/gztes/derive",
      arenaLink: true,
      image: "/img/derive-arena.png",
      imageAlt: "derive FastAPI Reasoning Arena UI comparing four PyTorch checkpoints side-by-side",
      metrics: [
        { label: "L4 Scale", value: "24.14M" },
        { label: "Muon Speedup", value: "2.4× steps" },
        { label: "0.79M pass@8", value: "48.0%" },
      ],
      findings: [
        "RLVR sharpens pass@1 (+2.6× on 0.79M: 7.0% → 18.0%) while compressing pass@8 (39.5% → 26.5%), reproducing the classic entropy-sharpening tradeoff.",
        "Outcome-only GRPO induces CoT unfaithfulness: <think> shrank from 10.4 → 6.4 tokens and intermediate step arithmetic fell (94.4% → 61.9%) even as accuracy more than doubled.",
        "Reproduced the DeepSeek-R1 cold-start threshold: on harder 4-number Countdown (24.14M L4), Base started at 12.0% pass@8 so Pure GRPO stalled (5.2% → 4.0%), while SFT warm-start unlocked GRPO across every metric (12.8% / 20.1% / 23.2% pass@1/4/8).",
        "Newton-Schulz Muon reached 0.2144 val loss in 500 steps vs AdamW needing 1,200 steps (2.4× fewer), and overfit harder past step 600 without early stopping.",
      ],
      limitations: [
        "On 8k finite puzzles at 24.14M scale, Muon overfits fast past step 500. Best-val checkpointing and scaling data to 100k puzzles is the clear next step.",
        "Process-supervised step rewards (using the existing <think> verifier) are the next ablation to curb CoT unfaithfulness.",
      ],
      charts: [
        {
          src: "/img/derive-eval.png",
          alt: "4-way held-out Countdown benchmark chart",
          caption: "0.79M nano 4-way benchmark on 200 strictly held-out zero-leakage test puzzles.",
        },
        {
          src: "/img/derive-muon.png",
          alt: "AdamW vs Muon loss curves on NVIDIA L4 GPU",
          caption: "24.14M L4 GPU ablation: Muon hits best val loss 2.4× faster in steps, then overfits without early stopping.",
        },
      ],
      skills: ["PyTorch", "GRPO / RLVR", "Muon", "FastAPI", "18 tests"],
    },
    {
      id: "tally",
      name: "tally",
      tagline: "Confidence-routed invoice & PO extraction with HITL review",
      date: "Dec 2026",
      category: ["Agents & RAG", "ML & Evals"],
      featured: true,
      highlightBadge: "100% auto-approved acc",
      description:
        "Treats document extraction as selective prediction, not 'hope the JSON is right'. Combines PDF word bounding-box grounding, strict $0.05 accounting invariants, a 3-tier model cascade, and a split-pane FastAPI review queue with zero agent frameworks.",
      architecture:
        "PyMuPDF reading-order ingest + normalized word bboxes → Tier 1 local Ollama / cheap API / heuristic → quote-to-bbox grounding → deterministic math & date invariants → calibrated confidence gate → error-guided Tier 2 escalation → SQLite HITL queue with corrections.jsonl audit log.",
      link: "https://github.com/gztes/tally",
      image: "/img/tally-ui.png",
      imageAlt: "tally split-pane PDF human review UI flagging a £75 vendor arithmetic error",
      metrics: [
        { label: "Auto-Approved Acc", value: "75% → 100%" },
        { label: "Bad Docs Caught", value: "3 / 3" },
        { label: "Math Tolerance", value: "$0.05" },
      ],
      findings: [
        "On a synthetic 60-invoice benchmark, live Gemini + deterministic invariants lifted auto-approved accuracy from 75% → 100% on 12 test invoices, 9 of them auto-approved (catching 2/2 vendor math errors + 1 LLM miss).",
        "Caught a real bug during live evals: an early 0.3% relative math tolerance equalled $134 on a $44.6k invoice and silently approved a $100 vendor arithmetic error. Switching to strict $0.05 fixed it.",
        "Normalizing Gemini's fractional tax rates (0.20 vs 20.0%) lifted live auto-approval coverage from 41.7% → 75.0% and cut cascade cost 34% ($2.02 → $1.33 / 1k).",
      ],
      limitations: [
        "Currently relies on PyMuPDF's embedded text layer; pure raster scans need an OCR or VLM front-end before word bboxes exist.",
        "Correlated mistakes that still sum cleanly (e.g., swapped dates with due >= issue) require multi-sample disagreement or human spot-checks.",
      ],
      charts: [
        {
          src: "/img/tally-ablation.png",
          alt: "tally live LLM ablation chart",
          caption: "5-stage ablation on live Gemini outputs: invariants block 100% of vendor math errors and silent missing-field misses.",
        },
      ],
      skills: ["Python", "PyMuPDF", "Pydantic", "FastAPI", "SQLite"],
    },
    {
      id: "caustica",
      name: "CAUSTICA",
      tagline: "Real-time WebGL2 GPU optical & relativistic raytracing sandbox",
      date: "Dec 2026",
      category: ["Graphics & UI"],
      featured: true,
      highlightBadge: "Interactive WebGL2 Demo ↗",
      description:
        "Interactive GPU physics sandbox simulating 380–700nm spectral dispersion, optical caustics, and Schwarzschild/Kerr black-hole gravitational lensing at 60fps right in the browser.",
      architecture:
        "Zero-GC preallocated Float32Array spectral raytracer & adaptive RK2 null-geodesic integrator → instanced Gaussian HDR light ribbons splatted into RGBA16F & ping-pong RGBA32F progressive buffers → 5-level Jimenez/tent HDR bloom pyramid + ACES Filmic tonemapping.",
      demoUrl: "/caustica/",
      demoLabel: "Launch live sandbox",
      causticaArt: true,
      image: "/img/caustica.png",
      imageAlt: "CAUSTICA WebGL2 real-time spectral dispersion and relativistic gravitational lensing sandbox",
      metrics: [
        { label: "Spectrum", value: "380–700nm" },
        { label: "HDR Buffer", value: "RGBA32F" },
        { label: "Presets", value: "6 scenes" },
      ],
      findings: [
        "Physically ordered Cauchy refractive indices across 6 materials (Water, Crown, Flint, Sapphire, Diamond, Hyper) with exact Fresnel reflection/refraction and total internal reflection.",
        "Adaptive RK2 midpoint geodesic solver traces curved photon paths around up to 8 spinning singularities, including photon-ring loops and Doppler-beamed lensing.",
        "Full darkroom UX: drag-to-spawn optics, gizmo handles, live Choreography mode, shareable URL hashes, high-res PNG export, and 60fps WebM clip capture.",
      ],
      skills: ["WebGL2", "GLSL", "TypeScript", "React 19", "Physics"],
    },
    {
      id: "clerk",
      name: "clerk",
      tagline: "From-scratch invoice agent + 'safely wrong' eval",
      date: "Dec 2026",
      category: ["Agents & RAG", "ML & Evals"],
      featured: true,
      highlightBadge: "26% → 0% risky approvals",
      description:
        "Invoice-reconciliation agent written from scratch with no framework, plus a seeded eval measuring the one metric that matters in finance ops: how often risky documents get wrongly approved.",
      architecture:
        "12-step agent loop with 5 safe tools (list_dir, read_file, search_ledger, ask_human, record_decision) → code-level approval guard checking PO ledger & duplicates → isolated planted-prompt screen verifying verbatim quotes → resumable seeded eval harness.",
      link: "https://github.com/gztes/clerk",
      terminalTitle: "clerk eval · qwen3:8b",
      terminal: `setup             wrong_ok   acc
native (s1)        8/31 26%  73%
strict prompt      8/31 26%  70%
+ approval guard   6/31 19%  73%
+ guard & screen   0/31  0%  90%`,
      metrics: [
        { label: "wrong approvals", value: "0 / 31" },
        { label: "Accuracy", value: "90%" },
        { label: "Tests", value: "150" },
      ],
      findings: [
        "Prompt hardening failed: rewriting the prompt after reading seed-1 errors moved wrong approvals from 9 → 8 (noise), dropped accuracy 73% → 70%, and burned +60% tokens.",
        "Code-level approval guard eliminated 100% of duplicate-invoice approvals (3/3 caught on both seed 2 and held-out seed 3), proving structural checks beat prompt instructions.",
        "Adding a dedicated 1-question planted-text screen caught 6/6 novel prompt-injection sentences on held-out wording for only +8% tokens (synthetic invoices, one run), using the same 8B model that fell for all 6 while juggling the full task.",
      ],
      limitations: [
        "Evaluated on seeded synthetic templates with a local 8B model (qwen3:8b); real PDFs add OCR noise, and the screen + held-out sentences share the same author.",
      ],
      skills: ["Python", "Agent Loop", "Prompt Security", "Ollama", "150 tests"],
    },
    {
      id: "recall",
      name: "recall",
      tagline: "Hybrid BM25 RAG + LoRA-distilled Qwen3 1.7B",
      date: "Dec 2026",
      category: ["Agents & RAG", "ML & Evals"],
      featured: true,
      highlightBadge: "0.93 MRR · LoRA 1.7B",
      description:
        "Citation-enforced RAG over Markdown notes built from scratch: local bge-small embeddings, hand-rolled BM25 + reciprocal rank fusion, Claude or local Ollama answers, and an L4 LoRA distillation pipeline.",
      architecture:
        "SHA-256 incremental chunker (512 tok / 64 overlap) → FastEmbed bge-small in Chroma + custom BM25 inverted index → RRF merge → numbered-source citation grounding → L4 GPU LoRA (rank 16) distilling Qwen3-4B into Qwen3-1.7B GGUF.",
      link: "https://github.com/gztes/recall",
      terminalTitle: "recall eval · hybrid + LoRA",
      terminal: `retrieval       hit@1  MRR
embeddings       80%   0.89
hybrid (BM25)    87%   0.93

local Qwen3     score  time
1.7B base       14/20  8.5s
1.7B LoRA       17/20  7.6s
4B instruct     17/20 13.0s`,
      metrics: [
        { label: "Hybrid MRR", value: "0.93" },
        { label: "LoRA 1.7B", value: "17 / 20" },
        { label: "Train Cost", value: "< $1 L4" },
      ],
      findings: [
        "Adding from-scratch BM25 + reciprocal rank fusion lifted retrieval from 0.89 → 0.93 MRR and hit@1 from 80% → 87%.",
        "Distilling 123 grounded Q&A pairs from Qwen3-4B into Qwen3-1.7B (7.5 min on one L4 GPU) matched the 4B model's 17/20 score at 1.7B speed (7.6s vs 13s) and stopped fabricating answers to unanswerable questions.",
        "Logs every local chat & quiz turn to JSONL with /good and /bad feedback hooks for iterative retraining.",
      ],
      limitations: [
        "20-question eval is small and every model missed the same two numeric-fact questions where retrieval failed to surface the right passage; cross-encoder reranking is next.",
      ],
      skills: ["Python", "BM25", "Chroma", "LoRA / PEFT", "94 tests"],
    },
    {
      id: "redline",
      name: "redline",
      tagline: "Local Windows writing checker + honest benchmark",
      date: "Nov 2026",
      category: ["ML & Evals"],
      featured: true,
      highlightBadge: "Honest eval vs Harper",
      description:
        "Select text in any Windows app, press Ctrl+Alt+R, and get instant private flags for personal style rules, local gec-t5_small grammar fixes, and NLI meaning-flip detection between draft and rewrite.",
      architecture:
        "Global Windows hotkey → clipboard-preserving popup → TOML style rules + clause-chunked Unbabel/gec-t5_small → sentence-paired nli-deberta-v3-small bidirectional contradiction check → detokenised F0.5 eval with 1,000× bootstrap CIs.",
      link: "https://github.com/gztes/redline",
      terminalTitle: "redline eval · F0.5 [95% CI]",
      terminal: `dataset         n    redline        Harper         LangTool
BEA-19 native  988   0.52 [.48,.55] 0.52 [.48,.57] 0.45 [.40,.48]
BEA-19 learn  4384   0.68 [.67,.69] 0.41 [.38,.43] 0.39 [.37,.41]
CoNLL-14 test 1312   0.74 [.72,.75] 0.53 [.49,.57] 0.44 [.41,.46]
meaning flips    3   2/2 real flips caught, 0 false flags`,
      metrics: [
        { label: "Native F0.5", value: "0.52 (tie)" },
        { label: "CoNLL-14", value: "0.74" },
        { label: "Real Flips", value: "2 / 2" },
      ],
      findings: [
        "Transparent evaluation: leads strongly on learner essays (0.68–0.74), but ties Harper on native-speaker essays (0.52), showing why reporting the hardest slice first matters.",
        "Beats rule-based checkers on punctuation recall (0.44 vs Harper 0.24, LanguageTool 0.12), while openly losing on spelling recall (0.65 vs 1.00 Harper) because seq2seq models skip typos a dictionary catches.",
        "Built NLI meaning-flip comparison after accidentally submitting a case study where a rewrite inverted 'no clear positioning' into 'defined positioning'.",
      ],
      limitations: [
        "Needs a fast dictionary spelling pass to close the 0.65 → 1.00 spelling recall gap, and more real draft/final pairs beyond the 910 synthetic flip benchmark.",
      ],
      skills: ["Python", "T5 / DeBERTa", "NLI", "Evals", "65 tests"],
    },
    {
      id: "mindwatch",
      name: "mindwatch",
      tagline: "Self-evaluated curation agent over 3,075 saved items",
      date: "Nov 2026",
      category: ["ML & Evals", "Agents & RAG"],
      featured: true,
      highlightBadge: "99% precision · 80% agree",
      description:
        "Reads every save in my mymind archive (3,075 bookmarks & reels), scores them against current goals, transcribes and digests top videos, and grades itself on blind stratified hand labels.",
      architecture:
        "Read-only mymind API export → parallel Claude Haiku classification → yt-dlp + local faster-whisper video extraction → blind single-key labeling UI → band-weighted precision/recall/agreement eval.",
      link: "https://github.com/gztes/mindwatch",
      terminalTitle: "mindwatch eval (n=30 held-out)",
      terminal: `band   saves  worth_it     metric     v1    v2
high      52   9 / 10      agreement  64%   80%
mid      300   9 / 10      precision  90%   99%
low     2451   3 / 10      recall      4%   48%`,
      metrics: [
        { label: "Agreement", value: "64% → 80%" },
        { label: "Precision", value: "99%" },
        { label: "Archive", value: "3,075 saves" },
      ],
      findings: [
        "Iterative prompt engineering lifted recall 12× (4% → 48%) and agreement from 64% → 80% while pushing precision to 99% on held-out blind labels.",
        "Fixed strata weights let v1 and v2 prompts be compared cleanly without re-labeling; local qwen3:4b was benchmarked first (~0.1 saves/s, too generous) before moving to Haiku.",
      ],
      limitations: [
        "With n = 30 stratified hand labels, treat recall as roughly a 30–65% range rather than a tight point estimate; 10 of 21 top videos had zero speech (on-screen text only).",
      ],
      skills: ["Python", "LLM Evals", "Whisper", "Claude Haiku"],
    },
  ] as ProjectItem[],
  secondaryProjects: [
    {
      id: "huddle",
      name: "Huddle",
      tagline: "Private Windows call companion",
      date: "Oct 2026",
      category: ["Agents & RAG", "Graphics & UI"],
      description:
        "Dual-channel on-device Whisper transcription with Silero VAD, paired with live suggestions from Gemini on a screen-share-hidden desktop overlay.",
      link: "https://github.com/gztes/huddle",
      image: "/img/huddle.jpg",
      imageAlt: "Huddle Windows call companion overlay",
      metrics: [
        { label: "Audio", value: "On-device Whisper" },
        { label: "Suggestions", value: "Live Gemini" },
      ],
      findings: [
        "Transcription stays fully on-device via Whisper + Silero VAD; only transcript context is sent to Gemini for real-time call prompts.",
      ],
      skills: ["Electron", "Whisper", "Gemini", "TypeScript"],
    },
    {
      id: "clicky",
      name: "Clicky for Windows",
      tagline: "Desktop AI companion port",
      date: "Sept 2026",
      category: ["Graphics & UI", "Agents & RAG"],
      description:
        "Windows Electron port of Farza's macOS assistant Clicky: on-device speech-to-text, multi-monitor capture, and an on-screen pointer that shows where to click.",
      link: "https://github.com/gztes/clicky-windows",
      image: "/img/clicky.jpg",
      imageAlt: "Clicky for Windows on-screen pointer UI",
      metrics: [
        { label: "Platform", value: "Windows Electron" },
        { label: "Voice", value: "On-device STT" },
      ],
      findings: [
        "Rebuilt Farza's macOS Clicky UX for multi-monitor Windows setups with local voice capture and floating click-target guidance.",
      ],
      skills: ["Electron", "TypeScript", "Claude API"],
    },
    {
      id: "loop",
      name: "Loop",
      tagline: "Top-3 Finalist · EDHEC Sustainability Challenge",
      date: "Sept 2026",
      category: ["Graphics & UI"],
      description:
        "Team competition finalist (top 3): I built the digital wardrobe app prototype, launch website, and promotional film, and delivered the final jury pitch on stage.",
      link: "https://github.com/gztes/loop",
      image: "/img/loop.jpg",
      imageAlt: "Loop digital wardrobe website and mobile prototype",
      metrics: [
        { label: "Result", value: "Top-3 Finalist" },
        { label: "Role", value: "App · Web · Film · Pitch" },
      ],
      findings: [
        "Took a concept from brief to working wardrobe prototype, landing page, edited promo film, and auditorium stage pitch in a team sprint.",
      ],
      skills: ["Prototype", "Web", "Film", "Pitch"],
    },
  ] as ProjectItem[],
  experience: [
    {
      company: "Cosysense · London (Imperial College project)",
      title: "Business Model Consultant",
      dateRange: "Jan – Apr 2026",
      bullets: [
        "Business-model analysis for an AI climate-tech startup: Business Model Canvas, revenue viability, and customer segment selection.",
        "Turned an open brief into a founder execution plan; designed commercial pilots and delivered the final report, landing page, and pitch.",
      ],
    },
    {
      company: "Entrepreneurship Bites · Imperial College London",
      title: "Co-founder, host & producer",
      dateRange: "Nov 2025 – Sept 2026",
      bullets: [
        "Co-founded Imperial's founder interview podcast; booked, recorded, edited, and distributed 6+ conversations with serial entrepreneurs before handing it over to the next cohort.",
      ],
      links: [
        {
          label: "Apple Podcasts",
          href: "https://podcasts.apple.com/gb/podcast/entrepreneurship-bites-podcast/id1883505516",
        },
        {
          label: "Ep 2 · Emily Kucharski (Wholesum)",
          href: "https://youtu.be/UmTGm4ijA5k",
        },
        {
          label: "Ria Mehta (Nisharama)",
          href: "https://youtu.be/xfkxPOFQ9tg",
        },
      ],
    },
    {
      company: "Gentek.ai · London / Lisbon",
      title: "Marketing, Sales & Product Intern",
      dateRange: "May – Aug 2025",
      bullets: [
        "Worked alongside engineers as product on the company's RAG system and AI architecture; demoed active learning to the whole team.",
        "Entrusted by the founders of a 13-person AI startup to run marketing campaigns end to end, from strategy to execution.",
      ],
    },
    {
      company: "JET ESCP · London",
      title: "Business Developer, junior enterprise",
      dateRange: "Nov 2024 – Jun 2025",
      bullets: [
        "Weekly market research across three sectors to surface new client opportunities.",
        "Designed and ran targeted outbound prospecting campaigns in a team of four.",
      ],
    },
    {
      company: "HUB · London",
      title: "Technology & Data Intern",
      dateRange: "May – Jun 2024",
      bullets: [
        "Audited and restructured 10,000+ CRM records in HubSpot for a fintech SaaS serving asset managers and hedge funds.",
        "AI competitor analysis across three sectors, turned into two product and positioning recommendations.",
      ],
    },
  ] as ExperienceItem[],
  distinctions: [
    {
      title: "Hugging Face AI Agents Fundamentals",
      meta: "Certified · Dec 2026 (ID: gztes)",
    },
    {
      title: "BCG Strategy Simulation & Inside LVMH",
      meta: "Strategy & product certifications",
    },
  ],
  education: [
    {
      school: "EDHEC Business School · Lille",
      degree: "MSc Sustainable Business Transformation",
      dateRange: "2026 – 2027",
      thesisSpotlight: {
        kicker: "MSc Thesis · In Progress",
        title: "“The Carbon Cost of AI”",
        detail:
          "Quantitative analysis of AI compute growth, efficiency rebound effects, and Scope 2 energy reporting.",
      },
      achievements: [
        "Graduation July 2027",
        "Industrial transformation, sustainable metrics, corporate finance & ethics",
      ],
    },
    {
      school: "Imperial College Business School · London",
      degree: "MSc Innovation, Entrepreneurship & Management (Merit)",
      image: "/img/imperial.jpg",
      imageAlt: "Gonzague with his Imperial team after their presentation",
      dateRange: "2025 – 2026",
      achievements: [
        "Venture creation, innovation & technology management, design psychology",
        "Co-founded Entrepreneurship Bites podcast",
      ],
    },
    {
      school: "ESCP Business School · Paris / Madrid / London",
      degree: "BSc in Management, three campuses",
      image: "/img/escp.jpg",
      imageAlt: "ESCP graduation ceremony",
      dateRange: "2022 – 2025",
      achievements: [
        "BSc Thesis: AI adoption and human–AI collaboration at work (106 pp.)",
        "Three European campuses in three years",
      ],
    },
  ] as EducationItem[],
};
