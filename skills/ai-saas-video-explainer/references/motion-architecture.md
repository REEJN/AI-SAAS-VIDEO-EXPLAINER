# Motion Architecture & Anti-Template Rules

Distilled from `remotion-dev/skills`, `vibe-motion/remotion-code-motion-explainer`, and `noamdorr/saas-product-demo-video`, plus lessons learned building the 60s **CDM PORTAL** explainer.

---

## 1. Deterministic Remotion Law

1. **Zero CSS animations or transitions:** Never use CSS `transition`, `@keyframes`, or `animate-*` utility classes. Headless Chromium renders frames out of order across concurrent workers; CSS timers desync and stutter.
2. **Drive 100% of motion from frame math:** Use `useCurrentFrame()`, `interpolate(..., { extrapolateLeft: "clamp", extrapolateRight: "clamp" })`, and `spring({ frame, fps, config })`.
3. **Zero `Math.random()` in render:** Any ambient drift or particle layout must be deterministic via `Math.sin` / `Math.cos` or static lookup tables.
4. **Always use `staticFile()`** for images and audio inside `public/`.

---

## 2. Momentum Across Cuts (`Stage.tsx`)

Slide decks feel choppy because every scene starts at speed `0`, moves, and stops dead at speed `0` before cutting.

- **Outgoing exit accelerates into the cut:** `whip-left`, `whip-right`, or `push` ramps up velocity and subtle shutter blur over the final ~9 frames.
- **Incoming entrance leaves the cut at speed and settles:** `whip-left` / `pull-back` / `push` enters already moving and decelerates smoothly with `ENTER_EASE` or `slowInLand`.
- **Holds drift evenly:** Use linear keyframe camera drifts (`scale: 1 -> 1.022`) during reading holds instead of easing out in the first 20% of the shot.
- **Background color lives on `<Stage background="...">`:** Never paint the scene background on an inner child `<div>`, or stage scale/whip entrances will expose seams at the frame edges.

---

## 3. Tonal Arc & Anti-Template Checklist

Reject generic "AI template" defaults:
- Avoid glowing neon cyberpunk blobs, radial purple-cyan fog everywhere, italic/gradient single words in headlines, gray skeleton placeholder bars, and repeated identical `headline-over-centered-card` layouts.
- **Vary polarity & tone across acts:**
  - *Hook:* Dark Ink (`#090D16`) to establish friction/chaos.
  - *Reveal & UI Walkthrough:* Crisp Daylight (`#F8FAFC`) & Architectural White (`#FFFFFF`), flipping device position (`Right -> Left -> Center -> Right`) so every cut feels fresh.
  - *Impact / Bento Stats:* Return to Dark Ink (`#090D16`) for visual gravity.
  - *Finale:* Resolve cleanly on Pure White (`#FFFFFF`) with a motionless `1.5s–2.6s` brand hold.
- **Frame 0 must be composed:** Never cut into a blank white/dark canvas that populates 15 frames later. The primary headline or device silhouette should be visible on local frame `0`.

---

## 4. Mobile Device Choreography (`PhoneFrame.tsx`)

When using a phone as the persistent navigation platform:
- Keep the hardware shell consistent across scenes (Dynamic Island, status bar, app header, bottom navigation tabs) while updating the active tab pill and screen content.
- Use subtle 2.5D perspective (`perspective(1400px) rotateY(-8deg..+9deg)`) to orient the screen toward the typography block.
- **Pointer hygiene:** Move `<TouchPointer>` cleanly onto the target button (`tapFrames={[tf]}` triggers a press scale + expanding ripple ring), then **fade the pointer out 10–15 frames after the tap** so it never sits parked over button text!
- **No hollow cards:** Inside tall UI cards (receipts, events, transcripts), fill vertical space cleanly with itemized rows, venue/attendee metadata, or avatar stacks rather than leaving awkward white voids.
