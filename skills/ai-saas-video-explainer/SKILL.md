---
name: ai-saas-video-explainer
description: >-
  Creates studio-grade, voice-narrated SaaS product explainer videos (30s–90s)
  using Remotion, Apple/Google/Base44-style motion graphics, a persistent
  navigating mobile or web device frame, real photography, neural TTS
  voiceover, procedural ambient music + UI SFX, and parallel multi-agent
  scene generation. Always grills the user through an interactive intake
  before writing any scene code. Use when the user asks to create a product
  promo video, SaaS explainer, app launch film, or motion-graphics demo.
---

# AI SaaS Video Explainer

Turn any software product, mobile app, or web platform into a cohesive, broadcast-quality 1080p SaaS explainer video using deterministic Remotion motion graphics, voiceover-locked timing, real imagery, and parallel subagents.

> **Core Philosophy:** Never generate a generic slide deck of floating cards or neon glows. Build one continuous visual world with a tonal arc, a persistent navigating platform (mobile phone or browser stage), real photography, and motion that carries momentum across every cut.

---

## Phase 0: Environment & Tool Check

Before interviewing or building, verify what is available (and bootstrap cleanly without admin rights if needed):
1. **Node.js & Remotion:** Check `node -v`. If missing, install portable Node.js LTS zip into `.tools/node/` and initialize Remotion (`remotion`, `@remotion/cli`, `@remotion/transitions`, `@remotion/shapes`, `@remotion/media-utils`, `lucide-react`).
2. **Browser Executable:** Locate Chrome or Edge (`chrome.exe` / `msedge.exe`) and set `Config.setBrowserExecutable(...)` in `remotion.config.ts`.
3. **Python Audio & QA Tools:** Ensure Python 3 + `edge-tts`, `numpy`, `scipy`, `mutagen`, `pillow`, and `imageio-ffmpeg` are installed.
4. **Online Skill Grounding:** Optionally inspect `remotion-dev/skills`, `vibe-motion/remotion-code-motion-explainer`, and `noamdorr/saas-product-demo-video` for reference primitives.

---

## Phase 1: Grill the User (Mandatory Creative & Technical Intake)

**HARD GATE:** Do NOT write scene components or render audio until you have interviewed ("grilled") the user to resolve product specifics, story beats, platform framing, and visual truth.

Read [references/grill-playbook.md](./references/grill-playbook.md) and interview the user concisely in **focused rounds** (use structured multiple-choice questions via `ask_question` where options are clear, plus brief follow-up probes for product specifics):

1. **Product Identity & Core Promise**
   - Exact app/product name, 1-line tagline, website/CTA URL, and target audience (students, B2B teams, founders, parents, etc.).
   - What is the **single biggest before-and-after transformation** the viewer must understand in 5 seconds?
2. **Platform & Navigation Framing**
   - Which device carries the story?
     - **Mobile-first Phone Platform** (persistent 2.5D smartphone navigating bottom tabs, sheets, QR passes, notifications)
     - **Desktop Web App Stage** (browser viewport + cursor path + command palette)
     - **Hybrid** (desktop problem -> mobile pocket resolution, or vice versa)
   - Aspect ratio & length: `16:9` (1920×1080, YouTube/Landing Page), `9:16` (1080×1920, Reels/TikTok), or `1:1`; duration (`30s`, `45s`, `60s`, or `90s`).
3. **Hero Workflows (The 3–4 Screen Beats)**
   - Push past vague slogans ("fast and easy"). Ask for **3–4 concrete user actions** inside the app (e.g., *"Tap schedule card -> room updates live"*, *"Tap Pay -> 4s receipt cleared"*, *"Toggle Parent Sync -> live toast"*).
   - What **sample user persona, realistic data rows, and UI labels** should appear on screen?
4. **Assets, Logo, Real Images & Statistics**
   - Does the user have an existing logo, app screenshots, or local photos?
   - If not: confirm whether to generate a custom app logo + hero lifestyle images (`image-generator`) and curate real stock photography (campus, workspace, people, avatars).
   - **Statistics policy:** Ask whether to showcase **real metrics** provided by the user or clearly-scoped **illustrative/placeholder launch stats** (never fabricate unapproved real-world claims silently).
5. **Voice Narration, Music & Sound Design**
   - Voice style: energetic keynote male (`en-US-AndrewMultilingualNeural`), warm conversational female (`en-US-AvaMultilingualNeural`), crisp British (`en-GB-RyanNeural`), or silent music-led captions.
   - Music vibe: minimalist Apple/Base44 electronic pluck + warm Rhodes pads, upbeat tech pulse, or user-supplied audio track.
