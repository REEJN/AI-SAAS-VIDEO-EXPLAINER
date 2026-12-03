# AI SaaS Video Explainer Skill

An open-source AI agent skill for producing **Apple / Google / Base44-style SaaS product explainer videos (30s–90s, 1080p MP4)** in code using **Remotion**, **neural voiceover narration**, **procedural ambient music & UI SFX**, **real photography**, a **persistent navigating smartphone UI**, and **parallel multi-agent scene generation**.

Instead of dumping generic floating-card slide decks, this skill **grills you first** through a structured creative & technical intake, locks a voice-synced timeline (`timing.json`), dispatches parallel scene-builder agents, inspects rendered stills pixel-by-pixel, and renders a mastered H.264 + AAC video.

---

## 🎬 Live Video Example: CDM PORTAL (60s Explainer)

Built end-to-end with this exact workflow for a fictional smart campus mobile portal (**CDM PORTAL**):

https://github.com/REEJN/AI-SAAS-VIDEO-EXPLAINER/raw/main/examples/cdm-portal/out/cdm-portal-explainer.mp4

> **Direct Video File:** [`examples/cdm-portal/out/cdm-portal-explainer.mp4`](./examples/cdm-portal/out/cdm-portal-explainer.mp4) (`60.0s` · `1920×1080` · `30fps` · `H.264 + AAC` · `33.5 MB`)

VIDEO LINK: https://streamable.com/w03f9h

### Full 60-Second Storyboard Contact Sheet
![CDM PORTAL 60s Storyboard Contact Sheet](./examples/cdm-portal/out/contact-sheet.jpg)

| Time | Scene | Visual & Narrative Beat |
| :--- | :--- | :--- |
| `0.0s – 6.5s` | **1. The Chaos** | Dark ink backdrop, scattered campus alerts (*40 unread emails, missed room change*) |
| `6.5s – 12.5s` | **2. Meet CDM Portal** | Shifts to bright daylight with real campus photography, custom logo, and rising phone UI |
| `12.5s – 19.9s` | **3. Live Schedule** | 2.5D phone navigation; touch tap triggers live room update (`Room 402` → `Lab 2B`) |
| `19.9s – 28.0s` | **4. Grades & Progress** | Animated `3.92 GPA` ring, coursework bars, and interactive `Parent Sync` toggle |
| `28.0s – 36.3s` | **5. One-Tap Pass & Tuition** | Digital Campus ID with QR code + 4-second tuition clearance (`Receipt #8821`) |
| `36.3s – 43.4s` | **6. Campus Connect** | Faculty chat, live announcement banner, and one-tap event RSVP |
| `43.4s – 51.6s` | **7. Proven Impact** | Dark Bento grid (`42` campuses, `94%` faster clearance, `12 hrs` saved, `4.9 ★`) |
| `51.6s – 60.0s` | **8. Finale CTA** | Clean white brand lockup (*"Every class. Every grade. One pocket."*) + `2.6s` hold |

---

## ⚙️ How It Works

```
┌──────────────────────────────────────────────────────────────────────┐
│ Phase 1: Interactive Grill (grill-playbook.md)                       │
│  • Product identity, hook pain, device framing (Phone / Web / Hybrid) │
│  • 3–4 concrete UI taps, realistic sample data, stats & asset scope  │
└──────────────────────────────────┬───────────────────────────────────┘
                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│ Phase 2: Assets + Voice-Locked Timeline (generate_audio.py)          │
│  • Generates brand logo / hero imagery + fetches real photography    │
│  • Synthesizes Neural TTS per scene (edge-tts) + measures durations  │
│  • Generates procedural 120 BPM ambient BGM + UI SFX (tap/whoosh)    │
│  • Outputs frame-exact src/timing.json (zero narration clipping)     │
└──────────────────────────────────┬───────────────────────────────────┘
                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│ Phase 3–4: Multi-Agent Parallel Remotion Build                       │
│  • Shared deterministic primitives (Stage, Title, PhoneFrame, Cursor)│
│  • 2–3 Motion Designer subagents build disjoint scenes in parallel   │
│  • Momentum carried across cuts (whip-left, whip-right, push, pull)  │
└──────────────────────────────────┬───────────────────────────────────┘
                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│ Phase 5: Pixel QA & Master Export (qa_verify.py)                     │
│  • tsc --noEmit + 1 hero still per scene + late-frame hold check     │
│  • H.264 + AAC 1080p render -> ffprobe, volumedetect, contact sheet  │
└──────────────────────────────────────────────────────────────────────┘
```

