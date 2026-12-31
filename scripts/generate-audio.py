#!/usr/bin/env python3
"""
Generate local Mandarin MP3 audio files for built-in dictation prompts
using sherpa-onnx v2.0.4 C API + vits-melo-tts-zh_en (Apache 2.0 / MIT).

v2.1 audio quality improvements:
  - Slower, kid-friendly speech rate (speed=0.80 for phrase, 0.78 for target cue)
  - Two-part synthesis for '<phrase>的<char>' prompts with 0.32s clean pause between parts
  - Leading silence (0.08s) + trailing silence (0.38s) to prevent abrupt cut-offs
    (e.g., 孩子的孩, 白菜的白, 古今的今)
  - Consistent RMS loudness normalization (-16 dBFS) with soft peak cap (-2.0 dBFS),
    preventing both overly quiet clips and clipping
  - Compact 22050 Hz mono 24 kbps MP3 encoding to keep offline bundle well under 10 MB

Model weights are NOT committed to the repository.

Usage:
  python scripts/generate-audio.py --sdk-dir <sherpa-onnx-win-x64-dir> --model-dir <vits-melo-tts-zh_en>
"""
import argparse
import ctypes
import json
import math
import os
import pathlib
import subprocess
import sys
import tempfile
import time
import wave
import numpy as np


class VitsModelConfig(ctypes.Structure):
    _fields_ = [
        ("model", ctypes.c_char_p),
        ("lexicon", ctypes.c_char_p),
        ("tokens", ctypes.c_char_p),
        ("data_dir", ctypes.c_char_p),
        ("noise_scale", ctypes.c_float),
        ("noise_scale_w", ctypes.c_float),
        ("length_scale", ctypes.c_float),
        ("dict_dir", ctypes.c_char_p),
    ]


class MatchaModelConfig(ctypes.Structure):
    _fields_ = [
        ("acoustic_model", ctypes.c_char_p),
        ("vocoder", ctypes.c_char_p),
        ("lexicon", ctypes.c_char_p),
        ("tokens", ctypes.c_char_p),
        ("data_dir", ctypes.c_char_p),
        ("noise_scale", ctypes.c_float),
        ("length_scale", ctypes.c_float),
        ("dict_dir", ctypes.c_char_p),
    ]


class KokoroModelConfig(ctypes.Structure):
    _fields_ = [
        ("model", ctypes.c_char_p),
        ("voices", ctypes.c_char_p),
        ("tokens", ctypes.c_char_p),
        ("data_dir", ctypes.c_char_p),
        ("length_scale", ctypes.c_float),
        ("dict_dir", ctypes.c_char_p),
        ("lexicon", ctypes.c_char_p),
        ("lang", ctypes.c_char_p),
    ]


class KittenModelConfig(ctypes.Structure):
    _fields_ = [
        ("model", ctypes.c_char_p),
        ("voices", ctypes.c_char_p),
        ("tokens", ctypes.c_char_p),
        ("data_dir", ctypes.c_char_p),
        ("length_scale", ctypes.c_float),
        ("lexicon", ctypes.c_char_p),
    ]


class ZipvoiceModelConfig(ctypes.Structure):
    _fields_ = [
        ("tokens", ctypes.c_char_p),
        ("encoder", ctypes.c_char_p),
        ("decoder", ctypes.c_char_p),
        ("vocoder", ctypes.c_char_p),
        ("data_dir", ctypes.c_char_p),
        ("lexicon", ctypes.c_char_p),
        ("feat_scale", ctypes.c_float),
        ("t_shift", ctypes.c_float),
        ("target_rms", ctypes.c_float),
        ("guidance_scale", ctypes.c_float),
    ]


class PocketModelConfig(ctypes.Structure):
    _fields_ = [
        ("lm_flow", ctypes.c_char_p),
        ("lm_main", ctypes.c_char_p),
        ("encoder", ctypes.c_char_p),
        ("decoder", ctypes.c_char_p),
        ("text_conditioner", ctypes.c_char_p),
        ("vocab_json", ctypes.c_char_p),
        ("token_scores_json", ctypes.c_char_p),
        ("voice_embedding_cache_capacity", ctypes.c_int32),
    ]


class SupertonicModelConfig(ctypes.Structure):
    _fields_ = [
        ("duration_predictor", ctypes.c_char_p),
        ("text_encoder", ctypes.c_char_p),
        ("vector_estimator", ctypes.c_char_p),
        ("vocoder", ctypes.c_char_p),
        ("tts_json", ctypes.c_char_p),
        ("unicode_indexer", ctypes.c_char_p),
        ("voice_style", ctypes.c_char_p),
    ]


class OfflineTtsModelConfig(ctypes.Structure):
    _fields_ = [
        ("vits", VitsModelConfig),
        ("num_threads", ctypes.c_int32),
        ("debug", ctypes.c_int32),
        ("provider", ctypes.c_char_p),
        ("matcha", MatchaModelConfig),
        ("kokoro", KokoroModelConfig),
        ("kitten", KittenModelConfig),
        ("zipvoice", ZipvoiceModelConfig),
        ("pocket", PocketModelConfig),
        ("supertonic", SupertonicModelConfig),
    ]


