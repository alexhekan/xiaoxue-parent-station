#!/usr/bin/env python3
"""
Generate local Mandarin MP3 audio files for built-in dictation prompts
using sherpa-onnx v2.0.4 C API + vits-melo-tts-zh_en (Apache 2.0 / MIT).

Loads the ONNX model ONCE in-process for fast batch synthesis.
Model weights are NOT committed to the repository.

Usage:
  python scripts/generate-audio.py --sdk-dir <sherpa-onnx-win-x64-dir> --model-dir <vits-melo-tts-zh_en>
"""
import argparse
import ctypes
import json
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


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--sdk-dir", required=True, help="Root of sherpa-onnx-v2.0.4-win-x64-shared-MT-Release")
    parser.add_argument("--model-dir", required=True, help="Directory containing vits-melo-tts-zh_en model files")
    parser.add_argument("--limit", type=int, default=0, help="Optional limit for testing")
    parser.add_argument("--force", action="store_true", help="Regenerate existing MP3s")
    args = parser.parse_args()

    sdk_dir = pathlib.Path(args.sdk_dir).resolve()
    lib_dir = sdk_dir / "lib"
    if not (lib_dir / "sherpa-onnx-c-api.dll").exists():
        sys.exit(f"Missing DLL: {lib_dir / 'sherpa-onnx-c-api.dll'}")

    os.add_dll_directory(str(lib_dir))
    dll = ctypes.CDLL(str(lib_dir / "sherpa-onnx-c-api.dll"))
    dll.SherpaOnnxCreateOfflineTts.argtypes = [ctypes.POINTER(OfflineTtsConfig)]
    dll.SherpaOnnxCreateOfflineTts.restype = ctypes.c_void_p
    dll.SherpaOnnxDestroyOfflineTts.argtypes = [ctypes.c_void_p]
    dll.SherpaOnnxDestroyOfflineTts.restype = None
    dll.SherpaOnnxOfflineTtsGenerate.argtypes = [
        ctypes.c_void_p,
        ctypes.c_char_p,
        ctypes.c_int32,
        ctypes.c_float,
    ]
    dll.SherpaOnnxOfflineTtsGenerate.restype = ctypes.POINTER(GeneratedAudio)
    dll.SherpaOnnxDestroyOfflineTtsGeneratedAudio.argtypes = [ctypes.POINTER(GeneratedAudio)]
    dll.SherpaOnnxDestroyOfflineTtsGeneratedAudio.restype = None

    model_dir = pathlib.Path(args.model_dir).resolve()
    cfg = OfflineTtsConfig()
    cfg.model.vits.model = str(model_dir / "model.onnx").encode("utf-8")
    cfg.model.vits.lexicon = str(model_dir / "lexicon.txt").encode("utf-8")
    cfg.model.vits.tokens = str(model_dir / "tokens.txt").encode("utf-8")
    cfg.model.vits.dict_dir = str(model_dir / "dict").encode("utf-8")
    cfg.model.vits.noise_scale = 0.667
    cfg.model.vits.noise_scale_w = 0.8
    cfg.model.vits.length_scale = 1.08
    cfg.model.num_threads = 4
    cfg.model.debug = 0
    cfg.model.provider = b"cpu"
    cfg.max_num_sentences = 1
    cfg.silence_scale = 0.2

    t0 = time.time()
    tts = dll.SherpaOnnxCreateOfflineTts(ctypes.byref(cfg))
    if not tts:
        sys.exit("SherpaOnnxCreateOfflineTts returned NULL")
    print(f"Loaded vits-melo-tts-zh_en in {time.time() - t0:.2f}s", flush=True)

    repo = pathlib.Path(__file__).resolve().parent.parent
    manifest_path = repo / "assets" / "audio" / "manifest.json"
    entries = json.loads(manifest_path.read_text(encoding="utf-8"))
    if args.limit > 0:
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
                if not args.force and mp3_path.exists() and mp3_path.stat().st_size > 500:
                    skipped += 1
                    continue

                text = entry["prompt"]
                audio_ptr = dll.SherpaOnnxOfflineTtsGenerate(tts, text.encode("utf-8"), 0, 0.92)
                if not audio_ptr or not audio_ptr.contents.samples or audio_ptr.contents.n <= 0:
                    failed.append((entry["slug"], text, "empty audio"))
                    continue

                try:
                    n = audio_ptr.contents.n
                    sr = audio_ptr.contents.sample_rate
                    arr = np.ctypeslib.as_array(audio_ptr.contents.samples, shape=(n,)).copy()
                finally:
                    dll.SherpaOnnxDestroyOfflineTtsGeneratedAudio(audio_ptr)

                write_wav(arr, sr, wav_path)
                ff = subprocess.run(
                    [
                        "ffmpeg",
                        "-y",
                        "-hide_banner",
                        "-loglevel",
                        "error",
                        "-i",
                        str(wav_path),
                        "-ar",
                        "22050",
                        "-ac",
                        "1",
                        "-b:a",
                        "32k",
                        str(mp3_path),
                    ],
                    stdout=subprocess.PIPE,
                    stderr=subprocess.PIPE,
                    text=True,
                )
                if ff.returncode != 0 or not mp3_path.exists() or mp3_path.stat().st_size < 500:
                    failed.append((entry["slug"], text, ff.stderr[-200:]))
                    continue

                done += 1
                if done % 50 == 0 or i == len(entries):
                    elapsed = time.time() - t_gen
                    rate = done / elapsed if elapsed > 0 else 0
                    print(
                        f"[{i}/{len(entries)}] generated={done} skipped={skipped} failed={len(failed)} "
                        f"rate={rate:.1f}/s elapsed={elapsed:.1f}s last={entry['slug']} ({text})",
                        flush=True,
                    )
    finally:
        dll.SherpaOnnxDestroyOfflineTts(tts)

    print(f"DONE: total={len(entries)} generated={done} skipped={skipped} failed={len(failed)} in {time.time() - t_gen:.1f}s")
    if failed:
        print("FAILED SAMPLES:", failed[:10])
        sys.exit(1)


if __name__ == "__main__":
    main()