### Key Principles Enforced by the Skill
- **Interactive Grilling First:** The agent will interview you in focused rounds about your app's real workflows, sample personas, device framing, stats policy, and voice direction before writing a single scene.
- **Deterministic Remotion Motion:** Zero CSS `transition`/`@keyframes` and zero `Math.random()`. Everything runs on `useCurrentFrame()`, `interpolate()`, and `spring()`.
- **Momentum Across Cuts (`Stage.tsx`):** Exits accelerate into cuts (`whip-left`, `push`) and entrances decelerate out of cuts (`pull-back`, `whip-left`) so transitions never feel like static slide decks.
- **Tonal Contrast Arc:** Alternates lighting and layout polarity (Dark Hook → Daylight Reveal → Light UI → Dark Bento Impact → Pure White Finale).
- **Mandatory Visual Still QA:** Renders and inspects key frames before full MP4 encoding to catch text overlap, parked touch cursors, or off-grid elements.

---

## 🚀 Installation & Guide

### Option 1: Install via `skills` CLI (Antigravity / Claude Code / Cursor / Codex)
```bash
npx skills add REEJN/AI-SAAS-VIDEO-EXPLAINER
```

### Option 2: Manual Install into Antigravity
Copy `skills/ai-saas-video-explainer/` into either:
- **Project workspace:** `.agents/skills/ai-saas-video-explainer/`
- **Global machine config:** `~/.gemini/config/skills/ai-saas-video-explainer/`

### Triggering the Skill in Your App Repo
Once installed, simply prompt your AI coding agent inside your app's workspace:
> *"Create a 60-second SaaS promo explainer video for my app using the `ai-saas-video-explainer` skill."*

The agent will activate [`skills/ai-saas-video-explainer/SKILL.md`](./skills/ai-saas-video-explainer/SKILL.md), grill you on your app's screens and storyline, generate the audio & timeline, spin up parallel subagents, and render the final MP4.

---

## 🛠️ Commands Reference

### 1. Install Python Audio & QA Dependencies
```bash
pip install edge-tts numpy scipy mutagen pillow imageio-ffmpeg
```

### 2. Generate Voiceover, Ambient BGM, UI SFX & `timing.json`
```bash
python skills/ai-saas-video-explainer/scripts/generate_audio.py \
  --project-dir . \
  --script script.json \
  --voice en-US-AndrewMultilingualNeural \
  --rate "+14%" \
  --duration 60 \
  --fps 30
```

### 3. Preview & Run the Included CDM PORTAL Example
```bash
cd examples/cdm-portal
npm install

# Open interactive Remotion Studio preview
npx remotion studio src/index.ts

# Render a single QA still frame (e.g., frame 465)
npx remotion still src/index.ts Master out/stills/check.jpg --frame=465

# Render full 60s 1080p MP4 with H.264 + AAC audio
npx remotion render src/index.ts Master out/cdm-portal-explainer.mp4 \
  --codec=h264 --audio-codec=aac --pixel-format=yuv420p --crf=18
```

### 4. Run Automated Stream, Audio Headroom & Contact Sheet QA
```bash
python skills/ai-saas-video-explainer/scripts/qa_verify.py \
  examples/cdm-portal/out/cdm-portal-explainer.mp4 \
  --out-sheet examples/cdm-portal/out/contact-sheet.jpg
```

---

## 📂 Repository Structure

```text
AI-SAAS-VIDEO-EXPLAINER/
├── README.md
├── LICENSE
├── skills/
│   └── ai-saas-video-explainer/
│       ├── SKILL.md                         # Core skill workflow + Phase 1 Grill Gate
│       ├── references/
│       │   ├── grill-playbook.md            # 3-round creative & technical interview guide
│       │   ├── motion-architecture.md       # Apple/Google/Base44 rules & anti-template checklist
│       │   ├── audio-pipeline.md            # Neural TTS, dynamic timing.json & procedural SFX
│       │   └── multi-agent-orchestration.md # Parallel subagent split & contention rules
│       ├── scripts/
│       │   ├── generate_audio.py            # TTS + BGM + SFX + timing.json generator
│       │   └── qa_verify.py                 # ffprobe + volumedetect + 4x4 contact sheet QA
│       └── assets/
│           └── components/                  # Stage, Title, PhoneFrame, Cursor, Primitives, easings
└── examples/
    └── cdm-portal/                          # Full 60s CDM PORTAL Remotion project + rendered MP4
```

---

## 📄 License

MIT License — see [LICENSE](./LICENSE).
