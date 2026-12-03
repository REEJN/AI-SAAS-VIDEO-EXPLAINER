import asyncio
import json
import math
import os
import wave
import struct
import numpy as np
import edge_tts
from mutagen.mp3 import MP3

ROOT = r"C:\Users\Administrator\.gemini\antigravity\scratch\cdm-portal-explainer"
AUDIO_DIR = os.path.join(ROOT, "public", "audio")
os.makedirs(AUDIO_DIR, exist_ok=True)

VOICE = "en-US-AndrewMultilingualNeural"
RATE = "+14%"

SCENES = [
    {
        "id": "scene1",
        "name": "The Chaos",
        "text": "Six apps. Forty unread emails. And a missed room change—five minutes before class.",
        "pad_after_sec": 0.45,
    },
    {
        "id": "scene2",
        "name": "Meet CDM Portal",
        "text": "Your campus moves fast. Your school portal shouldn't hold you back. Meet CDM Portal.",
        "pad_after_sec": 0.55,
    },
    {
        "id": "scene3",
        "name": "Live Schedule",
        "text": "Everything starts in your pocket. Open CDM Portal for a live schedule—with instant room updates before you even leave.",
        "pad_after_sec": 0.45,
    },
    {
        "id": "scene4",
        "name": "Grades & Progress",
        "text": "Tap into real-time grades, attendance streaks, and upcoming deadlines—keeping students ahead and parents effortlessly informed.",
        "pad_after_sec": 0.45,
    },
    {
        "id": "scene5",
        "name": "One-Tap Pass & Tuition",
        "text": "Skip the registrar line. Digital campus ID, one-tap tuition clearance, and verified receipts—done in four seconds.",
        "pad_after_sec": 0.45,
    },
    {
        "id": "scene6",
        "name": "Campus Connect",
        "text": "Message faculty directly, RSVP to campus events, and get critical announcements the moment they happen.",
        "pad_after_sec": 0.45,
    },
    {
        "id": "scene7",
        "name": "Proven Impact",
        "text": "Trusted by forty-two campuses. Ninety-four percent faster clearance. Twelve hours saved per student every semester.",
        "pad_after_sec": 0.50,
    },
    {
        "id": "scene8",
        "name": "Finale CTA",
        "text": "Every class. Every grade. One pocket. CDM Portal. Download free today.",
        "pad_after_sec": 2.40,
    },
]

FPS = 30
TARGET_TOTAL_FRAMES = 1800  # 60.0s exact


async def gen_tts():
    results = []
    for s in SCENES:
        out_path = os.path.join(AUDIO_DIR, f"{s['id']}.mp3")
        comm = edge_tts.Communicate(s["text"], VOICE, rate=RATE)
        await comm.save(out_path)
        audio = MP3(out_path)
        dur = float(audio.info.length)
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


