"""
Voice-locked TTS narration, procedural ambient electronic BGM, UI SFX,
and frame-accurate timing.json generator for Remotion SaaS explainer videos.

Usage:
  python generate_audio.py --project-dir . --script script.json --duration 60 --fps 30
"""
import argparse
import asyncio
import json
import math
import os
import wave
import edge_tts
import numpy as np
from mutagen.mp3 import MP3

DEFAULT_SCENES = [
    {"id": "scene1", "name": "The Hook", "text": "Too many tools. Zero clarity. Here is a better way.", "pad_after_sec": 0.45},
    {"id": "scene2", "name": "Product Reveal", "text": "Meet your new workspace—built for speed.", "pad_after_sec": 0.50},
    {"id": "scene3", "name": "Core Workflow", "text": "Everything updates in real time, right from your pocket.", "pad_after_sec": 0.50},
    {"id": "scene4", "name": "Finale CTA", "text": "Work effortlessly connected. Try it free today.", "pad_after_sec": 2.20},
]


async def gen_tts(scenes, audio_dir, voice, rate):
    results = []
    for s in scenes:
        out_path = os.path.join(audio_dir, f"{s['id']}.mp3")
        comm = edge_tts.Communicate(s["text"], voice, rate=rate)
        await comm.save(out_path)
        dur = float(MP3(out_path).info.length)
        results.append({**s, "vo_duration": dur})
        print(f"{s['id']}: {dur:.2f}s -> {s['text']}")
    return results


def write_wav(path, samples, sr=44100):
    samples = np.clip(samples, -0.98, 0.98)
    pcm = (samples * 32767.0).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


def generate_sfx_and_bgm(audio_dir, total_sec=60.5, intro_lift_sec=6.0):
    sr = 44100

    # Tactile UI Tap
    t_tap = np.linspace(0, 0.08, int(sr * 0.08), endpoint=False)
    tap = np.sin(2 * np.pi * (880 * np.exp(-t_tap * 45) + 220) * t_tap) * np.exp(-t_tap * 65) * 0.45
    write_wav(os.path.join(audio_dir, "sfx-tap.wav"), tap, sr)

    # Airy Whip-Pan Whoosh
    t_w = np.linspace(0, 0.35, int(sr * 0.35), endpoint=False)
    rng = np.random.default_rng(42)
    filtered = np.convolve(rng.normal(0, 1, len(t_w)), np.ones(24) / 24.0, mode="same")
    whoosh = filtered * (np.sin(np.pi * (t_w / 0.35)) ** 1.6) * 0.32
    write_wav(os.path.join(audio_dir, "sfx-whoosh.wav"), whoosh, sr)

    # Clean Success Harmonic Chime (C5 -> E5 -> G5)
    t_c = np.linspace(0, 0.7, int(sr * 0.7), endpoint=False)
    chime = (
        np.sin(2 * np.pi * 523.25 * t_c) * np.exp(-t_c * 6.5) * 0.30
        + np.sin(2 * np.pi * 659.25 * np.maximum(0, t_c - 0.06)) * (t_c >= 0.06) * np.exp(-np.maximum(0, t_c - 0.06) * 6.0) * 0.28
        + np.sin(2 * np.pi * 783.99 * np.maximum(0, t_c - 0.12)) * (t_c >= 0.12) * np.exp(-np.maximum(0, t_c - 0.12) * 5.2) * 0.32
    )
    write_wav(os.path.join(audio_dir, "sfx-chime.wav"), chime, sr)

    # Minimalist Electronic Ambient Bed (120 BPM)
    n_samples = int(sr * total_sec)
    t = np.linspace(0, total_sec, n_samples, endpoint=False)
    bgm = np.zeros(n_samples, dtype=np.float64)

    chords = [
        [261.63, 329.63, 392.00, 493.88, 587.33],
        [220.00, 261.63, 329.63, 392.00, 493.88],
        [174.61, 220.00, 261.63, 329.63, 392.00],
        [196.00, 246.94, 293.66, 329.63, 440.00],
    ]
    bass_notes = [130.81, 110.00, 87.31, 98.00]
    chord_len = 2.0

    for idx in range(int(math.ceil(total_sec / chord_len))):
        c_idx = idx % len(chords)
        t0, t1 = idx * chord_len, min(total_sec, (idx + 1) * chord_len)
        i0, i1 = int(t0 * sr), int(t1 * sr)
        if i1 <= i0:
            continue
        lt = t[i0:i1] - t0
        pad_env = np.clip(np.minimum(lt / 0.25, 1.0) * np.minimum((chord_len - lt) / 0.25, 1.0), 0.0, 1.0)
        pad = sum(0.08 * np.sin(2 * np.pi * f * lt) + 0.025 * np.sin(np.pi * f * lt) for f in chords[c_idx])
        sub = np.sin(2 * np.pi * bass_notes[c_idx] * lt) * np.exp(-(lt % 0.5) * 4.5) * 0.16

        arp = np.zeros(i1 - i0)
        if t0 >= intro_lift_sec:
            for step in range(8):
                st = step * 0.25
                if st >= (t1 - t0):
                    break
                si0 = int(st * sr)
                slt = lt[si0:] - st
                nf = chords[c_idx][step % len(chords[c_idx])] * (2.0 if step % 4 == 3 else 1.0)
                arp[si0:] += (np.sin(2 * np.pi * nf * slt) + 0.3 * np.sin(4 * np.pi * nf * slt)) * np.exp(-slt * 9.0) * 0.075

        bgm[i0:i1] += pad * pad_env + sub + arp

    intro_scale = np.where(t < intro_lift_sec + 0.5, 0.45 + 0.35 * (t / max(0.1, intro_lift_sec + 0.5)), 1.0)
    fade_start = max(1.0, total_sec - 3.0)
    outro_fade = np.where(t > fade_start, np.maximum(0.0, 1.0 - (t - fade_start) / 2.5), 1.0)
    write_wav(os.path.join(audio_dir, "bgm.wav"), bgm * intro_scale * outro_fade * 0.55, sr)