6. **Visual Direction & Tonal Arc**
   - Confirm the tonal contrast arc (e.g., *Dark Problem Chaos -> Bright Daylight Product Reveal -> Clean Architectural UI -> Editorial Dark Impact Stats -> Pure White Finale Lockup*).
7. **Lock the Production Brief**
   - Summarize the locked **Storyline, Scene-by-Scene Voiceover Script, Visual System, and Asset List** in `docs/video/brief.md` and confirm before spawning agents.

---

## Phase 2: Assets & Voice-Locked Timeline

1. **Logo & Real Photography:**
   - Place brand logo (`public/images/logo.png`, transparent-corner crisp PNG or SVG) and real lifestyle/context photos + portrait avatars into `public/images/`.
   - Verify every image loads cleanly and inspect dimensions with Python `PIL.Image`.
2. **Generate Voiceover + Music + SFX First:**
   - Adapt [scripts/generate_audio.py](./scripts/generate_audio.py) with the approved scene-by-scene script.
   - Generate neural TTS `.mp3` clips per scene, measure exact spoken durations via `mutagen`, synthesize the ambient BGM bed (`bgm.wav`) + tactile UI SFX (`sfx-tap.wav`, `sfx-whoosh.wav`, `sfx-chime.wav`), and emit `src/timing.json`.
   - **Rule:** Every scene's `duration` MUST be at least `voDurationFrames + 12` frames so narration never clips across cuts, and the final scene MUST include `>= 45` frames (`1.5s–2.6s`) of motionless brand hold after the last spoken word.

---

## Phase 3: Visual System & Motion Primitives

Copy the battle-tested primitives from `assets/components/` into `src/components/`:
- `Stage.tsx` & `SubClock.tsx` — Scene camera (`enter`/`exit` momentum moves: `whip-left`, `whip-right`, `push`, `pull-back`, plus `<Depth z={...}>` parallax).
- `Title.tsx` — Masked per-line kinetic typography that enters on beat and exits with the Stage's momentum.
- `PhoneFrame.tsx` — 2.5D Titanium smartphone frame with Dynamic Island, status bar, persistent header, and customizable bottom navigation tabs.
- `Cursor.tsx` — Tip-anchored `TouchPointer` with tap-frame ripple bursts.
- `Primitives.tsx` & `easings.ts` — `PopIn`, `MaskReveal`, `AnimatedCounter`, and Apple/Google bezier curves.

Read [references/motion-architecture.md](./references/motion-architecture.md) for strict anti-slop rules:
- Zero CSS `transition` / `animation` / `@keyframes` (all motion must read `useCurrentFrame()`).
- Zero `Math.random()` inside render components.
- Frame `0` of every scene must already be visually composed (no blank white/black opener frames).
- Alternate layout polarity and tone across consecutive scenes.

---

## Phase 4: Multi-Agent Parallel Scene Construction

Read [references/multi-agent-orchestration.md](./references/multi-agent-orchestration.md) to split work cleanly with zero file contention:
1. **Agent 1 (Env & Audio Engineer):** Installs Node/Remotion/Python tooling, runs `generate_audio.py`, locks `src/timing.json`.
2. **Asset Agents (Parallel `image-generator` / Photo Fetcher):** Creates brand logo + hero imagery while fetching real photography.
3. **Motion Designer Agents (2–3 Parallel Writers):** Split scenes evenly (e.g., Scenes 1–3, Scenes 4–6, Scenes 7–8) after `src/theme.ts`, `src/timing.json`, and `src/components/` are locked.
4. **Master Assembly:** Wire all scenes, `bgm.wav`, per-scene voiceover `<Audio>` tracks, and frame-exact SFX cues in `src/MasterVideo.tsx` and `src/Root.tsx`.

---

## Phase 5: Visual QA, Audio Probe & Final Render

Never deliver blindly after a green TypeScript compile—bugs in timing, pointer targets, wrapping, or blank gaps only show up in rendered pixels.

1. **Typecheck:** Run `tsc --noEmit` -> must exit `0`.
2. **Hero Stills + Hold Check:** Render 1 hero still per scene plus two late finale frames (e.g., `duration - 50` and `duration - 1`) via `npx remotion still` and inspect every image visually. Fix any clipping, overlap, empty card gaps, or un-landed animations.
3. **Full Render:**
   ```bash
   npx remotion render src/index.ts Master out/explainer.mp4 --codec=h264 --audio-codec=aac --pixel-format=yuv420p --crf=18
   ```
4. **Automated Verification:** Run [scripts/qa_verify.py](./scripts/qa_verify.py) to verify stream resolution/FPS/duration (`ffprobe`), audio loudness/headroom (`volumedetect`, ensuring zero clipping), and generate a 4×4 full-timeline `contact-sheet.jpg` for final visual sign-off.
