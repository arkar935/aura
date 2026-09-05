'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AudioEngine } from '@/lib/audio/AudioEngine';
import { AudioDiagnosticData, EntrainmentType, GranularTextureType, NoiseType, SoundEngineState } from '@/lib/audio/types';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import {
  CURATED_ACOUSTIC_PRESETS,
  exportPresetAsBlueprint,
  getCircadianSmartPreset,
  parseBlueprintToState,
} from '@/lib/audio/presets';
import { copyMixShareLink } from '@/lib/session/mixShare';
import { copySceneShareLink } from '@/lib/session/sceneShare';
import { TrackerLane } from '@/lib/tracker/store';
import { overlaySheet } from '@/lib/motion';
import { PlayingDot } from '@/components/ui/PlayingDot';
import {
  X,
  Volume2,
  VolumeX,
  Sliders,
  Layers,
  Disc3,
  Square,
  Download,
  Upload,
  Link2,
  Check,
  Headphones,
  Speaker,
  Leaf,
  ChevronDown,
} from 'lucide-react';

interface AudioMixerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  state: SoundEngineState;
  engine: AudioEngine | null;
  setMasterVolume: (vol: number) => void;
  toggleMute: () => void;
  setBinauralVolume: (vol: number) => void;
  setBinauralBeatFreq: (freq: number) => void;
  setBinauralCarrierFreq: (freq: number) => void;
  setEntrainmentType?: (type: EntrainmentType) => void;
  setGranularTexture?: (texture: GranularTextureType) => void;
  setAmbientNature?: (enabled: boolean) => void;
  toggleAmbientNature?: () => void;
  setAmbientNatureVolume?: (vol: number) => void;
  isRecording?: boolean;
  recordingSeconds?: number;
  startRecording?: () => boolean;
  stopRecording?: () => Promise<Blob | null>;
  downloadMix?: (blob: Blob, filename?: string) => void;
  setNoiseVolume: (vol: number) => void;
  setNoiseType: (type: NoiseType) => void;
  setDroneVolume: (vol: number) => void;
  setFilterCutoff: (hz: number) => void;
  setGranularVolume?: (vol: number) => void;
  setGranularGrainSize?: (seconds: number) => void;
  setGranularDensity?: (density: number) => void;
  setGranularPitchJitter?: (jitter: number) => void;
  setSpatialDrift?: (enabled: boolean) => void;
  toggleSpatialDrift?: () => void;
  setSpatialFieldWidth?: (width: number) => void;
  adaptiveEnabled?: boolean;
  onToggleAdaptive?: () => void;
  trackerLane?: TrackerLane | null;
  loadBlueprint?: (partial: Partial<SoundEngineState>) => void;
  sleepFade?: {
    isActive: boolean;
    activeMinutes: number | null;
    remainingLabel: string | null;
    stopTrackerOnEnd: boolean;
    setStopTrackerOnEnd: (v: boolean) => void;
    start: (minutes: 15 | 30 | 45 | 60 | 90) => void;
    cancel: () => void;
    presets: readonly (15 | 30 | 45 | 60 | 90)[];
  };
}

const NOISE_OPTIONS: { id: NoiseType; label: string }[] = [
  { id: 'brown', label: 'Deep' },
  { id: 'pink', label: 'Soft' },
  { id: 'rain', label: 'Rain' },
  { id: 'wind', label: 'Wind' },
  { id: 'tide', label: 'Tide' },
  { id: 'ember', label: 'Ember' },
  { id: 'white', label: 'Bright' },
];

const NOISE_LABELS: Record<string, { en: string; my: string }> = {
  brown: { en: 'Deep', my: 'နက်ရှိုင်း' },
  pink: { en: 'Soft', my: 'နူးညံ့' },
  rain: { en: 'Rain', my: 'မိုးသံ' },
  wind: { en: 'Wind', my: 'လေသံ' },
  tide: { en: 'Tide', my: 'ဒီရေ' },
  ember: { en: 'Ember', my: 'မီးသွေး' },
  white: { en: 'Bright', my: 'ကြည်လင်' },
};