def build_timing(vo_results, project_dir, fps, target_total_frames):
    min_frames = [math.ceil(r["vo_duration"] * fps) + 8 for r in vo_results]
    extra = target_total_frames - sum(min_frames)
    if extra < 0:
        scale = target_total_frames / sum(min_frames)
        durations = [max(45, round(m * scale)) for m in min_frames]
    else:
        weights = [max(0.1, r.get("pad_after_sec", 0.45)) for r in vo_results]
        wsum = sum(weights)
        durations = [m + round(extra * (w / wsum)) for m, w in zip(min_frames, weights)]
    durations[-1] += target_total_frames - sum(durations)

    cursor = 0
    timeline = []
    for r, d in zip(vo_results, durations):
        timeline.append({
            "id": r["id"],
            "name": r["name"],
            "text": r["text"],
            "from": cursor,
            "duration": d,
            "voDurationFrames": math.ceil(r["vo_duration"] * fps),
            "voDurationSec": round(r["vo_duration"], 3),
            "audioFile": f"audio/{r['id']}.mp3",
        })
        cursor += d

    out_json = os.path.join(project_dir, "src", "timing.json")
    os.makedirs(os.path.dirname(out_json), exist_ok=True)
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump({"fps": fps, "totalFrames": target_total_frames, "scenes": timeline}, f, indent=2)
    print(f"Wrote {out_json} (totalFrames={cursor})")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--project-dir", default=".")
    ap.add_argument("--script", default=None, help="Path to JSON array of scene objects")
    ap.add_argument("--voice", default="en-US-AndrewMultilingualNeural")
    ap.add_argument("--rate", default="+14%")
    ap.add_argument("--duration", type=float, default=60.0)
    ap.add_argument("--fps", type=int, default=30)
    args = ap.parse_args()

    scenes = DEFAULT_SCENES
    if args.script:
        with open(args.script, "r", encoding="utf-8") as f:
            scenes = json.load(f)

    audio_dir = os.path.join(args.project_dir, "public", "audio")
    os.makedirs(audio_dir, exist_ok=True)
    vo = asyncio.run(gen_tts(scenes, audio_dir, args.voice, args.rate))
    generate_sfx_and_bgm(audio_dir, total_sec=args.duration + 0.5)
    build_timing(vo, args.project_dir, args.fps, round(args.duration * args.fps))


if __name__ == "__main__":
    main()
