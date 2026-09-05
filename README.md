# Aura

Aura is a quiet in-browser studio for sound and sitting. Soundscapes are made from math and the Web Audio API — no sample library, no account, no cloud session. English and Burmese share the same UI.

This app was first sketched in Google AI Studio. The project here is the Next.js 15 source you can run yourself.

Optional origin: [AI Studio applet](https://ai.studio/apps/79e0a67d-793b-4f37-a118-aca722f72cbd)

Aura is a listening and meditation companion. It is not a medical device, and it does not diagnose, treat, or replace care.

## Prerequisites

- Node.js 18 or newer
- A browser with Web Audio (Chrome, Firefox, Safari, Edge)

No API keys are required for the core studio.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The landing page explains the studio; **Launch Aura** opens the soundscape.

| Script | What it does |
| --- | --- |
| `npm run dev` | Next.js 15 development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

## Language

Use **EN** / **မြန်မာ** in the header. The choice is stored in the browser (`aura_language_pref`). Burmese uses Noto Sans Myanmar. Copy for both languages lives in `lib/i18n/dictionaries.ts` — keep them in sync when you edit strings.

## What you can do

### How sound is made

Sound is synthesized on the device: brown and pink noise, harmonic drones, filters, and optional weather-like textures. There are no MP3 beds to download. Headphones help, especially for binaural material.

### Binaural

Each mode sets a carrier pitch and a beat frequency (the difference between left and right). Mix binaural level against noise and drone in the mixer. This is a stereo listening effect, not a clinical protocol.

| Mode | Keys | Typical beat |
| --- | --- | --- |
| Focus | `1` | ~14 Hz (beta range) |
| Relax | `2` | ~8.5 Hz (alpha range) |
| Sleep | `3` | ~2.5 Hz (delta range) |
| Flow | `4` | higher beta / theta-range pulse |
| Abyss | `5` | ~1.8 Hz (very slow) |

### Meditation

`Z` opens guided sessions comparing Sōtō Zen (shikantaza) and Myanmar Theravāda (Mahāsi-style noting). Practice and study tabs, optional breath pacer, optional spoken prompts. Progress for the 3D Bodhi tree is stored locally.

### Mixer

`X` opens the mixer: master gain, binaural carrier and beat, noise type and level, harmonic drone, filter cutoff, granular sub-layer, spatial drift, and a quiet nature layer. You can record a mix in the browser and download it.

### Circadian

`B` shows a 24-hour energy curve from the wake and sleep times you set (`E`). It suggests a mode for the current hour. It is a schedule overlay, not a medical circadian assessment.

### Visualizers

`V` cycles Lissajous orbits, harmonic rings, particle flow, nebula pulse, and a 3D Bodhi tree. `W` cycles clear / rain / thunder textures on the canvas.

## Keyboard

| Key | Action |
| --- | --- |
| Space | Play / pause |
| 1–5 | Mode presets |
| Z | Meditation |
| X | Mixer |
| B | Day-cycle graph |
| E | Wake / sleep times |
| A | Local practice history |
| I | Work / rest interval |
| V | Visualizer |
| W | Weather texture |
| M | Mute |
| F | Fullscreen |
| Esc | Close dialogs |

## iPhone PWA / background audio

Install Aura to the Home Screen (standalone) for the best phone experience. After you tap **Play** (user gesture required — no autoplay):

- Media Session exposes play/pause/stop on the lock screen / Control Center, with title **Aura**, artwork, and a long position state so iOS keeps controls actionable.
- We never pause Web Audio solely on `visibilitychange` / `pagehide` / `freeze` / blur (that was killing app-switch playback). On visible / `pageshow` / `resume`, we resume a suspended `AudioContext` if you still intend to play.
- Best-effort **silent MediaElement keep-alive**: a looping digital-silence `<audio>` starts in the same Play gesture and stops on Pause. This nudges Safari to treat the PWA as media-playing when you switch apps. It is not audible noise.

**Honest Safari limits:** iOS can still hard-suspend or stop **pure Web Audio** while a standalone PWA is fully backgrounded (app switch), after a long lock, or when another app takes audio focus. The silent keep-alive improves odds and keeps Media Session alive; it is not a guarantee that the Web Audio graph keeps rendering. If the soundscape stops, return to Aura and tap Play (or use the lock-screen play control) to resume.

## Privacy

Session history, language, theme, and tree progress stay in this browser. There is no login and no telemetry backend in this project.

## Stack

Next.js 15, React 19, Tailwind CSS 4, Motion, Zustand, Three.js / React Three Fiber, Web Audio.
