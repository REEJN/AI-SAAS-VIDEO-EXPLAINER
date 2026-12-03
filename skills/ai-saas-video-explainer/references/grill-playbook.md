# Interactive Grill Playbook (`ai-saas-video-explainer`)

Never guess a user's product story, target audience, UI workflows, or metrics when building a SaaS promo video. Use this playbook to **grill the user crisply** before writing any Remotion code.

---

## Grilling Rules

1. **Ask in sharp, structured batches (2–3 rounds max)** — never dump a 25-question wall of text, and never proceed on vague answers like *"make it cool and modern"*.
2. **Use `ask_question` for discrete choices** (format, voice, device framing, surface arc, stats policy) and direct follow-up questions for product specifics (workflows, copy, real assets).
3. **Challenge generic fluff:** If the user says *"show a dashboard with features"*, push back: *"Which exact 3 user taps prove the value? What happens on screen before and after each tap?"*
4. **Confirm assumptions explicitly:** If the user delegates a choice (*"you decide"*), log it in `docs/video/brief.md` under **Approved Assumptions** before building.

---

## Round 1: Product, Format & Story Core

Ask these first:

1. **Product Identity**
   - What is the **exact product name**, **short tagline**, and **CTA URL / download store**?
   - Who is the **primary buyer or daily user** (e.g., university students & parents, SaaS ops managers, clinic staff)?
2. **The Pain & The Hook (First 6 Seconds)**
   - What specific daily frustration does the user experience *before* your app? (Concrete numbers/scenarios work best: e.g., *"6 apps, 40 unread emails, missed room change 5 minutes before class"*.)
3. **Format & Runtime**
   - Aspect ratio: `16:9` landscape (`1920×1080` — landing page / YouTube), `9:16` vertical (`1080×1920` — Reels/Shorts/TikTok), or `1:1` square?
   - Target length: `30s` (fast punchy teaser), `45s` (feature spotlight), or `60s` (full narrative explainer)?
4. **Platform Framing**
   - Should the story center on a **Mobile Phone Platform** navigating tabs, a **Desktop Web Browser**, or a **Hybrid** transition?

---

## Round 2: Hero Workflows & Screen Truth

Once Round 1 is clear, grill them on the actual product scenes:

1. **3 to 4 Signature Interactions**
   - Name the exact **3–4 screens/tabs** we should navigate through (e.g., *Today Schedule*, *Live Grades*, *ID & Tuition Pay*, *Campus Chat*).
   - For each screen, what is the **1 cause-and-effect action**?
     - *Example:* Touch pointer taps `One-Tap Clear & Pay` -> button sweeps `0% -> 100%` -> transforms into green `CLEARED • Receipt #8821` in `4.0s`.
2. **Realistic Sample Universe**
   - What realistic persona name, ID format, course/project titles, and dollar/time figures make the UI look authentic (never `"Lorem ipsum"` or `"User 1"`)?
3. **Callouts & Statistics**
   - Should the impact scene include **verified metrics from your product** or **clearly labeled placeholder/demo launch stats** (e.g., *"42 campuses, 94% faster clearance, 12 hrs saved"*), or should we omit numbers and focus purely on workflow proof?

---

## Round 3: Assets, Voiceover & Visual Tone

1. **Brand Assets & Real Photography**
   - Do you have an existing **logo file** (SVG/PNG) or **real product screenshots / photos** we should use?
   - If not, confirm permission to generate a clean app icon + hero lifestyle visual and pull real domain-relevant photography (people, workspaces, avatars).
2. **Voiceover & Audio Direction**
   - Narration voice: Confident Keynote Male (`en-US-AndrewMultilingualNeural`), Warm Editorial Female (`en-US-AvaMultilingualNeural`), Crisp UK Male (`en-GB-RyanNeural`), or no voiceover (music + kinetic captions only)?
   - Speaking pace: Brisk commercial (`+12%` to `+15%`) vs calm documentary (`+0%` to `+6%`).
   - Background music: Minimalist Apple/Base44 ambient pluck + warm pads, or upbeat synth pulse?
3. **Tonal Arc**
   - Default recommendation: **Dark Ink Chaos (Hook)** → **Bright Daylight Reveal** → **Crisp Architectural White/Slate UI** → **Editorial Dark Bento Impact** → **Pure White Brand Lockup**. Ask if their brand requires a dark-only or brand-colored palette instead.

---

## Pre-Build Lock Gate

Before writing `generate_audio.py` or scene code, present a concise **6-line Production Contract** to confirm:
- **Visual Argument:** *"The viewer sees [object/workflow] move from [broken state] to [resolved state], proving [product value]."*
- **8-Scene Beat Map & Word-Counted Script** (~135–150 words for 60s)
- **Asset & Data Scope** (real files + any approved demo stats)
- **Parallel Multi-Agent Build Plan**
