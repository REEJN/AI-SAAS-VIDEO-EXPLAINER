# Voice-Locked Audio Pipeline & Procedural Sound Design

Narration-led explainers fail when scene cuts fight spoken phrasing or when voiceover clips bleed across scene boundaries. This pipeline guarantees millisecond-accurate alignment.

---

## 1. Script Budget for 60 Seconds

- At crisp commercial pace (`RATE = "+12%"` to `"+15%"` in Microsoft Edge Neural TTS), target **135–150 words** for a **60.0s (1800 frames @ 30fps)** video.
- Keep each scene's script to **1–2 tight sentences (12–22 words)** so the visuals can breathe for `0.4s–0.55s` before each cut.
- Reserve **2.0s–2.6s** (`60–78 frames`) of clean padding at the end of the final scene for an unhurried brand lockup hold.

---

## 2. Dynamic `timing.json` Generation

In `scripts/generate_audio.py`:
1. Synthesize each scene's `.mp3` via `edge-tts` (`en-US-AndrewMultilingualNeural` or `en-US-AvaMultilingualNeural`).
2. Measure exact audio length with `mutagen.mp3.MP3(path).info.length`.
3. Compute `voDurationFrames = ceil(dur * fps)` and enforce `duration >= voDurationFrames + 8`.
4. Distribute remaining budget proportionally by `pad_after_sec` and adjust the final scene so `sum(durations) === totalFrames` (e.g., `1800`).
5. Write `src/timing.json` so `MasterVideo.tsx` and `Root.tsx` read every `from` and `duration` directly—zero hardcoded magic frame numbers.

---

## 3. Procedural Ambient Soundtrack & Tactile SFX

When no external music stem is supplied, `generate_audio.py` synthesizes four zero-dependency WAV assets via `numpy`:
- **`bgm.wav`:** Warm 120 BPM electronic ambient progression (`Cmaj9 → Am9 → Fmaj9 → G6`), soft quarter-note sub pulse, gentle marimba-style arpeggio entering after the problem hook resolves, and a clean 2.5s outro fade.
- **`sfx-tap.wav`:** Crisp short pitch-drop sine transient (`80ms`) placed on exact `TouchPointer` tap frames.
- **`sfx-whoosh.wav`:** Band-limited noise swell (`350ms`) placed 3 frames before `whip-left` / `whip-right` / `push` cuts.
- **`sfx-chime.wav`:** Soft `C5-E5-G5` harmonic triad (`700ms`) for logo reveal, payment clearance, and finale lockup.

---

## 4. Mixing & Headroom Verification

- In `MasterVideo.tsx`, keep voiceover at `volume={0.98}`, `bgm.wav` ducked gently at `volume={0.32–0.36}`, and UI SFX subtle (`0.35–0.55`).
- After rendering the final MP4, run FFmpeg `volumedetect` via `scripts/qa_verify.py` and verify `max_volume` stays safely below `-1.0 dB` (ideal: `-3 dB` to `-6 dB`, `mean_volume` around `-22 dB` to `-26 dB`).
