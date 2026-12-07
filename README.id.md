# Antigravity Animation Skills (Bahasa Indonesia)

[English](README.md) · **Bahasa Indonesia**

[![check](https://github.com/enraidev/antigravity-animation-skills/actions/workflows/check.yml/badge.svg)](https://github.com/enraidev/antigravity-animation-skills/actions/workflows/check.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Kumpulan skill dan plugin untuk **Antigravity** agar PC/laptop kamu bisa jadi studio animasi 3D vertikal (YouTube Shorts, TikTok, Reels) secara lokal menggunakan `three.js` + [Remotion](https://www.remotion.dev/) — **tanpa AI video generator** dan **tanpa stock footage**.

Diadaptasi, ditingkatkan, dan disesuaikan penuh untuk workflow Antigravity dari [`fahniazz/claude-shorts-skills`](https://github.com/fahniazz/claude-shorts-skills) (lisensi MIT).

## Tutorial & Demo

Tonton video tutorial lengkap dan demonya di YouTube:

[![Tutorial Lengkap Bikin Animasi Motion Graphics Gratis Pakai Antigravity](https://img.youtube.com/vi/DYHSCI5PaA8/maxresdefault.jpg)](https://youtu.be/DYHSCI5PaA8)

> 🎬 **[Tonton di YouTube: Tutorial Lengkap Bikin Animasi Motion Graphics Gratis Pakai Antigravity](https://youtu.be/DYHSCI5PaA8)**

## Isi Paket

| Komponen | Kegunaan |
|---|---|
| [`cartoon-3d-short`](skills/cartoon-3d-short) | Video cerita animasi kartun 3D vertikal 55–70 detik (karakter 2D di dunia 3D). Dilengkapi scaffolder project 1-perintah (`scripts/init_project.mjs`), formula naskah, voice-over, rig akting, aturan kamera, audio mix, review visual lewat `read_file` & subagent Antigravity, sampai render final 2K. Pilihan look: `diorama`, `rail`/`bridge`/`palace`, `court`, dan `minecraft` voxel. |
| [`captions`](skills/captions) | Generator caption yang sinkron per kata sebagai klip green screen (`#00FF00`) + opsional ProRes 4444 alpha (`.mov`) untuk CapCut / After Effects. Sudah mendukung `--key-color` (highlight kata penting), `--keep` (kunci frasa agar tidak terpotong), efek pop, dan cek zona aman Shorts. |
| [`minecraft-shorts`](skills/minecraft-shorts) | Naskah short Minecraft dwibahasa (Inggris & Indonesia) dengan formula *"What happens if...?"* dan *"How you built X"*, lengkap dengan tabel tes in-game dan shot list Replay Mod. |
| [`minecraft-story`](skills/minecraft-story) | Video cerita Minecraft 2:15 *"In this world / In this town"* dengan arsitektur multi-subagent Antigravity (`agents/*.md`). **Jalur R (Default)**: render 100% di Remotion + three.js (`engines/minecraft`) tanpa buka game. **Jalur P1 (Opsional)**: take in-game via RCON + Carpet/Scarpet + BBS + ReplayMod. |
| [`engines/minecraft`](engines/minecraft) | Engine voxel three.js + Remotion siap pakai (blok, mob, 70+ gerakan akting, cairan, partikel, dan staging gate `scripts/mccheck`). **Tanpa tekstur Mojang** — ekstrak sendiri dari file `.jar` Minecraft Java milikmu. |
| [`agents/`](agents) | 9 definisi subagent Antigravity (`subagent: true`, `mainAgent: false`) yang otomatis aktif saat dipasang sebagai plugin. |

## Persiapan Alat Dasar

Pastikan sudah terpasang di PC kamu:
- **Git**, **Node.js 20+** (disarankan **Node 24+** untuk engine Minecraft), **Python 3.10+** (`pip install pillow numpy`), dan **FFmpeg / ffprobe**.

Contoh cepat di Windows (PowerShell):
```powershell
winget install Git.Git
winget install OpenJS.NodeJS.LTS
winget install Python.Python.3.12
winget install Gyan.FFmpeg
pip install pillow numpy
```

## Cara Pasang ke Antigravity

### Opsi A: Pasang Langsung via Chat Antigravity (Tanpa Ketik Terminal)
Cukup kirim link repo ini ke chat Antigravity:

> *"Tolong pasang skill ini https://github.com/enraidev/antigravity-animation-skills"*

Antigravity akan otomatis meng-clone repo ini ke folder plugin Antigravity, mengecek alat dasar (`node`, `python`, `ffmpeg`), dan seluruh 4 skill + 9 subagent langsung siap dipakai di giliran berikutnya!

### Opsi B: Pasang Manual sebagai Plugin Antigravity (Terminal)
Semua 4 skill + 9 subagent langsung aktif dalam satu paket yang bisa di-toggle on/off di halaman Customizations Antigravity.

**Windows (PowerShell):**
```powershell
git clone https://github.com/enraidev/antigravity-animation-skills.git "$HOME\.gemini\config\plugins\antigravity-animation-skills"
```

**macOS / Linux:**
```bash
git clone https://github.com/enraidev/antigravity-animation-skills.git ~/.gemini/config/plugins/antigravity-animation-skills
```

### Opsi C: Pasang Skill Saja (Global atau Per-Project)
Kalau ingin memasang folder `skills/` saja:

```powershell
# Global (~/.gemini/config/skills/)
New-Item -ItemType Directory -Force "$HOME\.gemini\config\skills"
Copy-Item -Recurse -Force antigravity-animation-skills\skills\* "$HOME\.gemini\config\skills\"

# Atau khusus workspace project animasi (.agents/skills/)
New-Item -ItemType Directory -Force .agents\skills
Copy-Item -Recurse -Force antigravity-animation-skills\skills\* .agents\skills\
```

> Catatan: Saat dipakai tanpa plugin, `minecraft-story` otomatis membuat subagent spesialis secara dinamis memakai `define_subagent` / `invoke_subagent`.

## Cara Memanggil Tiap Skill di Antigravity

Kalau kamu sudah memasang banyak skill di Antigravity, paling aman panggil langsung pakai `/` (slash command) atau sebut nama skill-nya supaya tidak tertukar dengan skill lain:

| Skill | Perintah Langsung | Contoh Prompt |
|---|---|---|
| `cartoon-3d-short` | `/cartoon-3d-short` | `/cartoon-3d-short Buatkan video animasi 3D tentang penemuan rem lift pertama.` |
| `captions` | `/captions` | `/captions Buatkan caption green screen + alpha dari voice/words.json.` |
| `minecraft-shorts` | `/minecraft-shorts` | `/minecraft-shorts Buatkan naskah short Minecraft EN+ID formula "what happens if".` |
| `minecraft-story` | `/minecraft-story` | `/minecraft-story Mulai project video cerita "In this world" 2:15 pakai jalur R.` |

## Cara Pakai untuk Bikin Video Animasi

### 1. Project Animasi Kartun 3D (`diorama`, `rail`, `court`, `bridge`, `palace`)
Gunakan script `init_project.mjs` agar langsung jadi project Remotion + `three.js` dengan versi dependency yang sudah teruji:

```powershell
node "$HOME\.gemini\config\plugins\antigravity-animation-skills\skills\cartoon-3d-short\scripts\init_project.mjs" projek-animasi --template diorama --slug kisah-pertama --comp KisahPertama
cd projek-animasi
npm install
npm ls postprocessing three @react-three/postprocessing
```

Lalu buka folder `projek-animasi` di Antigravity dan ketik prompt seperti:
> *"Pakai skill cartoon-3d-short, buatkan video animasi 3D pendek bahasa Indonesia tentang orang pertama yang menemukan rem lift."*

### 2. Project Animasi Cerita Minecraft (`engines/minecraft`)
```powershell
Copy-Item -Recurse "$HOME\.gemini\config\plugins\antigravity-animation-skills\engines\minecraft" projek-mc
cd projek-mc
npm install
python -I tools/mc_extract.py --jar "$env:APPDATA\.minecraft\versions\1.21.5\1.21.5.jar"
python demo/build_demo.py
npx remotion render src/index.ts McDemo out/demo.mp4
```

Lalu di Antigravity:
> *"Pakai skill minecraft-story jalur R, mulai project baru dan buatkan video cerita 'In this world' berdurasi 2:15."*

### 3. Bikin Caption Green Screen
```powershell
python "$HOME\.gemini\config\plugins\antigravity-animation-skills\skills\captions\scripts\captions.py" voice/words.json out/captions --key-color FFD21F --keep "Mona Lisa" --alpha --preview final.mp4
```

## Pengujian Repo
Untuk mengecek seluruh skill, manifest plugin, script caption, dan pipeline `minecraft-story`:
```powershell
node tests/validate_repo.mjs
node skills/minecraft-story/tests/run_tests.mjs
```

## Kredit & Lisensi
- Lisensi **MIT** — lihat [`LICENSE`](LICENSE).
- Diadaptasi dan dikembangkan untuk Antigravity dari [`fahniazz/claude-shorts-skills`](https://github.com/fahniazz/claude-shorts-skills) (Copyright 2026 Fahni).
- `skills/cartoon-3d-short` berasal dari skill berlisensi MIT oleh **Mr omi** ([`skills/cartoon-3d-short/LICENSE`](skills/cartoon-3d-short/LICENSE)).
- Minecraft adalah merek dagang Mojang Synergies AB. Repo ini tidak berafiliasi dengan Mojang maupun Microsoft.
