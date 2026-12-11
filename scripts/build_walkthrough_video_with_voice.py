#!/usr/bin/env python3
"""
AcreFlow AI - High Definition App Walkthrough Video Generator with Real Voice Narration
Produces a 1080p MP4 featuring actual AcreFlow UI app screens, spoken voice explanations,
onscreen subtitles, and a gentle ambient soundtrack.
"""

import os
import sys
import math
import struct
import wave
import subprocess
import urllib.request
import urllib.parse

ROOT_DIR = "/app/applet"
TEMP_DIR = "/tmp/acreflow_walkthrough_build"
OUTPUT_FILE = os.path.join(ROOT_DIR, "public", "acreflow_demo_video.mp4")
DIST_FILE = os.path.join(ROOT_DIR, "dist", "acreflow_demo_video.mp4")

FONT_BOLD = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
FONT_REGULAR = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"

os.makedirs(TEMP_DIR, exist_ok=True)
os.makedirs(os.path.join(ROOT_DIR, "public"), exist_ok=True)

CHAPTERS = [
    {
        "id": "chap_01",
        "num": "01",
        "title": "AcreFlow AI Overview & Autonomous Mission",
        "badge": "CHAPTER 01 · EXECUTIVE WORKSPACE",
        "image": os.path.join(ROOT_DIR, "src/assets/images/acreflow_app_dashboard_1793470590733.jpg"),
        "accent": "#10b981",
        "sentences": [
            "AcreFlow AI is an autonomous sustainability and procurement officer for enterprise agriculture.",
            "Here on the executive workspace, it tracks forty-three hundred dollars in cycle savings,",
            "seventy-six thousand cubic meters of water conserved, and thirty-two tons of verified carbon offsets."
        ],
        "subtitle": "AcreFlow AI: Autonomous sustainability & procurement agent tracking $4,315 savings, 76,000 m3 water & 32.2 tCO2e offsets."
    },
    {
        "id": "chap_02",
        "num": "02",
        "title": "Copernicus Sentinel-2 Satellite & Weather Telemetry",
        "badge": "CHAPTER 02 · SATELLITE REMOTE SENSING",
        "image": os.path.join(ROOT_DIR, "src/assets/images/acreflow_satellite_telemetry_1793470605829.jpg"),
        "accent": "#0ea5e9",
        "sentences": [
            "In Farm Telemetry, AcreFlow connects directly to Copernicus Sentinel-2 satellites and Open-Meteo weather feeds.",
            "Across Imperial Valley, it catches a severe heatwave and eighteen point two percent soil moisture deficit in real time."
        ],
        "subtitle": "Farm Telemetry: Copernicus Sentinel-2 STAC & Open-Meteo detect heat stress and 18.2% soil moisture drought deficit."
    },
    {
        "id": "chap_03",
        "num": "03",
        "title": "Autonomous ReAct Multi-Agent Reasoning Loop",
        "badge": "CHAPTER 03 · REACT REASONING ENGINE",
        "image": os.path.join(ROOT_DIR, "src/assets/images/acreflow_react_reasoning_1793470619401.jpg"),
        "accent": "#14b8a6",
        "sentences": [
            "Instead of waiting for spreadsheets, AcreFlow's ReAct engine runs an autonomous reasoning loop in sixty seconds.",
            "It audits regional certified suppliers and rejects a fifteen percent scarcity surcharge from incumbent vendors."
        ],
        "subtitle": "ReAct Reasoning Engine: Observation -> Thought -> Action loop evaluates vendors & rejects +15% scarcity surcharges."
    },
    {
        "id": "chap_04",
        "num": "04",
        "title": "Purchase Order PO-2027-8891 & Procurement Optimization",
        "badge": "CHAPTER 04 · AUTONOMOUS PROCUREMENT",
        "image": os.path.join(ROOT_DIR, "src/assets/images/acreflow_procurement_po_1793470632878.jpg"),
        "accent": "#f59e0b",
        "sentences": [
            "Next, the agent auto-generates Purchase Order twenty twenty-seven, eighty-eight ninety-one.",
            "It routes one hundred fifty metric tons to Solar PV Supplier B, locking in forty-three hundred fifteen dollars in verified savings."
        ],
        "subtitle": "Procurement Manager: Purchase Order PO-2027-8891 auto-signed with Solar PV Supplier B, locking in $4,315 net savings."
    },
    {
        "id": "chap_05",
        "num": "05",
        "title": "Verra VCS VM0042 Carbon Credit Orchestration",
        "badge": "CHAPTER 05 · CARBON MONETISATION",
        "image": os.path.join(ROOT_DIR, "src/assets/images/acreflow_carbon_orchestrator_1793470646962.jpg"),
        "accent": "#8b5cf6",
        "sentences": [
            "Every drop of water saved is verified under Verra VCS Methodology VM0042.",
            "AcreFlow mints thirty-two point two tons of avoided emissions on-chain, unlocking four thousand sixty-one dollars in carbon revenue."
        ],
        "subtitle": "Carbon Orchestrator: Verra VCS VM0042 mints 32.2 tCO2e avoided, generating $4,061.25 in tradeable credit revenue."
    },
    {
        "id": "chap_06",
        "num": "06",
        "title": "Executive ROI, Payback Horizon & Global Impact",
        "badge": "CHAPTER 06 · ENTERPRISE IMPACT & ROI",
        "image": os.path.join(ROOT_DIR, "src/assets/images/acreflow_enterprise_roi_1793470660060.jpg"),
        "accent": "#10b981",
        "sentences": [
            "From one climate event, AcreFlow delivers eight thousand three hundred seventy-six dollars in combined net advantage.",
            "That achieves an eighteen percent cost reduction and a two point four month enterprise payback."
        ],
        "subtitle": "Enterprise ROI: $8,376.25 combined advantage from one climate event, 18.5% cost cut & 2.4-month payback."
    }
]

