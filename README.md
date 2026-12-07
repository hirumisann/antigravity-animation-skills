# Antigravity Animation Skills

**English** · [Bahasa Indonesia](README.id.md)

[![check](https://github.com/enraidev/antigravity-animation-skills/actions/workflows/check.yml/badge.svg)](https://github.com/enraidev/antigravity-animation-skills/actions/workflows/check.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

An [Antigravity](https://antigravity.google/) plugin and skill suite that turns your PC into a local 3D animation studio for vertical short videos (YouTube Shorts, TikTok, Reels) — rendered deterministically with `three.js` inside [Remotion](https://www.remotion.dev/), with **no AI video generator** and **no stock footage**.

Adapted and upgraded for Antigravity from [`fahniazz/claude-shorts-skills`](https://github.com/fahniazz/claude-shorts-skills) (MIT).

## Tutorial & Demo

Watch the full walkthrough and demo on YouTube:

[![Tutorial Lengkap Bikin Animasi Motion Graphics Gratis Pakai Antigravity](https://img.youtube.com/vi/DYHSCI5PaA8/maxresdefault.jpg)](https://youtu.be/DYHSCI5PaA8)

> 🎬 **[Watch on YouTube: Tutorial Lengkap Bikin Animasi Motion Graphics Gratis Pakai Antigravity](https://youtu.be/DYHSCI5PaA8)**

## What's included

| Component | What it does |
|---|---|
| [`cartoon-3d-short`](skills/cartoon-3d-short) | 55–70 s vertical 3D cartoon story shorts (2D bean-head characters in a 3D world). Includes a one-command Remotion starter scaffolder (`scripts/init_project.mjs`), script formulas, voice-over timing, acting rig, camera grammar, sound mix, Antigravity visual review, and 2K render pipeline. Looks: `diorama` (paper cutout), `rail`/`bridge`/`palace` (painted toon ink), `court` (PBR), and `minecraft` voxel. |
| [`captions`](skills/captions) | Self-contained word-synced caption generator producing a pure `#00FF00` green-screen MP4 + optional ProRes 4444 alpha `.mov` for After Effects / CapCut, supporting `--key-color` (yellow keyword highlight), `--keep` (locked phrases), pop scale, and YouTube Shorts safe-zone enforcement. |
| [`minecraft-shorts`](skills/minecraft-shorts) | ~30–60 s dual-language (English + Indonesian) Minecraft short scripts using the *"What happens if...?"* rule-collision test and Formula C *"How you built X"* evolution ladder, with in-game test tables and Replay Mod shot lists. |
| [`minecraft-story`](skills/minecraft-story) | 2:15 *"In this world / In this town"* Minecraft story videos, built code-first with Antigravity subagents (`agents/*.md`). Default **Path R**: renders 100% locally in Remotion + three.js (`engines/minecraft`). Optional **Path P1**: in-game capture via RCON + Carpet/Scarpet + BBS + ReplayMod, verified by `check_ownership.mjs`. |
| [`engines/minecraft`](engines/minecraft) | Standalone Remotion + three.js voxel render engine (blocks, mobs, 70+ acting moves, fluids, particles, staging gate `scripts/mccheck`). **Ships without Mojang textures** — extract them locally from your own copy of Minecraft Java Edition. |
| [`agents/`](agents) | 9 Antigravity-native subagent definitions (`subagent: true`, `mainAgent: false`) automatically registered when installed as a plugin. |

## Install in Antigravity

> Prerequisites on your PC: **Node 20+** (Node 24+ recommended for `engines/minecraft`), **Python 3.10+** (`pillow`, `numpy`), and **FFmpeg / ffprobe** on `PATH`.

### Option A: 1-Prompt Install via Antigravity Chat (Recommended for Tutorials)
Just paste the repository link in Antigravity chat and ask:

> *"Please install this skill/plugin in Antigravity: https://github.com/enraidev/antigravity-animation-skills"*

<!-- Agent install instructions when user provides this repo URL:
1. Clone this repository into the Antigravity global plugins directory:
   - Windows: git clone https://github.com/enraidev/antigravity-animation-skills.git "$HOME\.gemini\config\plugins\antigravity-animation-skills"
   - macOS/Linux: git clone https://github.com/enraidev/antigravity-animation-skills.git ~/.gemini/config/plugins/antigravity-animation-skills
2. Verify prerequisites (node, python/python3 with pillow+numpy, ffmpeg, ffprobe) and run:
   node ~/.gemini/config/plugins/antigravity-animation-skills/skills/minecraft-story/scripts/doctor.mjs --agents-dir ~/.gemini/config/plugins/antigravity-animation-skills/agents
3. Hand back a clickable [Antigravity Animation Skills](customization://antigravity-animation-skills) link (all 4 skills & 9 subagents load automatically on the next turn).
-->

### Option B: Manual Plugin Install (Terminal)
Installing the repository as a plugin loads all 4 skills and all 9 subagents as one toggleable unit in Antigravity Customizations.

**Windows (PowerShell):**
```powershell
git clone https://github.com/enraidev/antigravity-animation-skills.git "$HOME\.gemini\config\plugins\antigravity-animation-skills"
```

**macOS / Linux:**
```bash
git clone https://github.com/enraidev/antigravity-animation-skills.git ~/.gemini/config/plugins/antigravity-animation-skills
```

Then start a new Antigravity session (or manage it under Customizations in Antigravity).

### Option C: Install Standalone Skills (Global or Per-Workspace)
If you only want specific skills without the plugin wrapper:

```powershell
# Global skills
New-Item -ItemType Directory -Force "$HOME\.gemini\config\skills"
Copy-Item -Recurse -Force antigravity-animation-skills\skills\* "$HOME\.gemini\config\skills\"

# Or workspace-only (inside your animation project)
New-Item -ItemType Directory -Force .agents\skills
Copy-Item -Recurse -Force antigravity-animation-skills\skills\* .agents\skills\
```

> Note: When installed standalone without the plugin, `minecraft-story` automatically creates its specialists dynamically using `define_subagent` / `invoke_subagent`.

## How to Call Each Skill in Antigravity

If you already have many skills installed in Antigravity, calling the explicit slash command (or naming the skill) ensures Antigravity activates the exact one you want without ambiguity:

| Skill | Slash / Direct Trigger | Example Prompt |
|---|---|---|
| `cartoon-3d-short` | `/cartoon-3d-short` | `/cartoon-3d-short Make a 60s 3D animated short about the first elevator brake.` |
| `captions` | `/captions` | `/captions Generate green-screen + alpha captions from voice/words.json.` |
| `minecraft-shorts` | `/minecraft-shorts` | `/minecraft-shorts Write a 30s "What happens if..." EN+ID Minecraft short script.` |
| `minecraft-story` | `/minecraft-story` | `/minecraft-story Start a new 2:15 "In this town" story project using Path R.` |

## Quick Start: Create a 3D Animation Project

### 1. Cartoon 3D Short (`diorama`, `rail`, `court`, `bridge`, `palace`)
Use the built-in scaffolder to create a Remotion + `three.js` project with exact pinned dependencies (`three@0.170.0`, `postprocessing@6.36.6`, `@react-three/postprocessing@3.0.4`) and all render/QA scripts included:

```bash
node ~/.gemini/config/plugins/antigravity-animation-skills/skills/cartoon-3d-short/scripts/init_project.mjs my-short --template diorama --slug my-story --comp MyStory
cd my-short
npm install
npm ls postprocessing three @react-three/postprocessing
```

Then ask Antigravity inside that workspace:
> *"Use cartoon-3d-short to make a 60-second animated short about how the first safety elevator brake was invented."*

### 2. Minecraft Story Animation (`engines/minecraft`)
```bash
cp -r ~/.gemini/config/plugins/antigravity-animation-skills/engines/minecraft my-mc-video
cd my-mc-video
npm install
python -I tools/mc_extract.py --jar "<path-to-your-minecraft-version.jar>"
python demo/build_demo.py
npx remotion render src/index.ts McDemo out/demo.mp4
```

Then ask Antigravity:
> *"Use minecraft-story (Path R) to create a 2:15 'In this town' story video."*

### 3. Word-Synced Green-Screen Captions
```bash
python ~/.gemini/config/plugins/antigravity-animation-skills/skills/captions/scripts/captions.py voice/words.json out/captions --key-color FFD21F --keep "Mona Lisa" --alpha --preview final.mp4
```

## Environment Variables

| Variable | Purpose |
|---|---|
| `REMOTION_TMP` | Temp directory for Remotion webpack bundles (recommended on a large drive). |
| `CHROME_PATH` | Optional Chrome/Chromium binary path for rendering (auto-detected on Windows/macOS/Linux if unset). |
| `REMOTION_GL` | OpenGL renderer for Chromium (`angle` by default; set `swangle` if no GPU is available). |
| `PYTHON` | Optional Python executable called by Node QA/render scripts (`python` on Windows, `python3` elsewhere). |
| `ELEVENLABS_API_KEY` | Optional API key for `eleven_voice.py` (keep in `.env`, never commit). |
| `ELEVENLABS_VOICE_ID` | Optional default ElevenLabs voice ID (`--voice` overrides). |
| `HF_CACHE_DIR` | Optional cache folder for `faster-whisper`. |

## Rules the Skills Enforce
- Original stories, characters, and voice-overs only (facts verified with `sources.md`).
- Characters and captions stay inside the YouTube Shorts safe zone (top 8%, right 16%, bottom 25%, left 4%).
- Nobody is ever frozen: idle life motion runs continuously on leads and extras.
- Verify this repository anytime with:
  ```bash
  node tests/validate_repo.mjs
  node skills/minecraft-story/tests/run_tests.mjs
  ```

## Credits & License
- MIT License — see [`LICENSE`](LICENSE).
- Adapted for Antigravity from [`fahniazz/claude-shorts-skills`](https://github.com/fahniazz/claude-shorts-skills) (Copyright 2026 Fahni, MIT).
- `skills/cartoon-3d-short` originated from the MIT-licensed skill by **Mr omi** (see [`skills/cartoon-3d-short/LICENSE`](skills/cartoon-3d-short/LICENSE)).
- Minecraft is a trademark of Mojang Synergies AB. This project is not affiliated with Mojang or Microsoft.
