# Aura

Aura is a quiet, in-browser generative sound and meditation studio. Soundscapes are synthesized locally from math and the Web Audio API — no audio sample library, no account, and no cloud session. English and Burmese (**မြန်မာ**) share the same UI.

- **Live demo:** [auraon.vercel.app](https://auraon.vercel.app)
- **Origin:** First sketched in Google AI Studio ([applet](https://ai.studio/apps/79e0a67d-793b-4f37-a118-aca722f72cbd)); this repository is the standalone Next.js 15 source.

> Aura is a listening and meditation companion. It is not a medical device and does not diagnose, treat, or replace professional care.

## Features

- **11 generative sound modes** synthesized on-device (brown/pink noise, harmonic drones, filters, granular sub-layers, and weather textures) — no MP3 downloads.
- **Binaural & stereo mixer** (`X`) with master gain, carrier/beat controls, spatial drift, nature layer, and in-browser mix recording/download.
- **Meditation & study overlay** (`Z`) comparing Sōtō Zen (*shikantaza*) and Myanmar Theravāda (*Mahāsi*-style noting), with optional breath pacer, spoken prompts, and local 3D Bodhi tree progress.
- **Working / Personal time tracker** (`T`) with soft goals (25 / 50 / 90 min or open), streaks, session logs, JSON export, and optional browser notifications.
- **Circadian day-cycle overlay** (`B` / `E`) suggesting modes from your wake and sleep schedule.
- **Visualizers** (`V` / `W`) including Lissajous orbits, harmonic rings, particle flow, nebula pulse, 3D Bodhi tree, and weather textures.
- **Bilingual EN / မြန်မာ UI** stored locally (`aura_language_pref`) with Noto Sans Myanmar.
- **Installable PWA** with offline shell caching and Media Session controls.

## Prerequisites

- Node.js 18.18+
- A browser with Web Audio API support (Chrome, Firefox, Safari, Edge)

No API keys are required for the core studio.

## Run locally

```bash
git clone https://github.com/arkar935/aura.git
cd aura
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The landing page introduces the studio; **Launch Aura** opens the soundscape.

| Script | What it does |
| --- | --- |
| `npm run dev` | Next.js 15 development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

## Sound modes & binaural presets

Each mode sets a carrier pitch and beat frequency (left/right difference) that you can mix against noise and drone. Headphones help for binaural listening. This is a stereo listening effect, not a clinical protocol.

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

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `Space` | Play / pause |
| `1`–`9` / `0` / `Shift+0` | Mode presets (Glass / Ember) |
| `Z` | Meditation |
| `X` | Mixer |
| `B` | Day-cycle graph |
| `E` | Wake / sleep times |
| `A` | Local practice history |
| `I` | Work / rest interval |
| `T` | Time tracker |
| `V` | Visualizer |
| `W` | Weather texture |
| `M` | Mute |
| `F` | Fullscreen |
| `Esc` | Close dialogs |

## Time tracker & notifications

Open via **Menu → Session → Time**, the idle-card chip, or `T`.

- **Lanes:** Working and Personal with Start / Pause / Resume / Stop & save.
- **Tabs:** **Timer** · **Record** (streaks and soft milestones) · **Logs** (filterable history, notes/goals, JSON export, clear).
- **Persistence:** Active sessions and logs live in `localStorage` and self-heal from wall clock after refresh or backgrounding.
- **Notifications (optional):** Requested only when you tap **Enable**. Desktop browsers generally support the Notification API; iOS Safari / Home Screen PWAs have limited or unavailable local Notification support (no push server/FCM). Treat alerts as best-effort.

## iPhone PWA / background audio

Install Aura to the Home Screen (standalone) for the best mobile experience. After tapping **Play** (user gesture required):

- Media Session exposes play/pause/stop on the lock screen and Control Center.
- Web Audio is not paused solely on `visibilitychange` / `pagehide` / `freeze` / `blur`, and resumes on return if playback is still active.
- On iPhone/iPad, output routes `Analyser → createMediaStreamDestination() → HTMLAudioElement.srcObject` alongside a synchronous silent MediaElement keep-alive. Desktop routes directly to `AudioContext.destination`.

### Honest Safari limit

iOS Safari can still hard-suspend `AudioContext` when a standalone PWA is fully backgrounded, after a long lock, or when another app takes audio focus. If playback stops after switching apps, return to Aura and tap **Play** (or Control Center play) to resume.

## Privacy

Session history, language, theme, mixes, timers, and Bodhi tree progress stay in your browser (`localStorage`). There is no account, no login, and no practice data uploaded to any server.

## Tech stack

Next.js 15, React 19, TypeScript, Tailwind CSS 4, Motion, Zustand, Three.js / React Three Fiber, Web Audio API.

## Contributing

Issues and pull requests are welcome. Copy for English and Burmese lives in `lib/i18n/dictionaries.ts` — please keep both languages in sync when editing UI text.

## License

MIT — see [LICENSE](./LICENSE).
