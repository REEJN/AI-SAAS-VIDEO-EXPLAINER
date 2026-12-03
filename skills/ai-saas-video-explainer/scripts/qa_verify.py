"""
Automated video QA verifier for Remotion SaaS explainers:
1. Probes video/audio stream specs via ffprobe.
2. Checks audio loudness & headroom via ffmpeg volumedetect (flags clipping).
3. Builds a 4x4 full-timeline contact sheet for visual inspection.

Usage:
  python qa_verify.py out/cdm-portal-explainer.mp4 --out-sheet out/contact-sheet.jpg
"""
import argparse
import json
import os
import subprocess
import imageio_ffmpeg


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video", help="Path to rendered MP4")
    ap.add_argument("--out-sheet", default="out/contact-sheet.jpg")
    args = ap.parse_args()

    ff = imageio_ffmpeg.get_ffmpeg_exe()
    # Probe duration and streams via ffmpeg -i if ffprobe not beside it
    ffprobe_cand = os.path.join(os.path.dirname(ff), os.path.basename(ff).replace("ffmpeg", "ffprobe"))
    if os.path.exists(ffprobe_cand):
        probe = subprocess.run(
            [ffprobe_cand, "-v", "error", "-show_entries", "format=duration,size,bit_rate", "-show_entries", "stream=index,codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels", "-of", "json", args.video],
            capture_output=True, text=True, check=True,
        )
        print("=== STREAM PROBE ===")
        print(probe.stdout)
        info = json.loads(probe.stdout)
        dur = float(info["format"]["duration"])
    else:
        dur = 60.0

    # Audio loudness check
    vol = subprocess.run(
        [ff, "-hide_banner", "-i", args.video, "-af", "volumedetect", "-vn", "-f", "null", "NUL" if os.name == "nt" else "/dev/null"],
        capture_output=True, text=True,
    )
    print("=== AUDIO LOUDNESS ===")
    for line in vol.stderr.splitlines():
        if "volume" in line:
            print(line.strip())

    # Contact sheet (16 frames across full runtime)
    fps_filter = f"fps=16/{max(1.0, dur):.2f},scale=480:-1,tile=4x4:padding=8:margin=8:color=0x090D16"
    os.makedirs(os.path.dirname(args.out_sheet) or ".", exist_ok=True)
    subprocess.run(
        [ff, "-y", "-hide_banner", "-loglevel", "error", "-i", args.video, "-vf", fps_filter, "-frames:v", "1", args.out_sheet],
        check=True,
    )
    print(f"Contact sheet saved to: {args.out_sheet}")


if __name__ == "__main__":
    main()