class OfflineTtsConfig(ctypes.Structure):
    _fields_ = [
        ("model", OfflineTtsModelConfig),
        ("rule_fsts", ctypes.c_char_p),
        ("max_num_sentences", ctypes.c_int32),
        ("rule_fars", ctypes.c_char_p),
        ("silence_scale", ctypes.c_float),
    ]


class GeneratedAudio(ctypes.Structure):
    _fields_ = [
        ("samples", ctypes.POINTER(ctypes.c_float)),
        ("n", ctypes.c_int32),
        ("sample_rate", ctypes.c_int32),
    ]


def write_wav(samples_np, sr, wav_path):
    clipped = np.clip(samples_np, -1.0, 1.0)
    pcm = (clipped * 32767.0).astype(np.int16)
    with wave.open(str(wav_path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


def trim_silence(arr, thresh=0.004, pad_samples=800):
    if len(arr) == 0:
        return arr
    idx = np.where(np.abs(arr) > thresh)[0]
    if len(idx) == 0:
        return arr
    start = max(0, int(idx[0]) - pad_samples)
    end = min(len(arr), int(idx[-1]) + pad_samples)
    return arr[start:end]


def apply_fade(arr, sr, fade_ms=15):
    fade_n = min(int(sr * fade_ms / 1000), len(arr) // 4)
    if fade_n <= 1:
        return arr
    out = arr.copy()
    ramp = np.linspace(0.0, 1.0, fade_n, dtype=np.float32)
    out[:fade_n] *= ramp
    out[-fade_n:] *= ramp[::-1]
    return out


def normalize_audio(arr, target_rms_db=-16.0, max_peak_db=-2.0):
    if len(arr) == 0:
        return arr
    active = arr[np.abs(arr) > 0.004]
    if len(active) == 0:
        return arr
    rms = float(np.sqrt(np.mean(active.astype(np.float64) ** 2)))
    if rms < 1e-6:
        return arr
    target_rms = 10.0 ** (target_rms_db / 20.0)
    gain = target_rms / rms
    peak = float(np.max(np.abs(arr)))
    max_peak = 10.0 ** (max_peak_db / 20.0)
    if peak * gain > max_peak:
        gain = max_peak / peak
    return (arr * gain).astype(np.float32)


def split_prompt(entry):
    prompt = entry["prompt"].strip()
    char = entry["char"].strip()
    suffix = f"的{char}"
    if prompt.endswith(suffix) and len(prompt) > len(suffix):
        part1 = prompt[: -len(suffix)].rstrip("，,。、 ")
        return part1, f"的{char}。"
    if "，" in prompt:
        left, right = prompt.rsplit("，", 1)
        left = left.strip().rstrip("，,。、 ")
        right = right.strip().rstrip("，,。、 ")
        if left and right:
            return left, f"{right}。"
    return prompt, None


def synth_text(dll, tts, text, speed):
    ptr = dll.SherpaOnnxOfflineTtsGenerate(tts, text.encode("utf-8"), 0, float(speed))
    if not ptr or not ptr.contents.samples or ptr.contents.n <= 0:
        return np.zeros(0, dtype=np.float32), 22050
    try:
        n = ptr.contents.n
        sr = ptr.contents.sample_rate
        arr = np.ctypeslib.as_array(ptr.contents.samples, shape=(n,)).copy()
        return arr, sr
    finally:
        dll.SherpaOnnxDestroyOfflineTtsGeneratedAudio(ptr)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--sdk-dir", required=True)
    parser.add_argument("--model-dir", required=True)
    parser.add_argument("--limit", type=int, default=0)
    parser.add_argument("--slugs", default="", help="Comma-separated slugs to regenerate")
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--bitrate", default="24k")
    args = parser.parse_args()

    sdk_dir = pathlib.Path(args.sdk_dir).resolve()
    lib_dir = sdk_dir / "lib"
    os.add_dll_directory(str(lib_dir))
    dll = ctypes.CDLL(str(lib_dir / "sherpa-onnx-c-api.dll"))
    dll.SherpaOnnxCreateOfflineTts.argtypes = [ctypes.POINTER(OfflineTtsConfig)]
    dll.SherpaOnnxCreateOfflineTts.restype = ctypes.c_void_p
    dll.SherpaOnnxDestroyOfflineTts.argtypes = [ctypes.c_void_p]
    dll.SherpaOnnxOfflineTtsGenerate.argtypes = [ctypes.c_void_p, ctypes.c_char_p, ctypes.c_int32, ctypes.c_float]
    dll.SherpaOnnxOfflineTtsGenerate.restype = ctypes.POINTER(GeneratedAudio)
    dll.SherpaOnnxDestroyOfflineTtsGeneratedAudio.argtypes = [ctypes.POINTER(GeneratedAudio)]

    model_dir = pathlib.Path(args.model_dir).resolve()
    cfg = OfflineTtsConfig()
    cfg.model.vits.model = str(model_dir / "model.onnx").encode("utf-8")
    cfg.model.vits.lexicon = str(model_dir / "lexicon.txt").encode("utf-8")
    cfg.model.vits.tokens = str(model_dir / "tokens.txt").encode("utf-8")
    cfg.model.vits.dict_dir = str(model_dir / "dict").encode("utf-8")
    cfg.model.vits.noise_scale = 0.667
    cfg.model.vits.noise_scale_w = 0.8
    cfg.model.vits.length_scale = 1.18
    cfg.model.num_threads = 4
    cfg.model.debug = 0
    cfg.model.provider = b"cpu"
    cfg.max_num_sentences = 1
    cfg.silence_scale = 0.25

    t0 = time.time()
    tts = dll.SherpaOnnxCreateOfflineTts(ctypes.byref(cfg))
    if not tts:
        sys.exit("SherpaOnnxCreateOfflineTts returned NULL")
    print(f"Loaded vits-melo-tts-zh_en in {time.time() - t0:.2f}s", flush=True)

    repo = pathlib.Path(__file__).resolve().parent.parent
    entries = json.loads((repo / "assets" / "audio" / "manifest.json").read_text(encoding="utf-8"))
    if args.slugs:
        wanted = {s.strip() for s in args.slugs.split(",") if s.strip()}
        entries = [e for e in entries if e["slug"] in wanted]
    elif args.limit > 0:
        entries = entries[: args.limit]

    out_dir = repo / "assets" / "audio"
    out_dir.mkdir(parents=True, exist_ok=True)

    done = 0
    skipped = 0
    failed = []
    t_gen = time.time()

    try:
        with tempfile.TemporaryDirectory() as td:
            wav_path = pathlib.Path(td) / "tmp.wav"
            for i, entry in enumerate(entries, 1):
                mp3_path = repo / entry["file"]
                if not args.force and not args.slugs and mp3_path.exists() and mp3_path.stat().st_size > 500:
                    skipped += 1
                    continue

                p1_text, p2_text = split_prompt(entry)
                a1, sr = synth_text(dll, tts, f"{p1_text}。", 0.80)
                a1 = apply_fade(trim_silence(a1), sr)

                if p2_text:
                    a2, _ = synth_text(dll, tts, p2_text, 0.78)
                    a2 = apply_fade(trim_silence(a2), sr)
                    if len(a2) < int(sr * 0.20) or (len(a2) > 0 and float(np.max(np.abs(a2))) < 0.01):
                        # Fallback to full-prompt synthesis if short cue dropped
                        full_a, _ = synth_text(dll, tts, f"{entry['prompt']}。", 0.78)
                        combined = apply_fade(trim_silence(full_a), sr)
                    else:
                        gap = np.zeros(int(sr * 0.34), dtype=np.float32)
                        combined = np.concatenate([a1, gap, a2])
                else:
                    combined = a1

                # Guard against rare empty single-part synthesis
                if len(combined) < int(sr * 0.35) or float(np.max(np.abs(combined))) < 0.01:
                    alt_a, _ = synth_text(dll, tts, f"{entry['char']}，{entry['prompt']}。", 0.78)
                    combined = apply_fade(trim_silence(alt_a), sr)

                if len(combined) < int(sr * 0.25) or float(np.max(np.abs(combined))) < 0.008:
                    failed.append((entry["slug"], entry["prompt"], f"short/silent len={len(combined)/sr:.2f}s"))
                    continue

                lead = np.zeros(int(sr * 0.08), dtype=np.float32)
                trail = np.zeros(int(sr * 0.40), dtype=np.float32)
                final_arr = normalize_audio(np.concatenate([lead, combined, trail]), target_rms_db=-16.0, max_peak_db=-2.0)

                write_wav(final_arr, sr, wav_path)
                ff = subprocess.run(
                    [
                        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                        "-i", str(wav_path), "-ar", "22050", "-ac", "1", "-b:a", args.bitrate,
                        str(mp3_path),
                    ],
                    stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True,
                )
                if ff.returncode != 0 or not mp3_path.exists() or mp3_path.stat().st_size < 500:
                    failed.append((entry["slug"], entry["prompt"], ff.stderr[-200:]))
                    continue

                done += 1
                peak_db = 20.0 * math.log10(max(float(np.max(np.abs(final_arr))), 1e-6))
                if args.slugs or done % 50 == 0 or i == len(entries):
                    elapsed = time.time() - t_gen
                    rate = done / elapsed if elapsed > 0 else 0
                    print(
                        f"[{i}/{len(entries)}] gen={done} fail={len(failed)} rate={rate:.2f}/s "
                        f"dur={len(final_arr)/sr:.2f}s peak={peak_db:.1f}dBFS {entry['slug']} ({entry['prompt']})",
                        flush=True,
                    )
    finally:
        dll.SherpaOnnxDestroyOfflineTts(tts)

    print(f"DONE: total={len(entries)} generated={done} skipped={skipped} failed={len(failed)} in {time.time() - t_gen:.1f}s")
    if failed:
        print("FAILED SAMPLES:", failed[:15])
        sys.exit(1)


if __name__ == "__main__":
    main()