def generate_sfx_and_bgm(total_sec=60.5):
    sr = 44100
    # 1. Tactile UI Tap
    t_tap = np.linspace(0, 0.08, int(sr * 0.08), endpoint=False)
    tap = np.sin(2 * np.pi * (880 * np.exp(-t_tap * 45) + 220) * t_tap) * np.exp(-t_tap * 65) * 0.45
    write_wav(os.path.join(AUDIO_DIR, "sfx-tap.wav"), tap, sr)

    # 2. Airy Whip-Pan Whoosh
    t_w = np.linspace(0, 0.35, int(sr * 0.35), endpoint=False)
    rng = np.random.default_rng(42)
    noise = rng.normal(0, 1, len(t_w))
    # Simple moving average lowpass sweeps
    kernel = np.ones(24) / 24.0
    filtered = np.convolve(noise, kernel, mode="same")
    env_w = np.sin(np.pi * (t_w / 0.35)) ** 1.6
    whoosh = filtered * env_w * 0.32
    write_wav(os.path.join(AUDIO_DIR, "sfx-whoosh.wav"), whoosh, sr)

    # 3. Clean Apple-style Success Chime (C5 -> E5 -> G5 soft harmonic)
    t_c = np.linspace(0, 0.7, int(sr * 0.7), endpoint=False)
    chime = (
        np.sin(2 * np.pi * 523.25 * t_c) * np.exp(-t_c * 6.5) * 0.30
        + np.sin(2 * np.pi * 659.25 * np.maximum(0, t_c - 0.06)) * (t_c >= 0.06) * np.exp(-np.maximum(0, t_c - 0.06) * 6.0) * 0.28
        + np.sin(2 * np.pi * 783.99 * np.maximum(0, t_c - 0.12)) * (t_c >= 0.12) * np.exp(-np.maximum(0, t_c - 0.12) * 5.2) * 0.32
    )
    write_wav(os.path.join(AUDIO_DIR, "sfx-chime.wav"), chime, sr)

    # 4. Minimalist Uplifting Electronic Corporate Ambient Bed (120 BPM, 60.5s)
    n_samples = int(sr * total_sec)
    t = np.linspace(0, total_sec, n_samples, endpoint=False)
    bgm = np.zeros(n_samples, dtype=np.float64)

    # Chord progression: 4 chords x 2 seconds each = 8s loop (Cmaj9, Am9, Fmaj9, G6)
    chords = [
        [261.63, 329.63, 392.00, 493.88, 587.33],  # Cmaj9
        [220.00, 261.63, 329.63, 392.00, 493.88],  # Am9
        [174.61, 220.00, 261.63, 329.63, 392.00],  # Fmaj9
        [196.00, 246.94, 293.66, 329.63, 440.00],  # G6
    ]
    bass_notes = [130.81, 110.00, 87.31, 98.00]

    chord_len = 2.0
    for idx in range(int(math.ceil(total_sec / chord_len))):
        c_idx = idx % len(chords)
        t0 = idx * chord_len
        t1 = min(total_sec, (idx + 1) * chord_len)
        i0, i1 = int(t0 * sr), int(t1 * sr)
        if i1 <= i0:
            continue
        lt = t[i0:i1] - t0
        # Warm pad envelope
        pad_env = np.minimum(lt / 0.25, 1.0) * np.minimum((chord_len - lt) / 0.25, 1.0)
        pad_env = np.clip(pad_env, 0.0, 1.0)
        pad = np.zeros(i1 - i0)
        for f in chords[c_idx]:
            pad += 0.08 * np.sin(2 * np.pi * f * lt) + 0.025 * np.sin(2 * np.pi * (f * 0.5) * lt)
        # Warm sub bass pulse on quarter notes (0.5s)
        sub_beat = (lt % 0.5)
        sub_env = np.exp(-sub_beat * 4.5) * 0.16
        sub = np.sin(2 * np.pi * bass_notes[c_idx] * lt) * sub_env

        # Soft melodic marimba-like arpeggio pluck every 0.25s (starting after 6.5s when product reveals)
        arp = np.zeros(i1 - i0)
        if t0 >= 6.0:
            arp_notes = chords[c_idx]
            for step in range(8):
                st = step * 0.25
                if st >= (t1 - t0):
                    break
                si0 = int(st * sr)
                slt = lt[si0:] - st
                note_f = arp_notes[step % len(arp_notes)] * (2.0 if step % 4 == 3 else 1.0)
                pluck = (np.sin(2 * np.pi * note_f * slt) + 0.3 * np.sin(4 * np.pi * note_f * slt)) * np.exp(-slt * 9.0) * 0.075
                arp[si0:] += pluck

        bgm[i0:i1] += pad * pad_env + sub + arp

    # Gentle overall energy curve: quiet tension in first 6s, lift at 6.5s, fade out cleanly 58.0s->60.0s
    intro_scale = np.where(t < 6.5, 0.45 + 0.35 * (t / 6.5), 1.0)
    outro_fade = np.where(t > 57.5, np.maximum(0.0, 1.0 - (t - 57.5) / 2.5), 1.0)
    bgm = bgm * intro_scale * outro_fade * 0.55
    write_wav(os.path.join(AUDIO_DIR, "bgm.wav"), bgm, sr)
    print("Generated bgm.wav and SFX files!")


def build_timing(vo_results):
    raw_secs = [r["vo_duration"] + r["pad_after_sec"] for r in vo_results]
    total_raw = sum(raw_secs)
    print(f"Total raw VO + padding = {total_raw:.2f}s (target 60.00s)")
    # Scale padding slightly so total frames equals exact 1800 frames (60.0s)
    # Keep each scene >= ceil(vo_duration * 30) + 6 frames
    min_frames = [math.ceil(r["vo_duration"] * FPS) + 8 for r in vo_results]
    extra = TARGET_TOTAL_FRAMES - sum(min_frames)
    if extra < 0:
        # Evenly absorb if slightly over
        scale = TARGET_TOTAL_FRAMES / sum(min_frames)
        durations = [max(60, round(m * scale)) for m in min_frames]
    else:
        weights = [r["pad_after_sec"] for r in vo_results]
        wsum = sum(weights)
        durations = [m + round(extra * (w / wsum)) for m, w in zip(min_frames, weights)]
    # Fix rounding delta on final scene
    durations[-1] += TARGET_TOTAL_FRAMES - sum(durations)

    cursor = 0
    timeline = []
    for r, d in zip(vo_results, durations):
        timeline.append({
            "id": r["id"],
            "name": r["name"],
            "text": r["text"],
            "from": cursor,
            "duration": d,
            "voDurationFrames": math.ceil(r["vo_duration"] * FPS),
            "voDurationSec": round(r["vo_duration"], 3),
            "audioFile": f"audio/{r['id']}.mp3",
        })
        cursor += d

    manifest_path = os.path.join(ROOT, "src", "timing.json")
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump({"fps": FPS, "totalFrames": TARGET_TOTAL_FRAMES, "scenes": timeline}, f, indent=2)
    print(f"Wrote {manifest_path} with totalFrames={cursor}")


if __name__ == "__main__":
    vo = asyncio.run(gen_tts())
    generate_sfx_and_bgm(60.5)
    build_timing(vo)
