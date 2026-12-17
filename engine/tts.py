"""Batch text-to-speech with KittenTTS nano (~25 MB, CPU only, offline after first download).
Usage: python engine/tts.py jobs.json   where jobs = {"model": "...", "items": [{"text","voice","speed","out"}]}
"""
import json, os, sys, types

# kittentts imports `misaki` (which drags in spaCy + PyTorch) but never uses it. Stub it to stay tiny.
_m = types.ModuleType("misaki"); _m.en = types.ModuleType("misaki.en"); _m.espeak = types.ModuleType("misaki.espeak")
sys.modules.update({"misaki": _m, "misaki.en": _m.en, "misaki.espeak": _m.espeak})

# Use the espeak-ng library bundled in the espeakng_loader wheel (no system install needed).
try:
    import espeakng_loader
    from phonemizer.backend.espeak.wrapper import EspeakWrapper
    EspeakWrapper.set_library(espeakng_loader.get_library_path())
    EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
except Exception as e:  # falls back to a system espeak-ng if present
    print("espeakng_loader not used:", e, file=sys.stderr)

import re
import numpy as np
import soundfile as sf
from kittentts import KittenTTS

jobs = json.load(open(sys.argv[1]))
os.environ.setdefault("HF_HUB_DISABLE_TELEMETRY", "1")
model = KittenTTS(jobs["model"])
for j in jobs["items"]:
    if j.get("performance"):
        # The stock chunker discards sentence-ending punctuation. Preserve the
        # intended question, interruption or exclamation for the phonemizer.
        phrases = re.findall(r"[^.!?]+[.!?]*", j["text"])
        parts = []
        for phrase in phrases:
            phrase = phrase.strip()
            if not phrase:
                continue
            if parts:
                parts.append(np.zeros(4200, dtype=np.float32))
            wave = model.model.generate_single_chunk(phrase, j["voice"], j["speed"]).reshape(-1)
            voiced = np.flatnonzero(np.abs(wave) > 0.004)
            if voiced.size:
                wave = wave[max(0, voiced[0]-700):voiced[-1]+1200]
            parts.append(wave)
        audio = np.concatenate(parts)
    else:
        audio = model.generate(j["text"], voice=j["voice"], speed=float(j.get("speed", 1.0)))
    sf.write(j["out"], audio, 24000)
print("tts ok:", len(jobs["items"]), "lines", flush=True)
