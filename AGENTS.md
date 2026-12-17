# Noodle the Snake: daily kids cartoon, made entirely with code

A YouTube channel pipeline. One text screenplay per episode goes in, a finished 1080p video comes out.

- **To make an episode ("create episode N"): use the `create-episode` skill** (`.Codex/skills/create-episode/SKILL.md`). It has the script format and the steps. Do not re-read the engine to do this.
- Build: `node engine/build.js N` (full), `--draft` (half size), `--sheet=t1,t2,..` (stills only), `--voices` (voice samples).
- Each episode lives in `episodes/epNNN/`: `episode.txt` (the only file you write), `build/` (scratch), `output/` (mp4, `thumbnail.png`, `youtube.md`).

## Map

| File | Job |
|---|---|
| `show.json` | show name, cast, colours, voices |
| `engine/parse.js` | screenplay to timeline |
| `engine/draw.js` | all drawing: places, characters, props, effects, captions |
| `engine/audio.js` | synthesised music and sound effects, final mix |
| `engine/tts.py` | KittenTTS nano voices (25 MB model in `cache/hf`, runs offline) |
| `engine/build.js`, `engine/worker.js` | orchestration and parallel rendering through ffmpeg |

## Rules

- Keep token use low: write the screenplay, check one contact sheet, render. No planning documents.
- Everything must stay free and self-made: no downloaded music, images or paid APIs. Art is original; do not copy characters or looks from existing shows.
- Needs: Node (with `npm install` done), ffmpeg, and the Python env in `.venv` (kittentts installed with `--no-deps`, plus onnxruntime, numpy, soundfile, huggingface_hub, phonemizer-fork, espeakng-loader).

## Flip & Tusk (silent slapstick series) uses a second engine: `engine/toon/`

- Guide: `series/flip-and-tusk/SERIES.md` (full API, house style, recipes). Reference episode: `series/flip-and-tusk/episodes/ep001/episode.js`.
- An episode is one `episode.js` (choreography in JavaScript, no dialogue, no TTS). Build: `node engine/toon/build.js N --series=flip-and-tusk` (`--sheet=auto`, `--strip=a,b`, `--at=t`, `--draft`, `--thumb`).
- `engine/toon/`: `stage.js` (timeline and moves), `rigs.js` (characters), `kit.js` (drawing kit and faces), `places.js`, `props.js`, `fx.js`, `render.js`, `sound.js` (synth sound effects, voices, music), `build.js`.
- A series can add its own cast, places, props and tunes in `series/<name>/series.js` (`setup(E, T)`, loaded automatically); `show.json` there can set `duck` (music ducking) and `loud` (LUFS).
- **Twig & Boulder** (`series/twig-and-boulder/`, silent jungle slapstick, episodes must be 4 to 6 minutes): guide `series/twig-and-boulder/SERIES.md`, reference `episodes/ep001/episode.js`, build with `--series=twig-and-boulder`.
- For these series animation quality comes first (expressions, squash and stretch, camera, music on the action): check sheets and strips before rendering.
- **Miso & Fizz** is an original 5 to 10 minute seaside slapstick cartoon with wordless character voices. Read `series/miso-and-fizz/SERIES.md` and use `npm run miso -- N` for the full render and file checks. Write one `episodes/epNNN/episode.js` for each requested story. Make only the episode requested.