const BEAT_PRESETS = [
  { label: 'Slow', freq: 0.5 },
  { label: 'Deep', freq: 2.5 },
  { label: 'Dream', freq: 6.0 },
  { label: 'Earth', freq: 7.83 },
  { label: 'Calm', freq: 10.0 },
  { label: 'Alert', freq: 16.0 },
  { label: 'Bright', freq: 40.0 },
];

const BEAT_LABELS: Record<string, { en: string; my: string }> = {
  Slow: { en: 'Slow', my: 'နှေး' },
  Deep: { en: 'Deep', my: 'နက်ရှိုင်း' },
  Dream: { en: 'Dream', my: 'အိပ်မက်' },
  Earth: { en: 'Earth', my: 'မြေ' },
  Calm: { en: 'Calm', my: 'ငြိမ်သက်' },
  Alert: { en: 'Alert', my: 'နိုးကြား' },
  Bright: { en: 'Bright', my: 'ကြည်လင်' },
};

const CARRIER_PRESETS = [
  { label: '72 Hz', freq: 72 },
  { label: '108 Hz', freq: 108 },
  { label: '180 Hz', freq: 180 },
  { label: '432 Hz', freq: 432 },
  { label: '528 Hz', freq: 528 },
];

const GRANULAR_TEXTURE_SLOTS: { id: GranularTextureType; name: string }[] = [
  { id: 'sub_abyss', name: 'Low drone' },
  { id: 'bamboo_water', name: 'Water' },
  { id: 'crystal_shimmer', name: 'Shimmer' },
  { id: 'forest_canopy', name: 'Canopy' },
];

const TEXTURE_LABELS: Record<string, { en: string; my: string }> = {
  sub_abyss: { en: 'Low drone', my: 'ဒရုန်းသံ' },
  bamboo_water: { en: 'Water', my: 'ရေစီးသံ' },
  crystal_shimmer: { en: 'Shimmer', my: 'လင်းလက်သံ' },
  forest_canopy: { en: 'Canopy', my: 'သစ်တောသံ' },
};

function MixerRow({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 py-4 border-b border-black/8 dark:border-white/8 last:border-0">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-black dark:text-white">{label}</span>
        {value != null && <span className="text-sm tabular-nums text-zinc-500">{value}</span>}
      </div>
      {children}
    </div>
  );
}

function ChipRow({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap gap-1.5">{children}</div>;
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`tap-target px-3 text-sm border transition-colors ${
        active
          ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
          : 'bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30'
      }`}
    >
      {children}
    </button>
  );
}