def synthesize_chapter_speech(chap, index):
    """Synthesizes high-quality spoken audio for the chapter using Google TTS."""
    print(f"[{index+1}/6] Synthesizing voice for: {chap['title']}")
    part_files = []
    
    for s_idx, sentence in enumerate(chap["sentences"]):
        url = "https://translate.google.com/translate_tts?ie=UTF-8&tl=en-US&client=tw-ob&q=" + urllib.parse.quote(sentence)
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        part_path = os.path.join(TEMP_DIR, f"{chap['id']}_part_{s_idx}.mp3")
        with urllib.request.urlopen(req) as resp, open(part_path, "wb") as f:
            f.write(resp.read())
        part_files.append(part_path)

    combined_mp3 = os.path.join(TEMP_DIR, f"{chap['id']}_voice_raw.mp3")
    concat_input = "concat:" + "|".join(part_files)
    subprocess.run(
        ["ffmpeg", "-y", "-i", concat_input, "-acodec", "copy", combined_mp3],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
    )

    # Pad 0.5s silence at the end and gently pace at 1.06x to stay strictly under 2m 00s
    padded_mp3 = os.path.join(TEMP_DIR, f"{chap['id']}_voice.mp3")
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", combined_mp3,
            "-af", "atempo=1.06,apad=pad_dur=0.5",
            "-acodec", "libmp3lame", "-b:a", "128k",
            padded_mp3
        ],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
    )

    # Probe duration
    res = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", padded_mp3],
        capture_output=True, text=True, check=True
    )
    duration = float(res.stdout.strip())
    print(f"  -> Voice duration: {duration:.2f} seconds")
    return padded_mp3, duration

