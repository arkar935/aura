export type Language = 'en' | 'my';

export interface TranslationDictionary {
  app: {
    title: string;
    subtitle: string;
    tagline: string;
    description: string;
    zenTheravadaButton: string;
    zenButtonShort: string;
    treeVisualizerButton: string;
    languageToggle: string;
  };
  chrome: {
    loading: string;
    loadingHint: string;
    launch: string;
    openStudio: string;
    backHome: string;
    studioTitle: string;
    studioSubtitle: string;
    playing: string;
    standby: string;
    playSoundscape: string;
    pauseSoundscape: string;
    idleTitle: string;
    idleHint: string;
    tuneLayers: string;
    meditation: string;
    mixer: string;
    analytics: string;
    interval: string;
    weather: string;
    breath: string;
    energy: string;
    visualizer: string;
    modulesTitle: string;
    viewAll: string;
    startSession: string;
    traditions: string;
    emptyModules: string;
    tip: string;
    chime: string;
    chimeActive: string;
    day: string;
    night: string;
    moreMenu: string;
    closeMenu: string;
    navSound: string;
    navHistory: string;
    navPractice: string;
    navSystem: string;
    clockDawn: string;
    clockMorning: string;
    clockAfternoon: string;
    clockEvening: string;
    clockNight: string;
    learnMore: string;
    learnLess: string;
    cardListenTitle: string;
    cardListenBody: string;
    cardPracticeTitle: string;
    cardPracticeBody: string;
    cardMixTitle: string;
    cardMixBody: string;
    changeMode: string;
    mode: string;
    groupSit: string;
    groupLook: string;
    groupSession: string;
    groupDevice: string;
    installAura: string;
    installIosHint: string;
    installDismiss: string;
    continueSession: string;
    continueHint: string;
    stayingAwake: string;
    /** iOS: honest note about app-switch / lock audio limits */
    backgroundAudioHint: string;
  };
  common: {
    play: string;
    pause: string;
    pressSpace: string;
    pressSpaceToPause: string;
    pressSpaceToSynthesize: string;
    masterVolume: string;
    mute: string;
    unmute: string;
    fullscreen: string;
    exitFullscreen: string;
    mixer: string;
    circadian: string;
    shortcuts: string;
    close: string;
    reset: string;
    done: string;
    settings: string;
    practice: string;
    study: string;
    autoAdvance: string;
    soundChimes: string;
    step: string;
    of: string;
    seconds: string;
    minutes: string;
    totalTime: string;
    nextStep: string;
    prevStep: string;
    complete: string;
    active: string;
    locked: string;
    apply: string;
    cancel: string;
  };
  modes: {
    focus: {
      name: string;
      subtitle: string;
      tagline: string;
      beatType: string;
    };
    relax: {
      name: string;
      subtitle: string;
      tagline: string;
      beatType: string;
    };
    sleep: {
      name: string;
      subtitle: string;
      tagline: string;
      beatType: string;
    };
    flow: {
      name: string;
      subtitle: string;
      tagline: string;
      beatType: string;
    };
    abyss: {
      name: string;
      subtitle: string;
      tagline: string;
      beatType: string;
    };
  };
  visualizer: {
    title: string;
    modes: {
      bodhi_tree: string;
      lissajous: string;
      harmonic_rings: string;
      particle_flow: string;
      nebula_pulse: string;
    };
    weatherTexture: string;
    weatherModes: {
      none: string;
      rain: string;
      thunder: string;
    };
    cameraOrbitHint: string;
    resetCamera: string;
    toggleAutoRotate: string;
    breathingGuide: string;
    inhale: string;
    hold: string;
    exhale: string;
    rest: string;
  };
  treeProgression: {
    title: string;
    badge: string;
    stageLabel: string;
    levelUp: string;
    levelUpDesc: string;
    totalSessions: string;
    totalMinutes: string;
    bodhiLeaves: string;
    currentStage: string;
    nextStageAt: string;
    addSessionDemo: string;
    resetProgress: string;
    stages: Array<{
      stage: number;
      title: string;
      desc: string;
      traditionQuote: string;
    }>;
  };
  circadian: {
    title: string;
    subtitle: string;
    energyLevel: string;
    trend: string;
    rising: string;
    peak: string;
    windingDown: string;
    restorative: string;
    wakeSchedule: string;
    bedSchedule: string;
    biologicalClock: string;
    energy: string;
    nextPhase: string;
    recommendedMode: string;
    personalizeSchedule: string;
    circadianWave: string;
    wakeTime: string;
    bedTime: string;
    phases: {
      morningAscent: { name: string; desc: string };
      solarPeak: { name: string; desc: string };
      twilightTransition: { name: string; desc: string };
      nocturnalRestoration: { name: string; desc: string };
    };
  };
  mixer: {
    title: string;
    subtitle: string;
    masterGain: string;
    binauralBeat: string;
    carrierFreq: string;
    binauralVolume: string;
    proceduralNoise: string;
    noiseVolume: string;
    harmonicDrone: string;
    droneVolume: string;
    filterCutoff: string;
    ambientNature: string;
    ambientNatureDesc: string;
    ambientNatureVolume: string;
    granularEngine: string;
    granularVolume: string;
    grainSize: string;
    density: string;
    pitchJitter: string;
    panelSound: string;
    panelSpace: string;
    panelRecord: string;
    spatialDrift: string;
    presets: string;
    diagnostics: string;
    helpSound: string;
    helpSpace: string;
    helpRecord: string;
    live: string;
    muted: string;
    advanced: string;
    headphones: string;
    speakers: string;
    texture: string;
    beatRate: string;
    natureOn: string;
    natureOff: string;
    recording: string;
    startRecord: string;
    stopRecord: string;
    downloadMix: string;
    bells: string;
    ducked: string;
    applyPreset: string;
    loadPreset: string;
    exportPreset: string;
    importPreset: string;
    copyMixLink: string;
    mixLinkCopied: string;
  };
  shortcuts: {
    title: string;
    subtitle: string;
    list: Array<{
      key: string;
      desc: string;
    }>;
  };
  focusInterval: {
    title: string;
    subtitle: string;
    workPhase: string;
    restPhase: string;
    workDuration: string;
    restDuration: string;
    targetCycles: string;
    infiniteCycles: string;
    autoAdvance: string;
    transitionChime: string;
    start: string;
    resume: string;
    pause: string;
    skip: string;
    reset: string;
    stop: string;
    customizeRatio: string;
    ratioBalance: string;
    activeCycle: string;
    pomodoro25_5: string;
    ultradian50_10: string;
    sprint45_15: string;
    micro20_5: string;
  };
  meditation: {
    headerTitle: string;
    headerSubtitle: string;
    practiceTab: string;
    studyTab: string;
    startFiveMin: string;
    sitFiveHint: string;
    beforeSit: string;
    sitStarted: string;
    remaining: string;
    sessionLength: string;
    bowl: string;
    openSit: string;
    chimesOn: string;
    chimesOff: string;
    zenTradition: string;
    myanmarTradition: string;
    comparativeBridge: string;
    zenPillar: string;
    myanmarPillar: string;
    breathingRhythm: string;
    closeModal: string;
    voiceGuide: string;
    voiceVolume: string;
    voiceOn: string;
    voiceOff: string;
    voiceSpeaking: string;
    voiceReady: string;
    replayInstruction: string;
    styleInk: string;
    styleBlueprint: string;
    progressionRoadmap: string;
    milestonesFive: string;
    studySubtabs?: {
      modules: string;
      philosophyMatrix: string;
      glossary: string;
      progression: string;
      journal: string;
      analytics: string;
    };
    studyChrome?: {
      lineageOrigin: string;
      philosophicalPremise: string;
      canonicalBasis: string;
      practicalMethodology: string;
      philosophicalAim: string;
      epistemologicalSynthesis: string;
      convergentInsights: string;
      divergentNuances: string;
      scholarlyNote: string;
      keyTermsPlate: string;
      practiceStepsPlate: string;
      stepPace: string;
      stepDuration: string;
      moduleOverview: string;
      canonicalQuotes: string;
      returnToPractice: string;
      subtabsAriaLabel: string;
      moduleSelector: string;
    };
    philosophyGuide: {
      coreEssence: {
        title: string;
        zen: {
          tradition: string;
          tag: string;
          summary: string;
        };
        theravada: {
          tradition: string;
          tag: string;
          summary: string;
        };
      };
      techniqueMatrix: {
        title: string;
        subtitle: string;
        items: Array<{
          dimension: string;
          zen: string;
          theravada: string;
        }>;
      };
      glossary: {
        title: string;
        subtitle: string;
        zenTitle: string;
        theravadaTitle: string;
        zen: Array<{
          term: string;
          script: string;
          label: string;
          definition: string;
        }>;
        theravada: Array<{
          term: string;
          script: string;
          label: string;
          definition: string;
        }>;
      };
      progression: {
        title: string;
        subtitle: string;
        zen: {
          lineage: string;
          steps: Array<{
            step: string;
            name: string;
            description: string;
            experience?: string;
            pitfalls?: string;
            antidotes?: string;
            audioRec?: string;
            dailyChallenge?: string;
          }>;
        };
        theravada: {
          lineage: string;
          steps: Array<{
            step: string;
            name: string;
            description: string;
            experience?: string;
            pitfalls?: string;
            antidotes?: string;
            audioRec?: string;
            dailyChallenge?: string;
          }>;
        };
      };
    };
    modules: Array<{
      id: string;
      number: number;
      title: string;
      subtitle: string;
      practiceSteps?: Array<{
        id: string;
        title: string;
        instruction: string;
        subtext: string;
        traditionLabel: string;
      }>;
      zenPerspective: {
        tradition: string;
        title: string;
        keyConcept: string;
        description: string;
        scripture: string;
      };
      myanmarPerspective: {
        tradition: string;
        title: string;
        keyConcept: string;
        description: string;
        scripture: string;
      };
      comparativeAnalysis: {
        title: string;
        coreSynthesis: string;
        differences: string[];
        sharedTruth: string;
      };
    }>;
  };
}
