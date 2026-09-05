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

| Mode | Keys | Typical bed |
| --- | --- | --- |
| Focus | `1` | ~14 Hz pulse, brown noise |
| Relax | `2` | ~8.5 Hz pulse, pink noise |
| Sleep | `3` | ~2.5 Hz pulse, brown noise |
| Flow | `4` | higher pulse, wind texture |
| Abyss | `5` | ~1.8 Hz pulse, granular sub |
| Rain | `6` | rain texture, quiet low pulse |
| Wind | `7` | airy wind, open filter |
| Forest | `8` | canopy grain over wind |
| Tide | `9` | slow swell, filtered pink/brown |
| Glass | `0` | clear high bed, soft shimmer |
| Ember | `Shift+0` | warm crackle over a quiet bed |

### Meditation

`Z` opens guided sessions comparing Sōtō Zen (shikantaza) and Myanmar Theravāda (Mahāsi-style noting). Practice and study tabs, optional breath pacer, optional spoken prompts. Progress for the 3D Bodhi tree is stored locally.

### Mixer

`X` opens the mixer: master gain, binaural carrier and beat, noise type and level, harmonic drone, filter cutoff, granular sub-layer, spatial drift, and a quiet nature layer. You can record a mix in the browser and download it.

### Time tracker

Menu → Session → Time (or `T`): Working / Personal timer with soft goals, Track Record (streaks / quiet marks), session Logs, and optional browser notifications. Data stays on-device.

### Circadian

`B` shows a 24-hour energy curve from the wake and sleep times you set (`E`). It suggests a mode for the current hour. It is a schedule overlay, not a medical circadian assessment.

### Visualizers

`V` cycles Lissajous orbits, harmonic rings, particle flow, nebula pulse, and a 3D Bodhi tree. `W` cycles clear / rain / thunder textures on the canvas.

## Keyboard

| Key | Action |
| --- | --- |
| Space | Play / pause |
| 1–9 / 0 / Shift+0 | Mode presets (Glass / Ember) |
| Z | Meditation |
| X | Mixer |
| B | Day-cycle graph |
| E | Wake / sleep times |
| A | Local practice history |
| I | Work / rest interval |
| T | Time tracker |
| V | Visualizer |
| W | Weather texture |
| M | Mute |
| F | Fullscreen |
| Esc | Close dialogs |

## iPhone PWA / background audio

Install Aura to the Home Screen (standalone) for the best phone experience. After you tap **Play** (user gesture required — no autoplay):

- Media Session exposes play/pause/stop on the lock screen / Control Center, with title **Aura**, artwork, and a long position state so iOS keeps controls actionable.
- We never pause Web Audio solely on `visibilitychange` / `pagehide` / `freeze` / blur (that was killing app-switch playback). On visible / `pageshow` / `resume`, we resume a suspended `AudioContext` and revive MediaElements if you still intend to play.
- Best-effort **silent MediaElement keep-alive**: a looping digital-silence `<audio>` starts **synchronously** in the same Play gesture (before awaits) and is **not** stopped on hide/freeze. Stops on Pause only.
- **iOS speakers path:** on iPhone/iPad, engine output is routed `Analyser → createMediaStreamDestination() → HTMLAudioElement.srcObject` (playsInline, not muted), also started in the Play gesture. Desktop keeps `AudioContext.destination` to the speakers. Pause stops both the silent keep-alive and the stream element.

### Honest Safari limit (tested iOS 26.6.1)

Safari can still **hard-suspend the AudioContext** while a standalone PWA is fully backgrounded (app switch), after a long lock, or when another app takes audio focus. Because the MediaStreamDestination is fed by that same AudioContext, the stream MediaElement goes silent too when the context is suspended — this is a platform limit, not a missing Play wiring bug.

What we ship is best-effort: Media Session + silent keep-alive + MediaElement stream routing. If the soundscape stops after an app switch, return to Aura and tap **Play** (or use Control Center play) to resume. The studio UI shows a short EN/MY note on iPhone about this.


## Time tracker

Working and Personal lanes with Start / Pause / Resume / Stop & save. Soft goals (25 / 50 / 90 minutes or open). Active session and history stay in `localStorage` and self-heal from wall clock after refresh, kill, or background — no account.

Panel tabs: **Timer** · **Record** · **Logs**. Track Record derives streaks and soft milestones from healed history (any-lane: a local day counts with ≥1 saved session; current streak ends today if you already saved, else yesterday keeps it warm). Logs show scrollable session history with lane filter, optional note/goal, JSON export, and clear.

Local notifications (optional): enable from the tracker panel (user gesture). When a soft goal completes — or a work/rest interval phase ends — Aura may show a browser Notification if permission was granted.

### Honest notification limits

- Desktop browsers generally support the Notification API when the site is open or installed.
- **iOS Safari / Home Screen PWAs:** local Notification support is limited or unavailable depending on iOS version; there is no push server or FCM in Aura. The timer still runs and self-heals; treat alerts as best-effort.
- Permission is requested only when you tap **Enable** — never on page load.

Open from Studio **Menu → Session → Time**, the idle-card chip, or keyboard `T`.

## Privacy

Session history, language, theme, and tree progress stay in this browser. There is no login and no telemetry backend in this project.

## Stack

Next.js 15, React 19, Tailwind CSS 4, Motion, Zustand, Three.js / React Three Fiber, Web Audio.