def generate_scene_frame(chap, index, total_scenes):
    """Overlays professional presentation HUD and subtitles onto the actual app screenshot."""
    out_img = os.path.join(TEMP_DIR, f"{chap['id']}_frame.png")
    
    # Clean text strings for ImageMagick draw
    clean_title = chap["title"].replace("'", "")
    clean_badge = chap["badge"].replace("'", "")
    clean_subtitle = chap["subtitle"].replace("'", "")

    cmd = [
        "convert",
        chap["image"],
        "-resize", "1920x1080!",
        
        # Subtle vignette / contrast adjustment for maximum legibility
        "-fill", "rgba(0,0,0,0.15)",
        "-draw", "rectangle 0,0 1920,1080",

        # Top Header Overlay Bar (AcreFlow Live Walkthrough HUD)
        "-fill", "rgba(5,10,20,0.92)",
        "-draw", "rectangle 0,0 1920,95",
        
        # Top Logo Brand
        "-font", FONT_BOLD,
        "-pointsize", "30",
        "-fill", "#10b981",
        "-draw", "text 50,60 'AcreFlow AI'",

        "-font", FONT_REGULAR,
        "-pointsize", "19",
        "-fill", "#94a3b8",
        "-draw", "text 235,58 '| Official Walkthrough with Voice Explanation'",

        # Top Center Chapter Badge Pill
        "-fill", "rgba(16,185,129,0.15)",
        "-stroke", chap["accent"],
        "-strokewidth", "2",
        "-draw", "roundrectangle 1360,22 1870,72 8,8",
        "-stroke", "none",
        "-font", FONT_BOLD,
        "-pointsize", "17",
        "-fill", chap["accent"],
        "-draw", f"text 1385,54 '{clean_badge}'",

        # Bottom Subtitle & Voice Explanation Caption Bar
        "-fill", "rgba(3,7,18,0.94)",
        "-draw", "rectangle 0,940 1920,1080",
        
        # Subtitle Status Tag
        "-fill", chap["accent"],
        "-font", FONT_BOLD,
        "-pointsize", "14",
        "-draw", "text 50,975 'VOICE NARRATION & LIVE WALKTHROUGH CAPTION:'",

        # Subtitle Text
        "-fill", "#f8fafc",
        "-font", FONT_BOLD,
        "-pointsize", "22",
        "-draw", f"text 50,1020 '{clean_subtitle}'",

        # Progress bar at very bottom
        "-fill", "#1e293b",
        "-draw", "rectangle 0,1072 1920,1080",
    ]

    # Fill chapter progress segments
    bar_width = 1920 / total_scenes
    for i in range(total_scenes):
        x1 = int(i * bar_width)
        x2 = int((i + 1) * bar_width - 4)
        col = chap["accent"] if i == index else ("#047857" if i < index else "#1e293b")
        cmd.extend([
            "-fill", col,
            "-draw", f"rectangle {x1},1072 {x2},1080"
        ])

    cmd.append(out_img)
    subprocess.run(cmd, check=True)
    return out_img

