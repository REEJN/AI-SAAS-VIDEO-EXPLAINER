# Multi-Agent Parallel Creation Workflow

Build a 60-second 8-scene Remotion explainer in minutes by parallelizing independent build tracks without write conflicts.

---

## Execution Topology

```
[Parent Coordinator]
   ├── Phase 1: Grill User & Lock docs/video/brief.md
   │
   ├── Wave 1 (Parallel)
   │     ├── env-engineer ──> Portable Node, Remotion, Python TTS/FFmpeg deps
   │     ├── image-generator #1 ──> Brand app icon / logo mark
   │     ├── image-generator #2 ──> Hero editorial lifestyle image
   │     └── Coordinator ──> Fetch real stock photos + copy shared components
   │
   ├── Wave 2 (Sequential Gate, ~20s)
   │     └── Run scripts/generate_audio.py ──> Produces VO MP3s, BGM/SFX, src/timing.json
   │
   ├── Wave 3 (Parallel Scene Builders — Disjoint Files)
   │     ├── motion-designer A ──> Scene1, Scene2, Scene3
   │     ├── motion-designer B ──> Scene4, Scene5, Scene6
   │     ├── motion-designer C ──> Scene7, Scene8
   │     └── Coordinator ──> MasterVideo.tsx, Root.tsx, tsconfig.json
   │
   └── Wave 4 (Verification & Final Render)
         └── tsc --noEmit -> Hero stills inspection -> Fix pass -> Final 1080p MP4 + qa_verify.py
```

---

## Contention & Quality Rules

1. **Lock shared contracts before Wave 3:** `src/theme.ts`, `src/easings.ts`, `src/timing.json`, `src/components/*`, and exact exported scene component signatures (`React.FC<{ duration: number }>`) must exist *before* dispatching scene builders.
2. **Disjoint ownership:** Never let two agents edit the same `.tsx` file. Each `motion-designer` owns only its assigned scene files.
3. **Pass exact SFX cue frames:** Tell Scene builders the exact local tap/reveal frames wired in `MasterVideo.tsx` (e.g., Scene 3 tap at `68`, Scene 4 toggle at `95`, Scene 5 pay tap at `75`, Scene 6 RSVP at `115`) so visuals and audio SFX land on the identical frame.
4. **Always run pixel QA before final render:** TypeScript compilation never catches overlapping pills, parked touch pointers, or late Bento cards that haven't entered yet. Render 1 hero still per scene, inspect all of them, patch in parallel, then run the full render.