export function AudioMixerDrawer({
  isOpen,
  onClose,
  state,
  engine,
  setMasterVolume,
  toggleMute,
  setBinauralVolume,
  setBinauralBeatFreq,
  setBinauralCarrierFreq,
  setEntrainmentType,
  setGranularTexture,
  isRecording = false,
  recordingSeconds = 0,
  startRecording,
  stopRecording,
  downloadMix,
  setNoiseVolume,
  setNoiseType,
  setDroneVolume,
  setFilterCutoff,
  setGranularVolume,
  setGranularGrainSize,
  setGranularDensity,
  setGranularPitchJitter,
  toggleSpatialDrift,
  setSpatialFieldWidth,
  adaptiveEnabled,
  onToggleAdaptive,
  trackerLane,
  sleepFade,
  toggleAmbientNature,
  setAmbientNature,
  setAmbientNatureVolume,
  loadBlueprint,
}: AudioMixerDrawerProps) {
  const { t, isBurmese } = useLanguage();
  const [activeTab, setActiveTab] = useState<'sound' | 'space' | 'record'>('sound');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [copiedBlueprint, setCopiedBlueprint] = useState(false);
  const [copiedMixLink, setCopiedMixLink] = useState(false);
  const [copiedSceneLink, setCopiedSceneLink] = useState(false);
  const [importJsonText, setImportJsonText] = useState('');
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState(false);
  const [diagnostics, setDiagnostics] = useState<AudioDiagnosticData | null>(null);
  const [lastRecordedBlob, setLastRecordedBlob] = useState<Blob | null>(null);

  useEffect(() => {
    if (!isOpen || !engine) return;
    const interval = setInterval(() => {
      setDiagnostics(engine.getDiagnostics());
    }, 400);
    return () => clearInterval(interval);
  }, [isOpen, engine]);

  const circadianRecommendation = getCircadianSmartPreset();

  const handleCopyBlueprint = () => {
    const blueprint = exportPresetAsBlueprint(state, `Aura mix · ${state.mode}`);
    navigator.clipboard.writeText(JSON.stringify(blueprint, null, 2)).then(() => {
      setCopiedBlueprint(true);
      setTimeout(() => setCopiedBlueprint(false), 2000);
    });
  };

  const handleCopyMixLink = async () => {
    const ok = await copyMixShareLink(state);
    if (ok) {
      setCopiedMixLink(true);
      setTimeout(() => setCopiedMixLink(false), 2000);
    }
  };

  const handleCopySceneLink = async () => {
    const laneLabel =
      trackerLane === 'working'
        ? t.tracker.working
        : trackerLane === 'personal'
          ? t.tracker.personal
          : undefined;
    const ok = await copySceneShareLink(state, trackerLane ?? undefined, {
      modeLabel: t.modes[state.mode]?.name ?? state.mode,
      laneLabel,
    });
    if (ok) {
      setCopiedSceneLink(true);
      setTimeout(() => setCopiedSceneLink(false), 1800);
    }
  };

  const handleApplyBlueprint = () => {
    try {
      setImportError(null);
      const parsed = JSON.parse(importJsonText);
      const extracted = parseBlueprintToState(parsed);
      if (!extracted) {
        setImportError(isBurmese ? 'ဖော်မတ် မမှန်ပါ' : 'That mix file could not be read.');
        return;
      }
      loadBlueprint?.(extracted);
      setImportSuccess(true);
      setTimeout(() => {
        setImportSuccess(false);
        setImportJsonText('');
      }, 1500);
    } catch {
      setImportError(isBurmese ? 'စာသား ဖတ်မရပါ' : 'Could not parse that text.');
    }
  };

  const handleToggleRecord = async () => {
    if (isRecording) {
      if (stopRecording) {
        const blob = await stopRecording();
        if (blob) {
          setLastRecordedBlob(blob);
          setActiveTab('record');
        }
      }
    } else if (startRecording?.()) {
      setActiveTab('record');
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const helpLine =
    activeTab === 'sound' ? t.mixer.helpSound : activeTab === 'space' ? t.mixer.helpSpace : t.mixer.helpRecord;

  const tabs: { id: 'sound' | 'space' | 'record'; label: string }[] = [
    { id: 'sound', label: t.mixer.panelSound },
    { id: 'space', label: t.mixer.panelSpace },
    { id: 'record', label: t.mixer.panelRecord },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/70 dark:bg-black/80">
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            {...overlaySheet}
            id="audio-mixer-panel"
            className="relative w-full max-w-2xl md:max-w-3xl max-h-[90vh] max-h-[90dvh] overflow-y-auto bg-white dark:bg-[#070709] border-t sm:border border-black/10 dark:border-white/15 p-5 sm:p-7 md:p-8 shadow-2xl text-[#0a0a0a] dark:text-white z-10 rounded-t-2xl sm:rounded-none"
          >
            <div className="w-12 h-1 bg-zinc-300 dark:bg-zinc-700 mx-auto mb-4 sm:hidden rounded-full" />

            <div className="flex items-start justify-between gap-3 pb-4 border-b border-black/10 dark:border-white/10">
              <div>
                <h2 className="text-lg font-semibold text-black dark:text-white">{t.mixer.title}</h2>
                <p className="text-sm text-zinc-500 mt-0.5">{t.mixer.subtitle}</p>
              </div>
              <button
                onClick={onClose}
                className="tap-target p-2 bg-zinc-100 dark:bg-black hover:bg-zinc-200 dark:hover:bg-zinc-900 border border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400 inline-flex items-center justify-center"
                aria-label={t.common.close}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-1 mt-4 p-1 bg-zinc-100 dark:bg-black border border-black/10 dark:border-white/10">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 tap-target px-3 text-sm inline-flex items-center justify-center gap-1.5 ${
                    activeTab === tab.id
                      ? 'bg-black text-white dark:bg-zinc-800 dark:text-white font-medium'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  {tab.id === 'sound' && <Sliders className="w-3.5 h-3.5" />}
                  {tab.id === 'space' && <Layers className="w-3.5 h-3.5" />}
                  {tab.id === 'record' && <Disc3 className={`w-3.5 h-3.5 ${isRecording ? 'text-rose-500' : ''}`} />}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
            <p className="text-sm text-zinc-500 mt-3">{helpLine}</p>

            {activeTab === 'sound' && (
              <div className="mt-2">
                <div className="mb-3 flex flex-col gap-2 pb-3 border-b border-black/8 dark:border-white/8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-black dark:text-white">{t.mixer.copyMixLink}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {isBurmese ? 'လက်ရှိ ရောစပ်မှု လင့်ခ်ကို ကူးယူပါ' : 'Share the current mix as a link'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyMixLink}
                      className={`tap-target px-4 text-sm font-semibold inline-flex items-center gap-2 border shrink-0 ${
                        copiedMixLink
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                      }`}
                    >
                      {copiedMixLink ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
                      {copiedMixLink ? t.mixer.mixLinkCopied : t.mixer.copyMixLink}
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-black dark:text-white">{t.mixer.copySceneLink}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {isBurmese ? 'အသံပုံစံနှင့် ရောစပ်မှု မြင်ကွင်း' : 'Mode + mix blueprint (+ tracker lane)'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopySceneLink}
                      className={`tap-target px-4 text-sm font-semibold inline-flex items-center gap-2 border shrink-0 ${
                        copiedSceneLink
                          ? 'bg-emerald-600/90 text-white border-emerald-600'
                          : 'bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 border-black/15 dark:border-white/15'
                      }`}
                    >
                      {copiedSceneLink ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
                      {copiedSceneLink ? t.mixer.sceneLinkCopied : t.mixer.copySceneLink}
                    </button>
                  </div>
                </div>
                <MixerRow
                  label={t.mixer.masterGain}
                  value={state.isMuted ? t.mixer.muted : `${Math.round(state.masterVolume * 100)}%`}
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={toggleMute}
                      className={`tap-target px-4 text-sm font-medium border inline-flex items-center gap-2 ${
                        state.isMuted
                          ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-black/15 dark:border-white/15'
                          : 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                      }`}
                    >
                      {state.isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      <span>{state.isMuted ? t.mixer.muted : t.mixer.live}</span>
                    </button>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={state.masterVolume}
                      disabled={state.isMuted}
                      onChange={e => setMasterVolume(parseFloat(e.target.value))}
                      className="flex-1 cursor-pointer"
                      aria-label={t.mixer.masterGain}
                    />
                  </div>
                  {state.isDucked && (
                    <p className="text-sm text-zinc-500">{t.mixer.ducked}</p>
                  )}
                </MixerRow>

                <MixerRow label={t.mixer.binauralBeat}>
                  <ChipRow>
                    <Chip
                      active={(state.entrainmentType ?? 'binaural') === 'binaural'}
                      onClick={() => setEntrainmentType?.('binaural')}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Headphones className="w-3.5 h-3.5" />
                        {t.mixer.headphones}
                      </span>
                    </Chip>
                    <Chip
                      active={state.entrainmentType === 'isochronic'}
                      onClick={() => setEntrainmentType?.('isochronic')}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Speaker className="w-3.5 h-3.5" />
                        {t.mixer.speakers}
                      </span>
                    </Chip>
                  </ChipRow>
                </MixerRow>

                <MixerRow label={t.mixer.beatRate} value={`${state.binauralBeatFreq.toFixed(1)} Hz`}>
                  <input
                    type="range"
                    min="0.2"
                    max="45"
                    step="0.05"
                    value={state.binauralBeatFreq}
                    onChange={e => setBinauralBeatFreq(parseFloat(e.target.value))}
                    className="w-full cursor-pointer"
                    aria-label={t.mixer.beatRate}
                  />
                  <ChipRow>
                    {BEAT_PRESETS.map(b => (
                      <Chip
                        key={b.freq}
                        active={Math.abs(state.binauralBeatFreq - b.freq) < 0.1}
                        onClick={() => setBinauralBeatFreq(b.freq)}
                      >
                        {isBurmese ? (BEAT_LABELS[b.label]?.my ?? b.label) : b.label}
                      </Chip>
                    ))}
                  </ChipRow>
                </MixerRow>

                <MixerRow label={t.mixer.carrierFreq} value={`${Math.round(state.binauralCarrierFreq)} Hz`}>
                  <input
                    type="range"
                    min="30"
                    max="600"
                    step="1"
                    value={state.binauralCarrierFreq}
                    onChange={e => setBinauralCarrierFreq(parseFloat(e.target.value))}
                    className="w-full cursor-pointer"
                    aria-label={t.mixer.carrierFreq}
                  />
                  <ChipRow>
                    {CARRIER_PRESETS.map(c => (
                      <Chip
                        key={c.freq}
                        active={Math.abs(state.binauralCarrierFreq - c.freq) < 1}
                        onClick={() => setBinauralCarrierFreq(c.freq)}
                      >
                        {c.label}
                      </Chip>
                    ))}
                  </ChipRow>
                </MixerRow>

                <MixerRow label={t.mixer.binauralVolume} value={`${Math.round(state.binauralVolume * 100)}%`}>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={state.binauralVolume}
                    onChange={e => setBinauralVolume(parseFloat(e.target.value))}
                    className="w-full cursor-pointer"
                    aria-label={t.mixer.binauralVolume}
                  />
                </MixerRow>

                <MixerRow label={t.mixer.proceduralNoise} value={`${Math.round(state.noiseVolume * 100)}%`}>
                  <ChipRow>
                    {NOISE_OPTIONS.map(opt => (
                      <Chip key={opt.id} active={state.noiseType === opt.id} onClick={() => setNoiseType(opt.id)}>
                        {isBurmese ? (NOISE_LABELS[opt.id]?.my ?? opt.label) : opt.label}
                      </Chip>
                    ))}
                  </ChipRow>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={state.noiseVolume}
                    onChange={e => setNoiseVolume(parseFloat(e.target.value))}
                    className="w-full cursor-pointer"
                    aria-label={t.mixer.noiseVolume}
                  />
                </MixerRow>

                <MixerRow label={t.mixer.harmonicDrone} value={`${Math.round(state.droneVolume * 100)}%`}>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={state.droneVolume}
                    onChange={e => setDroneVolume(parseFloat(e.target.value))}
                    className="w-full cursor-pointer"
                    aria-label={t.mixer.droneVolume}
                  />
                </MixerRow>

                <MixerRow label={t.mixer.filterCutoff} value={`${Math.round(state.filterCutoff)} Hz`}>
                  <input
                    type="range"
                    min="100"
                    max="4000"
                    step="10"
                    value={state.filterCutoff}
                    onChange={e => setFilterCutoff(parseFloat(e.target.value))}
                    className="w-full cursor-pointer"
                    aria-label={t.mixer.filterCutoff}
                  />
                </MixerRow>
              </div>
            )}

            {activeTab === 'space' && (
              <div className="mt-2">
                <MixerRow label={t.mixer.spatialDrift}>
                  <button
                    onClick={() => toggleSpatialDrift?.()}
                    className={`tap-target px-4 text-sm font-medium border self-start ${
                      state.spatialDrift
                        ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                        : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-black/15 dark:border-white/15'
                    }`}
                  >
                    {state.spatialDrift ? t.common.active : t.common.locked}
                  </button>
                </MixerRow>

                <MixerRow
                  label={t.mixer.fieldWidth}
                  value={`${Math.round((state.spatialFieldWidth ?? 0.5) * 100)}%`}
                >
                  <p className="text-xs text-zinc-500 -mt-1 mb-1">{t.mixer.fieldWidthHint}</p>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={state.spatialFieldWidth ?? 0.5}
                    onChange={e => setSpatialFieldWidth?.(parseFloat(e.target.value))}
                    className="w-full cursor-pointer"
                    aria-label={t.mixer.fieldWidth}
                  />
                </MixerRow>

                <MixerRow label={t.mixer.adaptive}>
                  <button
                    type="button"
                    onClick={() => onToggleAdaptive?.()}
                    className={`tap-target px-4 text-sm font-medium border self-start ${
                      adaptiveEnabled
                        ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                        : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-black/15 dark:border-white/15'
                    }`}
                  >
                    {adaptiveEnabled ? t.chrome.adaptiveOn : t.chrome.adaptiveOff}
                  </button>
                  <p className="text-xs text-zinc-500 mt-1">{t.mixer.adaptiveHint}</p>
                </MixerRow>

                {sleepFade && (
                  <MixerRow
                    label={t.mixer.fadeTimer}
                    value={sleepFade.remainingLabel ?? undefined}
                  >
                    <p className="text-xs text-zinc-500 -mt-1 mb-2">{t.mixer.fadeTimerHint}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {sleepFade.presets.map(mins => (
                        <button
                          key={mins}
                          type="button"
                          onClick={() => sleepFade.start(mins)}
                          className={`tap-target px-3 text-sm border ${
                            sleepFade.activeMinutes === mins
                              ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                              : 'bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-black/10 dark:border-white/10'
                          }`}
                        >
                          {mins}m
                        </button>
                      ))}
                      {sleepFade.isActive && (
                        <button
                          type="button"
                          onClick={() => sleepFade.cancel()}
                          className="tap-target px-3 text-sm border border-black/10 dark:border-white/10 text-zinc-500"
                        >
                          {t.chrome.fadeTimerCancel}
                        </button>
                      )}
                    </div>
                    <label className="mt-2 flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                      <input
                        type="checkbox"
                        checked={sleepFade.stopTrackerOnEnd}
                        onChange={e => sleepFade.setStopTrackerOnEnd(e.target.checked)}
                      />
                      {t.mixer.fadeTimerStopTracker}
                    </label>
                  </MixerRow>
                )}

                <MixerRow
                  label={t.mixer.ambientNature}
                  value={`${Math.round((state.ambientNatureVolume ?? 0.35) * 100)}%`}
                >
                  <button
                    onClick={() => {
                      if (toggleAmbientNature) toggleAmbientNature();
                      else setAmbientNature?.(!state.ambientNatureEnabled);
                    }}
                    className={`tap-target px-4 text-sm font-medium border inline-flex items-center gap-2 self-start ${
                      state.ambientNatureEnabled
                        ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                        : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-black/15 dark:border-white/15'
                    }`}
                  >
                    <Leaf className="w-4 h-4" />
                    {state.ambientNatureEnabled ? t.mixer.natureOn : t.mixer.natureOff}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={state.ambientNatureVolume ?? 0.35}
                    onChange={e => setAmbientNatureVolume?.(parseFloat(e.target.value))}
                    className="w-full cursor-pointer"
                    aria-label={t.mixer.ambientNatureVolume}
                  />
                </MixerRow>

                <MixerRow
                  label={t.mixer.texture}
                  value={`${Math.round((state.granularVolume ?? 0.55) * 100)}%`}
                >
                  <ChipRow>
                    {GRANULAR_TEXTURE_SLOTS.map(slot => (
                      <Chip
                        key={slot.id}
                        active={(state.granularTexture ?? 'sub_abyss') === slot.id}
                        onClick={() => setGranularTexture?.(slot.id)}
                      >
                        {isBurmese ? (TEXTURE_LABELS[slot.id]?.my ?? slot.name) : slot.name}
                      </Chip>
                    ))}
                  </ChipRow>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={state.granularVolume ?? 0.55}
                    onChange={e => setGranularVolume?.(parseFloat(e.target.value))}
                    className="w-full cursor-pointer"
                    aria-label={t.mixer.granularVolume}
                  />
                </MixerRow>

                <MixerRow label={t.mixer.bells}>
                  <ChipRow>
                    <Chip active={false} onClick={() => engine?.playStepTransitionChime('zen_rin')}>
                      Rin
                    </Chip>
                    <Chip active={false} onClick={() => engine?.playStepTransitionChime('burmese_kyeezee')}>
                      Kyeezee
                    </Chip>
                    <Chip active={false} onClick={() => engine?.playSingingBowl(432, 5.5)}>
                      432 Hz
                    </Chip>
                    <Chip active={false} onClick={() => engine?.playTibetanChime(528, 4.5)}>
                      528 Hz
                    </Chip>
                  </ChipRow>
                </MixerRow>

                <div className="py-3">
                  <button
                    type="button"
                    onClick={() => setShowAdvanced(v => !v)}
                    className="tap-target px-0 text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white inline-flex items-center gap-1.5"
                    aria-expanded={showAdvanced}
                  >
                    <ChevronDown className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
                    {t.mixer.advanced}
                  </button>
                  {showAdvanced && (
                    <div className="mt-1">
                      <MixerRow
                        label={t.mixer.grainSize}
                        value={`${Math.round((state.granularGrainSize ?? 0.22) * 1000)} ms`}
                      >
                        <input
                          type="range"
                          min="0.05"
                          max="0.50"
                          step="0.01"
                          value={state.granularGrainSize ?? 0.22}
                          onChange={e => setGranularGrainSize?.(parseFloat(e.target.value))}
                          className="w-full cursor-pointer"
                          aria-label={t.mixer.grainSize}
                        />
                      </MixerRow>
                      <MixerRow
                        label={t.mixer.density}
                        value={`${Math.round(state.granularDensity ?? 28)}`}
                      >
                        <input
                          type="range"
                          min="5"
                          max="60"
                          step="1"
                          value={state.granularDensity ?? 28}
                          onChange={e => setGranularDensity?.(parseFloat(e.target.value))}
                          className="w-full cursor-pointer"
                          aria-label={t.mixer.density}
                        />
                      </MixerRow>
                      <MixerRow
                        label={t.mixer.pitchJitter}
                        value={`±${Math.round((state.granularPitchJitter ?? 0.15) * 100)}%`}
                      >
                        <input
                          type="range"
                          min="0"
                          max="0.40"
                          step="0.01"
                          value={state.granularPitchJitter ?? 0.15}
                          onChange={e => setGranularPitchJitter?.(parseFloat(e.target.value))}
                          className="w-full cursor-pointer"
                          aria-label={t.mixer.pitchJitter}
                        />
                      </MixerRow>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'record' && (
              <div className="mt-2 space-y-5">
                <div className="py-4 border-b border-black/8 dark:border-white/8 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium">{t.mixer.panelRecord}</span>
                    {isRecording && (
                      <span className="text-sm tabular-nums text-rose-600 dark:text-rose-400 inline-flex items-center gap-2">
                        <PlayingDot className="bg-rose-500" />
                        {t.mixer.recording} {formatTime(recordingSeconds)}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <button
                      onClick={handleToggleRecord}
                      className={`tap-target px-5 text-sm font-medium inline-flex items-center justify-center gap-2 ${
                        isRecording
                          ? 'bg-rose-600 text-white'
                          : 'bg-black text-white dark:bg-white dark:text-black'
                      }`}
                    >
                      {isRecording ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" />
                          {t.mixer.stopRecord}
                        </>
                      ) : (
                        <>
                          <Disc3 className="w-3.5 h-3.5" />
                          {t.mixer.startRecord}
                        </>
                      )}
                    </button>
                    {lastRecordedBlob && (
                      <button
                        onClick={() => downloadMix?.(lastRecordedBlob, `aura-mix-${state.mode}-${Date.now()}.webm`)}
                        className="tap-target px-5 text-sm font-medium border border-black/15 dark:border-white/15 inline-flex items-center justify-center gap-2"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {t.mixer.downloadMix}
                      </button>
                    )}
                  </div>
                </div>

                <details className="border border-black/10 dark:border-white/10 p-4">
                  <summary className="cursor-pointer text-sm font-medium">{t.mixer.presets}</summary>
                  <div className="mt-4 space-y-4">
                    <div className="space-y-2">
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        {circadianRecommendation.label}. {circadianRecommendation.reason}
                      </p>
                      <button
                        onClick={() => {
                          const cur = CURATED_ACOUSTIC_PRESETS.find(p => p.mode === circadianRecommendation.mode);
                          if (cur) {
                            loadBlueprint?.({
                              mode: cur.mode,
                              binauralVolume: cur.binauralVolume,
                              binauralCarrierFreq: cur.binauralCarrierFreq,
                              binauralBeatFreq: cur.binauralBeatFreq,
                              noiseType: cur.noiseType,
                              noiseVolume: cur.noiseVolume,
                              droneVolume: cur.droneVolume,
                              filterCutoff: cur.filterCutoff,
                              spatialDrift: cur.spatialDrift,
                            });
                          }
                        }}
                        className="tap-target px-4 text-sm font-medium bg-black text-white dark:bg-white dark:text-black"
                      >
                        {t.mixer.applyPreset}
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {CURATED_ACOUSTIC_PRESETS.map(preset => (
                        <div key={preset.id} className="p-3 border border-black/10 dark:border-white/10 space-y-2">
                          <div className="text-sm font-medium">{preset.name}</div>
                          <p className="text-sm text-zinc-500">{preset.tagline}</p>
                          <button
                            onClick={() => {
                              loadBlueprint?.({
                                mode: preset.mode,
                                binauralVolume: preset.binauralVolume,
                                binauralCarrierFreq: preset.binauralCarrierFreq,
                                binauralBeatFreq: preset.binauralBeatFreq,
                                noiseType: preset.noiseType,
                                noiseVolume: preset.noiseVolume,
                                droneVolume: preset.droneVolume,
                                filterCutoff: preset.filterCutoff,
                                spatialDrift: preset.spatialDrift,
                              });
                            }}
                            className="tap-target px-3 text-sm border border-black/10 dark:border-white/10"
                          >
                            {t.mixer.loadPreset}
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-2 pt-2 border-t border-black/8 dark:border-white/8">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={handleCopyBlueprint}
                          className="tap-target px-4 text-sm font-medium border border-black/15 dark:border-white/15 inline-flex items-center gap-1.5"
                        >
                          {copiedBlueprint ? <Check className="w-3.5 h-3.5" /> : <Upload className="w-3.5 h-3.5" />}
                          {copiedBlueprint ? t.common.done : t.mixer.exportPreset}
                        </button>
                        <button
                          type="button"
                          onClick={handleCopyMixLink}
                          className="tap-target px-4 text-sm font-medium border border-black/15 dark:border-white/15 inline-flex items-center gap-1.5"
                        >
                          {copiedMixLink ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
                          {copiedMixLink ? t.mixer.mixLinkCopied : t.mixer.copyMixLink}
                        </button>
                      </div>
                      <textarea
                        value={importJsonText}
                        onChange={e => setImportJsonText(e.target.value)}
                        placeholder={isBurmese ? 'သိမ်းဆည်းထားသော ရောစပ်မှု စာသားကို ဤနေရာတွင် ထည့်ပါ' : 'Paste a saved mix here'}
                        rows={3}
                        className="w-full p-2.5 bg-white dark:bg-zinc-950 border border-black/10 dark:border-white/10 text-sm resize-none"
                      />
                      {importError && <p className="text-sm text-rose-600">{importError}</p>}
                      {importSuccess && <p className="text-sm text-emerald-600">{t.common.done}</p>}
                      <button
                        onClick={handleApplyBlueprint}
                        disabled={!importJsonText.trim()}
                        className="tap-target px-4 text-sm font-medium bg-black text-white dark:bg-white dark:text-black disabled:opacity-30"
                      >
                        {t.mixer.importPreset}
                      </button>
                    </div>
                  </div>
                </details>

                <details className="border border-black/10 dark:border-white/10 p-4">
                  <summary className="cursor-pointer text-sm font-medium">{t.mixer.diagnostics}</summary>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-zinc-500 block">{isBurmese ? 'နမူနာနှုန်း' : 'Sample rate'}</span>
                      <strong>{diagnostics?.sampleRate ?? 44100} Hz</strong>
                    </div>
                    <div>
                      <span className="text-zinc-500 block">{isBurmese ? 'အသံလိုင်း' : 'Voices'}</span>
                      <strong>{diagnostics?.activeVoicesCount ?? 8}</strong>
                    </div>
                    <div>
                      <span className="text-zinc-500 block">{isBurmese ? 'နှောင့်နှေးမှု' : 'Latency'}</span>
                      <strong>{diagnostics?.baseLatencyMs ?? 12} ms</strong>
                    </div>
                    <div>
                      <span className="text-zinc-500 block">RMS</span>
                      <strong>{diagnostics?.rmsLevelDb ?? -34} dB</strong>
                    </div>
                  </div>
                </details>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