def build_scene_video(chap_id, frame_img, voice_audio, duration):
    """Renders a 1080p video segment syncing the actual app UI image with spoken voice."""
    scene_mp4 = os.path.join(TEMP_DIR, f"{chap_id}.mp4")
    
    # 25 fps H.264 video with AAC audio
    cmd = [
        "ffmpeg", "-y",
        "-loop", "1", "-framerate", "15", "-i", frame_img,
        "-i", voice_audio,
        "-c:v", "libx264",
        "-preset", "veryfast",
        "-tune", "stillimage",
        "-r", "15",
        "-c:a", "aac",
        "-b:a", "192k",
        "-pix_fmt", "yuv420p",
        "-t", str(duration),
        "-shortest",
        scene_mp4
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return scene_mp4

def generate_ambient_music(total_seconds, output_wav):
    """Generates an elegant, warm ambient chord soundtrack (44.1kHz stereo WAV)."""
    sample_rate = 44100
    total_samples = int(sample_rate * total_seconds)
    chord_progression = [
        [174.61, 220.00, 261.63, 329.63], # Fmaj7
        [164.81, 196.00, 246.94, 293.66], # Em7
        [146.83, 174.61, 220.00, 261.63], # Dm7
        [130.81, 164.81, 196.00, 246.94], # Cmaj7
    ]
    chord_len = 5.0 # change every 5 seconds

    with wave.open(output_wav, "w") as wav_file:
        wav_file.setnchannels(2)
        wav_file.setsampwidth(2)
        wav_file.setframerate(sample_rate)

        buf = bytearray()
        for i in range(total_samples):
            t = i / sample_rate
            chord_idx = int((t / chord_len) % len(chord_progression))
            chord = chord_progression[chord_idx]

            sample = 0.0
            for note in chord:
                sample += math.sin(2.0 * math.pi * note * t) * 0.25
                sample += math.sin(2.0 * math.pi * (note * 2.0) * t) * 0.08

            # Soft breathing envelope
            mod = 0.7 + 0.3 * math.sin(2.0 * math.pi * 0.15 * t)
            sample *= mod

            # Master volume
            sample = max(-0.95, min(0.95, sample * 0.22))
            int_val = int(sample * 32767.0)

            # Stereo channels
            buf.extend(struct.pack("<hh", int_val, int_val))

            if len(buf) > 32768:
                wav_file.writeframes(buf)
                buf = bytearray()

        if buf:
            wav_file.writeframes(buf)

def main():
    print("=" * 65)
    print(" AcreFlow AI - Building Master App Walkthrough Video with Real Voice")
    print("=" * 65)

    scene_clips = []
    total_duration = 0.0

    # 1. Process each chapter: Synthesize voice + render composite UI frame
    for idx, chap in enumerate(CHAPTERS):
        voice_mp3, duration = synthesize_chapter_speech(chap, idx)
        frame_png = generate_scene_frame(chap, idx, len(CHAPTERS))
        clip_mp4 = build_scene_video(chap["id"], frame_png, voice_mp3, duration)
        scene_clips.append(clip_mp4)
        total_duration += duration
        print(f"  -> Rendered clip {clip_mp4} ({duration:.1f}s)")

    print(f"\nTotal Walkthrough Video Duration: {total_duration:.1f} seconds (~{total_duration/60:.1f} min)")

    # 2. Concat all scene clips
    concat_list_file = os.path.join(TEMP_DIR, "scenes_concat.txt")
    with open(concat_list_file, "w") as f:
        for clip in scene_clips:
            f.write(f"file '{clip}'\n")

    combined_video = os.path.join(TEMP_DIR, "raw_concatenated_walkthrough.mp4")
    subprocess.run(
        ["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", concat_list_file, "-c", "copy", combined_video],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
    )

    # 3. Generate background ambient music and mix with voice
    ambient_wav = os.path.join(TEMP_DIR, "ambient_bg.wav")
    print("Synthesizing ambient background music track...")
    generate_ambient_music(total_duration + 2.0, ambient_wav)

    print("Muxing final video with voice (1.0x) and soft background music (0.12x)...")
    subprocess.run(
        [
            "ffmpeg", "-y",
            "-i", combined_video,
            "-i", ambient_wav,
            "-filter_complex",
            "[0:a]volume=1.0[voice];[1:a]volume=0.12[bg];[voice][bg]amix=inputs=2:duration=first:dropout_transition=2[aout]",
            "-map", "0:v",
            "-map", "[aout]",
            "-c:v", "copy",
            "-c:a", "aac",
            "-b:a", "192k",
            "-movflags", "+faststart",
            OUTPUT_FILE
        ],
        check=True
    )

    # Copy to dist if dist exists
    if os.path.isdir(os.path.join(ROOT_DIR, "dist")):
        subprocess.run(["cp", "-f", OUTPUT_FILE, DIST_FILE], check=True)

    # Inspect final file
    res = subprocess.run(["ls", "-lh", OUTPUT_FILE], capture_output=True, text=True)
    print("\nSUCCESS! Master Walkthrough MP4 Generated:")
    print(res.stdout)

if __name__ == "__main__":
    main()
