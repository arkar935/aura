import { MeditationModule } from './types';

// Note: StudySection (studyData) deep essays remain English-only by design.
// Module titles, subtitles, practice steps, and comparative summaries are localized via lib/i18n/dictionaries.ts.

export const MEDITATION_MODULES: MeditationModule[] = [
  {
    id: 'module-breath',
    number: 1,
    title: 'The Breath: Zazen vs. Anāpānasati',
    subtitle: 'Shikantaza Open Field vs. Myanmar Mahāsi Abdominal Noting',
    description:
      'A deep comparative journey exploring the structural contrast between Zen’s non-dual "just sitting" (Shikantaza) and Myanmar Theravada’s rigorous phenomenological breath noting (Mahāsi Vipassanā & Anāpānasati).',
    estimatedMinutes: 12,
    zenFocus: 'Shikantaza (只管打坐) — Non-objective breath as the breathing of the cosmos',
    theravadaFocus: 'Anāpānasati & Mahāsi Noting (အာနာပါန / မဟာစည် မှတ်နည်း) — Direct noting of the rising/falling of the abdomen',
    chimeStyle: 'zen_rin',
    recommendedBinauralFreq: 8.5, // 8.5 Hz Alpha for calm relaxed focus
    studyData: {
      title: 'Phenomenology of the Breath: Shikantaza vs. Mahāsi Noting',
      subtitle: 'The Non-Dual Horizon of Dōgen vs. The Analytical Precision of the Mahāsatipaṭṭhāna Sutta',
      overview:
        'The breath is a foundational doorway in both traditions, yet approached with distinct orientations. Sōtō Zen meets the breath not as an object to be monitored by a separate watcher, but as the natural expression of seated presence. Myanmar Theravada attends to the breath as tactile movement of the wind element (vāyo-dhātu), quietly noted to discern impermanence and release self-grasping.',
      zenPerspective: {
        traditionName: 'Sōtō Zen / Chan Buddhism',
        lineageOrigin: 'Eihei Dōgen (1200–1253 CE), Master Hongzhi Zhengjue, Master Baizhang Huaihai',
        coreConcept: 'Shikantaza (只管打坐) & Shinjin Datsuraku (身心脱落 — Dropping Body and Mind)',
        canonicalBasis: 'Fukanzazengi (Universal Guide to Zazen), Shōbōgenzō (Treasury of the True Dharma Eye), Sandōkai',
        practicalMethod:
          'Sit in upright stillness. Neither count the breath nor force attention on a single spot. Let the breath settle naturally. When thoughts arise, neither follow them nor turn them away. Awareness remains open and ungrasping. Zazen is not a means to acquire a future state; sitting itself is the actualization of realization (shushō-ittō).',
        philosophicalAim:
          'Realization of non-duality and original wholeness. The divide between a meditator and an observed breath dissolves into undivided sitting.',
        primaryKeyTerms: [
          {
            term: 'Shikantaza',
            script: '只管打坐',
            transliteration: 'Shikan-taza',
            definition: 'Nothing but precisely sitting; objectless, open seated meditation.',
          },
          {
            term: 'Shinjin Datsuraku',
            script: '身心脱落',
            transliteration: 'Shinjin datsuraku',
            definition: 'The casting off of body and mind; release from self-grasping.',
          },
          {
            term: 'Hishiryō',
            script: '非思量',
            transliteration: 'Hi-shiryō',
            definition: 'Beyond thinking and not-thinking; clear awareness unfixated on thoughts.',
          },
        ],
        quotes: [
          {
            author: 'Eihei Dōgen Zenji',
            source: 'Fukanzazengi (1227 CE)',
            text: 'The zazen I speak of is not learning meditation. It is simply the dharma-gate of joyful ease, the practice-realization of totally culminated enlightenment.',
          },
          {
            author: 'Shunryu Suzuki Roshi',
            source: 'Zen Mind, Beginner’s Mind',
            text: 'When you do something, you should burn yourself completely, like a good bonfire, leaving no trace of yourself. What we call "I" is just a swinging door which moves when we inhale and when we exhale.',
          },
        ],
      },
      theravadaPerspective: {
        traditionName: 'Myanmar Theravada (Mahāsi Vipassanā Lineage)',
        lineageOrigin: 'Venerable Mahāsi Sayadaw (U Sobhana, 1904–1982), Mingun Sayadaw, Ledi Sayadaw (1846–1923)',
        coreConcept: 'Anāpānasati (Mindfulness of Breathing) & Nāmakaraṇa (Mental Noting of Vayo-dhātu)',
        canonicalBasis: 'Mahāsatipaṭṭhāna Sutta (Dīgha Nikāya 22), Anāpānasati Sutta (Majjhima Nikāya 118), Visuddhimagga',
        practicalMethod:
          'Anchor attention on the rise and fall of the abdomen with each breath. Mentally note “rising” through the duration of expansion, and “falling” through contraction. When a distinct sensation, sound, or thought appears, notice it briefly with a silent label (such as “touching” or “thinking”), then return directly to the rise and fall.',
        philosophicalAim:
          'Cultivation of momentary concentration (khaṇika samādhi) to discern the five aggregates and directly recognize the marks of impermanence, unsatisfactoriness, and non-self (anicca, dukkha, anattā).',
        primaryKeyTerms: [
          {
            term: 'Anāpānasati',
            script: 'အာနာပါနဿတိ',
            transliteration: 'Ānāpānasati',
            definition: 'Mindfulness of breathing; direct observation of the in-and-out breath.',
          },
          {
            term: 'Vayo-dhātu',
            script: 'ဝါယောဓာတ်',
            transliteration: 'Vāyo-dhātu',
            definition: 'The wind element; physical sensations of pressure, motion, tension, and release.',
          },
          {
            term: 'Sammasana-ñāṇa',
            script: 'သမ္မသနဉာဏ်',
            transliteration: 'Sammasana-ñāṇa',
            definition: 'Knowledge of comprehension; clear discernment of the rising and passing of phenomena.',
          },
        ],
        quotes: [
          {
            author: 'Mahāsi Sayadaw',
            source: 'Practical Vipassanā Meditative Exercises',
            text: 'Begin by observing the rising and falling movements of the abdomen. The words "rising" and "falling" should not be spoken by mouth, but mentally noted. The observation must coincide with the actual occurrence of the sensation.',
          },
          {
            author: 'Ledi Sayadaw',
            source: 'The Manuals of Dhamma',
            text: 'When mindfulness is established at the touch of the breath, the mind becomes calm and sharp like a razor, capable of dissecting the ultimate realities of matter (rūpa) and mind (nāma).',
          },
        ],
      },
      comparativeSynthesis: {
        epistemologicalComparison:
          'Where Myanmar Theravada attends to the discrete arrival and passing of sensations through silent noting, Sōtō Zen rests in the undivided field before subject and object separate.',
        convergentInsights: [
          'Both set aside intellectual rumination in favor of direct experience in the present moment.',
          'Both recognize that no independent self directs or owns the breath.',
          'Both cultivate equanimity (upekkhā) toward pleasant, unpleasant, and neutral bodily sensations.',
        ],
        divergentNuances: [
          'Anchor vs. Field: The Mahāsi approach begins with a specific physical anchor (the abdominal movement); Sōtō Zen opens to the whole bodily and environmental field.',
          'Silent Labeling vs. Wordless Presence: Mahāsi practice uses light mental noting (“rising”, “falling”) to steady attention; Zen rests without secondary verbalization.',
          'Progressive Stages vs. Immediate Wholeness: Theravada maps progressive stages of insight; Zen emphasizes that each seated breath is already complete.',
        ],
        scholarlyNote:
          'Many practitioners find that gentle breath noting quiets mental turbulence, providing a steady foundation for open, objectless awareness.',
      },
    },
    practiceSteps: [
      {
        id: 'step-1-1',
        stepNumber: 1,
        title: 'Find Your Seat',
        tradition: 'comparative',
        traditionLabel: 'Foundational Posture (Āsana / Zazen)',
        instruction:
          'Sit evenly on the cushion or chair. Lengthen the spine and let the shoulders soften.',
        subtext:
          'Upright posture is shared ground in both Fukanzazengi and the Visuddhimagga.',
        durationSeconds: 45,
        breathingPace: 'natural',
        keyConcept: 'Kāya-Ujukatā (Spinal Rectitude)',
        paliOrJapaneseTerm: {
          term: 'Kāyaujukatā',
          script: 'ကာယုဇုကတာ',
          definition: 'Rectitude of the bodily posture, creating unobstructed energetic flow.',
        },
      },
      {
        id: 'step-1-2',
        stepNumber: 2,
        title: 'Three Settling Breaths',
        tradition: 'comparative',
        traditionLabel: 'Transition to Stillness',
        instruction:
          'Take three slow breaths in through the nose. Exhale gently through soft lips and release what you can.',
        subtext:
          'A quiet bridge from the day into the sit.',
        durationSeconds: 45,
        breathingPace: 'slow',
        keyConcept: 'Passaddhi (Tranquility)',
      },
      {
        id: 'step-1-3',
        stepNumber: 3,
        title: 'Feel the Nostril Tip',
        tradition: 'theravada',
        traditionLabel: 'Myanmar Theravada (Phassa Awareness)',
        instruction:
          'Rest attention at the nostrils or upper lip. Notice cool air in, warmer air out — without forcing the breath.',
        subtext:
          'A classical Anāpānasati touch-point (phassa).',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Phassa (Sensory Contact)',
        paliOrJapaneseTerm: {
          term: 'Phassa',
          script: 'ဖဿ',
          definition: 'The meeting of sense organ, sense object, and consciousness.',
        },
      },
      {
        id: 'step-1-4',
        stepNumber: 4,
        title: 'Feel the Belly Move',
        tradition: 'theravada',
        traditionLabel: 'Mahāsi Vipassanā Tradition',
        instruction:
          'Shift awareness to the abdomen. Feel it expand on the in-breath and settle on the out-breath.',
        subtext:
          'Sense pressure and movement — not an image of the stomach.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Vāyo-dhātu (Wind Element)',
      },
      {
        id: 'step-1-5',
        stepNumber: 5,
        title: 'Note Rising, Falling',
        tradition: 'theravada',
        traditionLabel: 'Mahāsi Noting Method (မဟာစည် မှတ်နည်း)',
        instruction:
          'As the belly expands, softly note “rising.” As it settles, note “falling.” Keep the label with the movement.',
        subtext:
          'Mahāsi noting as a light guide wire for attention.',
        durationSeconds: 75,
        breathingPace: 'noting',
        keyConcept: 'Nāmakaraṇa (Mental Noting)',
        paliOrJapaneseTerm: {
          term: 'Nāmakaraṇa',
          script: 'နာမကရဏ',
          definition: 'Applying a descriptive mental label to pinpoint a physical phenomenon.',
        },
      },
      {
        id: 'step-1-6',
        stepNumber: 6,
        title: 'Beginning, Middle, End',
        tradition: 'theravada',
        traditionLabel: 'Insight into Momentariness (Khaṇika)',
        instruction:
          'Within one rising, notice where it starts, peaks, and fades. See it as a stream of small sensations.',
        subtext:
          'A first taste of moment-to-moment change (udayabbaya).',
        durationSeconds: 75,
        breathingPace: 'noting',
        keyConcept: 'Udayabbaya (Arising and Passing Away)',
      },
      {
        id: 'step-1-7',
        stepNumber: 7,
        title: 'Drop the Labels',
        tradition: 'comparative',
        traditionLabel: 'Bridge: Moving Beyond Language',
        instruction:
          'Quiet the words “rising” and “falling.” Stay with the felt movement of the breath itself.',
        subtext:
          'From naming toward bare sensation.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Paramattha Dhamma (Ultimate Reality)',
      },
      {
        id: 'step-1-8',
        stepNumber: 8,
        title: 'Open the Field',
        tradition: 'zen',
        traditionLabel: 'Zen Shikantaza (只管打坐)',
        instruction:
          'Widen beyond nose or belly. Include whole body, room sounds, and breath as one open field.',
        subtext:
          'Shikantaza: sitting as the practice, not a means to elsewhere.',
        durationSeconds: 90,
        breathingPace: 'open',
        keyConcept: 'Genjōkōan (Actualization of Reality)',
        paliOrJapaneseTerm: {
          term: 'Genjōkōan',
          script: '現成公案',
          definition: 'The spontaneous manifest realization of truth right here in this present instant.',
        },
      },
      {
        id: 'step-1-9',
        stepNumber: 9,
        title: 'Breath Breathing Itself',
        tradition: 'zen',
        traditionLabel: 'Zen / Shinjin Datsuraku',
        instruction:
          'Notice the breath happening on its own. No need to manage it — just sit in what is already moving.',
        subtext:
          'Hishiryō: thinking of not-thinking, without chasing a result.',
        durationSeconds: 90,
        breathingPace: 'open',
        keyConcept: 'Shinjin Datsuraku (Dropping Body & Mind)',
      },
      {
        id: 'step-1-10',
        stepNumber: 10,
        title: 'Return and Share',
        tradition: 'comparative',
        traditionLabel: 'Puññadāna / Bodhisattva Dedication',
        instruction:
          'Deepen the breath a little. Feel hands and feet again. Offer the ease of this sit outward with a quiet wish for others.',
        subtext:
          '“May all beings be well” — a soft closing, not a claim.',
        durationSeconds: 60,
        breathingPace: 'slow',
        keyConcept: 'Pattidāna (Sharing of Merit)',
      },
    ],
  },
  {
    id: 'module-mind',
    number: 2,
    title: 'The Mind: Mushin vs. Anicca',
    subtitle: 'Zen No-Mind Mirror vs. Myanmar Three Marks Deconstruction',
    description:
      'Explore how Zen dissolves mental turbulence through the doctrine of "No-Mind" (Mushin / Wuxin) while Myanmar Theravada meticulously labels, observes, and deconstructs arising thoughts through the lens of Impermanence (Anicca) and Non-Self (Anattā).',
    estimatedMinutes: 14,
    zenFocus: 'Mushin (無心) & Wunian (無念) — Unstained mirror awareness that leaves no traces',
    theravadaFocus: 'Anicca & Anattā (အနိစ္စ / အနတ္တ) — Momentary cognitive breakdown via mental noting ("thinking, thinking")',
    chimeStyle: 'burmese_kyeezee',
    recommendedBinauralFreq: 8.5,
    studyData: {
      title: 'Epistemology of Thought: The Mirror vs. The Stream',
      subtitle: 'Zen Non-Abiding (Wunian) compared to Theravada Phenomenological Decomposition',
      overview:
        'When thoughts, emotions, and memories arise during sitting, how does the practitioner respond? Zen points to the clear nature of awareness itself—like a mirror that reflects forms without grasping or being stained by them. Myanmar Theravada meets the thought directly, noting its arising (uppāda), observing its passing (bhaṅga), and recognizing that no separate thinker stands behind it.',
      zenPerspective: {
        traditionName: 'Chan / Rinzai & Sōtō Zen Traditions',
        lineageOrigin: 'The Sixth Patriarch Huineng (638–713 CE), Master Linji Yixuan, Master Takuan Sōhō',
        coreConcept: 'Mushin (無心 — No-Mind), Wunian (無念 — No-Thought), & Apratiṣṭhita (Non-Abiding)',
        canonicalBasis: 'The Platform Sutra of Huineng, The Diamond Sutra (Vajracchedikā Prajñāpāramitā), The Heart Sutra',
        practicalMethod:
          'Neither suppress thoughts nor cling to them. Allow thoughts to arise and pass like clouds drifting across an open sky. Huineng taught that no-thought (wunian) does not mean stopping mental activity, but remaining unattached and unentangled in the midst of all occurrences.',
        philosophicalAim:
          'Direct realization of emptiness (śūnyatā) and clarity of mind, setting down the dualism between thinker and thought.',
        primaryKeyTerms: [
          {
            term: 'Mushin',
            script: '無心',
            transliteration: 'Mu-shin / Wuxin',
            definition: 'A clear, responsive state of mind free from conceptual clinging; fluid and unfixated.',
          },
          {
            term: 'Wunian',
            script: '無念',
            transliteration: 'Wu-nian',
            definition: 'No-thought; awareness free from grasping and conceptual fabrication.',
          },
          {
            term: 'Fudōshin',
            script: '不動心',
            transliteration: 'Fu-dō-shin',
            definition: 'Immovable mind; stability that is not rigid, but settled and unshaken.',
          },
        ],
        quotes: [
          {
            author: 'Huineng (Sixth Patriarch)',
            source: 'The Platform Sutra',
            text: 'When our mind works freely without any hindrance, and is at liberty to come or go, we attain Samādhi of Prajñā. This is what is known as the realization of No-Thought.',
          },
          {
            author: 'Takuan Sōhō',
            source: 'The Unfettered Mind (1632 CE)',
            text: 'When the mind does not stop with any one thing, it is said to be unfettered. If it stops with something, even for a split second, it is called the stopping mind.',
          },
        ],
      },
      theravadaPerspective: {
        traditionName: 'Myanmar Vipassanā (Ledi & Mahāsi Traditions)',
        lineageOrigin: 'Venerable Ledi Sayadaw, Mahāsi Sayadaw, Pa-Auk Sayadaw, S.N. Goenka',
        coreConcept: 'Tilakkhaṇa (Three Characteristics): Anicca (Impermanence), Dukkha, & Anattā (Non-Self)',
        canonicalBasis: 'Abhidhamma Piṭaka (Dhammasaṅgaṇī & Paṭṭhāna), Mahāsatipaṭṭhāna Sutta (Cittānupassanā)',
        practicalMethod:
          'Acknowledge each mental event as it arises with a calm mental note: “thinking”, “remembering”, or “planning”. Observe that a thought is an impermanent mental event (citta and cetasikas) that appears, holds for a moment, and dissolves. See directly that no independent self owns or authors the thought.',
        philosophicalAim:
          'Contemplation of mind (cittānupassanā), seeing through the illusion of unbroken continuity (santati-paññatti) to extinguish clinging and discover unconditioned peace.',
        primaryKeyTerms: [
          {
            term: 'Anicca',
            script: 'အနိစ္စ',
            transliteration: 'A-nicca',
            definition: 'The fundamental truth of impermanence, inconstancy, and continuous change.',
          },
          {
            term: 'Anattā',
            script: 'အနတ္တ',
            transliteration: 'An-attā',
            definition: 'Non-self; the absence of a permanent, unchanging core or independent controller.',
          },
          {
            term: 'Bhaṅga-ñāṇa',
            script: 'ဘင်္ဂဉာဏ်',
            transliteration: 'Bhaṅga-ñāṇa',
            definition: 'Insight knowledge into dissolution: directly witnessing the continuous passing away of phenomena.',
          },
        ],
        quotes: [
          {
            author: 'The Buddha',
            source: 'Dhammapada, Verse 277',
            text: '"Sabbe saṅkhārā aniccā" — When one sees with wisdom that all conditioned things are impermanent, one turns away from suffering. This is the path to purification.',
          },
          {
            author: 'Mahāsi Sayadaw',
            source: 'The Progress of Insight',
            text: 'When a thought arises, if you immediately note it as "thinking", you will notice that it does not stay. It vanishes instantaneously before your eyes, demonstrating both Anicca and Anattā.',
          },
        ],
      },
      comparativeSynthesis: {
        epistemologicalComparison:
          'Zen treats thoughts as ripples upon an ocean of primordial clarity, resting as the vast water rather than wrestling with ripples. Myanmar Theravada provides methodical observation, encouraging the meditator to discern the moment-to-moment arising and dissolving of each ripple until its solid appearance clears.',
        convergentInsights: [
          'Both recognize that thoughts lack inherent, permanent solidity.',
          'Both observe that suffering arises from clinging to pleasant thoughts and resisting unpleasant thoughts.',
          'Both teach that awareness is not confined to or defined by passing thoughts.',
        ],
        divergentNuances: [
          'Gentle Noting vs. Silent Non-Interference: The Mahāsi method notes the mental event directly (“planning”, “remembering”); Zen allows thoughts to dissipate without adding a label.',
          'Analytical Clarity vs. Direct Presence: Theravada delineates consciousness moments and mental factors; Zen points directly to immediate presence beyond analysis.',
          'Progressive Realization vs. Everyday Mind: Theravada cultivates sequential stages of insight; Zen emphasizes that unstained awareness in ordinary activity is itself the practice.',
        ],
        scholarlyNote:
          'When thoughts become entangled, gentle noting provides immediate clarity by naming what is occurring. As the mind settles, resting in open presence brings natural spaciousness and ease.',
      },
    },
    practiceSteps: [
      {
        id: 'step-2-1',
        stepNumber: 1,
        title: 'Take the Observer’s Seat',
        tradition: 'comparative',
        traditionLabel: 'Citta-Visuddhi (Purity of Mind)',
        instruction:
          'Sit upright and turn gently inward. Regard the mind as a quiet hall — not a battle to win.',
        subtext:
          'We are not stopping thought; we are learning to watch.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Sati (Mindfulness / Smṛti)',
      },
      {
        id: 'step-2-2',
        stepNumber: 2,
        title: 'Catch the First Thought',
        tradition: 'theravada',
        traditionLabel: 'Myanmar Cittānupassanā',
        instruction:
          'When a thought appears, notice it at once — like a ripple on still water — without following the story.',
        subtext:
          'See the arising before the narrative takes over.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Uppāda (Arising Phase)',
        paliOrJapaneseTerm: {
          term: 'Uppāda',
          script: 'ဥပ္ပါဒ',
          definition: 'The arising phase of a consciousness unit or mental state.',
        },
      },
      {
        id: 'step-2-3',
        stepNumber: 3,
        title: 'Note Thinking, Thinking',
        tradition: 'theravada',
        traditionLabel: 'Mahāsi Noting Method (စိတ်မှတ်နည်း)',
        instruction:
          'Label the event softly: “thinking, thinking.” Then return to the seat of watching.',
        subtext:
          'Noting keeps attention honest without argument.',
        durationSeconds: 75,
        breathingPace: 'noting',
        keyConcept: 'Sampaññāna (Clear Comprehension)',
      },
      {
        id: 'step-2-4',
        stepNumber: 4,
        title: 'Watch It Dissolve',
        tradition: 'theravada',
        traditionLabel: 'Bhaṅga-ñāṇa Contemplation (ဘင်္ဂဉာဏ်)',
        instruction:
          'Stay with the thought until it thins and leaves. Notice that it does not need to be pushed away.',
        subtext:
          'Anicca: what arises also passes.',
        durationSeconds: 75,
        breathingPace: 'noting',
        keyConcept: 'Anicca (Impermanence)',
      },
      {
        id: 'step-2-5',
        stepNumber: 5,
        title: 'No Owner of Thought',
        tradition: 'theravada',
        traditionLabel: 'Anattā-Lakkhaṇa Contemplation (အနတ္တ)',
        instruction:
          'Ask lightly: who owns this thought? Look for a solid thinker — and notice only events arising and fading.',
        subtext:
          'Anattā as a patient look, not a conclusion to force.',
        durationSeconds: 75,
        breathingPace: 'natural',
        keyConcept: 'Anattā (Non-Self / Non-Ownership)',
        paliOrJapaneseTerm: {
          term: 'Anattā',
          script: 'အနတ္တ',
          definition: 'Non-self; insubstantiality; absence of an enduring ego.',
        },
      },
      {
        id: 'step-2-6',
        stepNumber: 6,
        title: 'Release the Note',
        tradition: 'comparative',
        traditionLabel: 'Bridge: Moving into Objectless Stillness',
        instruction:
          'Let the verbal note go. Keep a soft, wordless watch as thoughts come and go.',
        subtext:
          'A bridge from noting into open presence.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Śūnyatā (Boundless Emptiness)',
      },
      {
        id: 'step-2-7',
        stepNumber: 7,
        title: 'Mirror Mind',
        tradition: 'zen',
        traditionLabel: 'Zen Mushin / Unfettered Mind',
        instruction:
          'Rest like a clear mirror. Thoughts may appear; they need not stick. You need not polish them away.',
        subtext:
          'Mushin: mind without clinging.',
        durationSeconds: 90,
        breathingPace: 'open',
        keyConcept: 'Mushin (No-Mind / Unfixed Awareness)',
        paliOrJapaneseTerm: {
          term: 'Mushin',
          script: '無心',
          definition: 'Mind in its primordial state—free from fixations, grasping, and stagnation.',
        },
      },
      {
        id: 'step-2-8',
        stepNumber: 8,
        title: 'Clouds in Open Sky',
        tradition: 'zen',
        traditionLabel: 'Platform Sutra / Huineng',
        instruction:
          'Let thoughts drift like clouds across open sky. The sky does not chase or reject them.',
        subtext:
          'Wunian: awareness without grasping at each cloud.',
        durationSeconds: 90,
        breathingPace: 'open',
        keyConcept: 'Wunian (No-Thought / Non-Abiding)',
      },
      {
        id: 'step-2-9',
        stepNumber: 9,
        title: 'Rest in Quiet',
        tradition: 'zen',
        traditionLabel: 'Original Face (Honrai no Menmoku)',
        instruction:
          'When the field softens, simply rest. No need to manufacture silence — stay with what is already here.',
        subtext:
          'Luminous quiet as experience, not a trophy.',
        durationSeconds: 90,
        breathingPace: 'slow',
        keyConcept: 'Prabhāsvara (Luminosity of Mind)',
      },
      {
        id: 'step-2-10',
        stepNumber: 10,
        title: 'Carry It Into the Day',
        tradition: 'comparative',
        traditionLabel: 'Everyday Zen & Sati in Activity',
        instruction:
          'Open the eyes slowly. Keep a thread of this watching as you stand and return to ordinary movement.',
        subtext:
          'Practice continues in walking, speaking, and work.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Sammā-Sati (Right Mindfulness in Action)',
      },
    ],
  },
  {
    id: 'module-history',
    number: 3,
    title: 'Historical Roots & Transmission',
    subtitle: 'Bodhidharma & Dōgen’s Lineage vs. Myanmar Pāli Canon & Vipassanā Revival',
    description:
      'Trace the rich historical trajectories of both traditions: from Bodhidharma’s wall-gazing and Huineng’s sudden enlightenment to the preservation of the Pāli Tipiṭaka in Bagan and the global 20th-century Myanmar Vipassanā renaissance.',
    estimatedMinutes: 10,
    zenFocus: 'Transmission Beyond Words (教外別傳) — Bodhidharma, Huineng, Dōgen Zenji, & Eihei-ji',
    theravadaFocus: 'Preservation of the Tipiṭaka (တိပိဋက) — Bagan King Anawrahta, Kuthodaw Marble Slabs, & Sixth Buddhist Council',
    chimeStyle: 'temple_bell',
    recommendedBinauralFreq: 8.5,
    studyData: {
      title: 'Lineage, Transmission, and the Global Dhamma',
      subtitle: 'The Mountain Hermitages of Chan/Zen & The Forest Monasteries of Myanmar',
      overview:
        'Both Zen and Myanmar Theravada trace their lineage to the historical Buddha, yet each developed a distinctive approach to preservation. Zen emphasized direct mind-to-mind transmission outside scriptural formulations (jikishi ninshin, kenshō jōbutsu). Myanmar Theravada maintained meticulous preservation of the Pāli Canon across centuries while fostering the widespread practice of insight meditation.',
      zenPerspective: {
        traditionName: 'Chan / Zen Lineage Transmission',
        lineageOrigin: 'Bodhidharma (5th–6th c. CE), Dazu Huike, Sengcan, Daoxin, Hongren, Huineng (6th Patriarch), Eihei Dōgen',
        coreConcept: 'Kyōge Betsuden (教外別傳 — A Special Transmission Outside the Scriptures)',
        canonicalBasis: 'Lankāvatāra Sūtra, Platform Sūtra, Shōbōgenzō, The Gateless Gate (Mumonkan), Blue Cliff Record (Hekiganroku)',
        practicalMethod:
          'Direct pointing to the human mind. Transmission from teacher to student verified through interviews (dokusan), engagement with koans, and intensive retreats (sesshin). Dōgen traveled to China in 1223, returned to Japan, and established Eihei-ji in 1244, teaching that zazen is an open doorway for all beings.',
        philosophicalAim:
          'Kenshō (seeing into one’s true nature) and embodying wisdom and compassion in ordinary life, free from rigid intellectual attachment.',
        primaryKeyTerms: [
          {
            term: 'Kyōge Betsuden',
            script: '教外別傳',
            transliteration: 'Kyōge-betsuden',
            definition: 'A special transmission outside doctrinal teachings; not dependent upon written words.',
          },
          {
            term: 'Kenshō',
            script: '見性',
            transliteration: 'Ken-shō',
            definition: 'Seeing into one’s true nature; direct awakening.',
          },
          {
            term: 'Dharma Transmission',
            script: '法脈',
            transliteration: 'Shiho / Hōmyaku',
            definition: 'The living lineage of teaching and realization passed from teacher to student.',
          },
        ],
        quotes: [
          {
            author: 'Bodhidharma',
            source: 'Four Slogans of Zen',
            text: 'A special transmission outside the scriptures, not founded upon words and letters; pointing directly to the human mind, seeing into one’s nature and attaining Buddhahood.',
          },
          {
            author: 'Dōgen Zenji',
            source: 'Genjōkōan (1233 CE)',
            text: 'To study the Buddha Way is to study the self. To study the self is to forget the self. To forget the self is to be actualized by myriad dharmas.',
          },
        ],
      },
      theravadaPerspective: {
        traditionName: 'Myanmar Theravada & Global Vipassanā Lineage',
        lineageOrigin: 'Ven. Mahinda (Ashoka Era), Shin Arahan (Bagan, 1057 CE), Ledi Sayadaw, Mahāsi Sayadaw, Sayagyi U Ba Khin, S.N. Goenka',
        coreConcept: 'Sāsana Preservation (သာသနာပြု) & Pariyatti-Patipatti-Pativedha (Study, Practice, Realization)',
        canonicalBasis: 'The Pāli Tipiṭaka (Vinaya, Sutta, Abhidhamma), Mahāsaṅgāyanā Councils (Fifth in Mandalay 1871, Sixth in Yangon 1954–1956)',
        practicalMethod:
          'Preservation through memorization, recitation, and textual study (pariyatti), united with practical hermitage and forest meditation (paṭipatti). King Mindon convened the Fifth Council, inscribing the Canon on 729 marble slabs at Kuthodaw Pagoda. Ledi Sayadaw opened insight practice to laypeople, and Mahāsi Sayadaw systematized retreat methods that spread worldwide.',
        philosophicalAim:
          'Liberation from suffering through the release of mental defilements (kilesas) and realization of Nibbāna, preserving the living Dhamma (Sāsana) for future generations.',
        primaryKeyTerms: [
          {
            term: 'Sāsana',
            script: 'သာသနာ',
            transliteration: 'Sāsana',
            definition: 'The Buddhist Dispensation; the living teaching and practice of the Dhamma.',
          },
          {
            term: 'Tipiṭaka',
            script: 'တိပိဋက',
            transliteration: 'Ti-piṭaka',
            definition: 'The Three Baskets of the Pāli Canon: Vinaya (monastic discipline), Sutta (discourses), and Abhidhamma (analytical philosophy).',
          },
          {
            term: 'Saṅgāyanā',
            script: 'သံဂါယနာ',
            transliteration: 'Saṅgāyanā',
            definition: 'Great Buddhist Council of elders reciting and verifying the Dhamma.',
          },
        ],
        quotes: [
          {
            author: 'King Mindon of Myanmar',
            source: 'Kuthodaw Pagoda Dedication (1871 CE)',
            text: 'Let this immutable Dhamma be carved in stone, so that even if all paper and leaf perish, the true words of the Exalted Buddha shall endure across the ages.',
          },
          {
            author: 'Sayagyi U Ba Khin',
            source: 'The Clock of Vipassana Has Struck',
            text: 'The Dhamma is meant for practical use in everyday life. The time has come for this ancient jewel of Myanmar to be shared with seekers worldwide for the peace of all mankind.',
          },
        ],
      },
      comparativeSynthesis: {
        epistemologicalComparison:
          'Myanmar preserved the structural framework and textual fidelity of Early Buddhism across generations; Zen set aside formal scholastic complexity to cultivate direct presence through teacher-student dialogue and seated silence.',
        convergentInsights: [
          'Both lineages sustained practice through centuries of change by returning to silent seated meditation.',
          'Both lineages influenced modern contemplative practice—Theravada through Vipassanā retreats and centers worldwide, and Zen through zendos, translation, and art.',
          'Both honor the historical Buddha not as a mythological deity, but as a human being who discovered the universal path out of suffering.',
        ],
        divergentNuances: [
          'Scriptural Fidelity vs. Direct Pointing: Theravada places deep trust in verbatim canonical recitation; Zen warns against mistaking written formulations for living realization.',
          'Monastic Centers vs. Everyday Integration: Theravada historically centered monastic study alongside lay devotion; Zen integrated into monastic life and secular arts alike.',
          'Communal Consensus vs. Lineage Confirmation: Theravada authenticates teachings through collective Sangha councils; Zen confirms understanding through individual teacher-to-student transmission.',
        ],
        scholarlyNote:
          'Both traditions continue to inform contemporary practice: Myanmar Theravada through systematic discernment of mental states, and Zen through its emphasis on non-dual presence in daily activity.',
      },
    },
    practiceSteps: [
      {
        id: 'step-3-1',
        stepNumber: 1,
        title: 'Remember the Stream',
        tradition: 'comparative',
        traditionLabel: 'Saṅghānussati / Ancestral Reverence',
        instruction:
          'Sit quietly and recall that this practice was handed down — teachers, texts, and ordinary people before you.',
        subtext:
          'Lineage as gratitude, not costume.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Saṅghānussati (Recollection of the Noble Sangha)',
      },
      {
        id: 'step-3-2',
        stepNumber: 2,
        title: 'Homage to the Tipiṭaka',
        tradition: 'theravada',
        traditionLabel: 'Dhammānussati (Purity of the Pāli Canon)',
        instruction:
          'Bow inwardly to the Buddhist canon and the Myanmar teachers who kept these methods alive.',
        subtext:
          'Respect for the texts without turning them into a lecture.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Dhammānussati (Recollection of the Dhamma)',
      },
      {
        id: 'step-3-3',
        stepNumber: 3,
        title: 'The Three Jewels',
        tradition: 'theravada',
        traditionLabel: 'Taking Refuge in Direct Experience',
        instruction:
          'Rest with Buddha, Dhamma, and Saṅgha as refuges — a direction for the heart, not a quiz.',
        subtext:
          'Ti-ratana held lightly in the sit.',
        durationSeconds: 60,
        breathingPace: 'slow',
        keyConcept: 'Ti-ratana (The Three Refuges)',
      },
      {
        id: 'step-3-4',
        stepNumber: 4,
        title: 'Transmission Beyond Words',
        tradition: 'zen',
        traditionLabel: 'Chan / Zen Lineage Connection',
        instruction:
          'Sense the Zen side of the stream: mind-to-mind care that words alone cannot carry.',
        subtext:
          'A reminder that sitting itself transmits more than talk.',
        durationSeconds: 75,
        breathingPace: 'open',
        keyConcept: 'Ishin Denshin (Heart to Heart Transmission)',
        paliOrJapaneseTerm: {
          term: 'Ishin Denshin',
          script: '以心傳心',
          definition: 'Direct transmission of awakened awareness from mind to mind without words.',
        },
      },
      {
        id: 'step-3-5',
        stepNumber: 5,
        title: 'The Stream in Your Heart',
        tradition: 'comparative',
        traditionLabel: 'Embodied Lineage',
        instruction:
          'Feel that this lineage is not only history — it lives in your own attention, here on this seat.',
        subtext:
          'Continuity without self-importance.',
        durationSeconds: 75,
        breathingPace: 'natural',
        keyConcept: 'Ekayāna (The Single Vehicle of Awakening)',
      },
      {
        id: 'step-3-6',
        stepNumber: 6,
        title: 'Offer Loving-Kindness',
        tradition: 'theravada',
        traditionLabel: 'Mettā Bhāvanā (မေတ္တာဘာဝနာ)',
        instruction:
          'Quietly wish ease for yourself, then for others — a warm, simple mettā without forcing feeling.',
        subtext:
          'Myanmar mettā as a gentle companion to insight.',
        durationSeconds: 90,
        breathingPace: 'slow',
        keyConcept: 'Mettā (Loving-Kindness)',
        paliOrJapaneseTerm: {
          term: 'Sabbe Sattā Sukhi Hontu',
          script: 'သဗ္ဗေ သတ္တာ သုခိတာ ဟောန္တု',
          definition: 'May all sentient beings everywhere be peaceful, happy, and fully liberated.',
        },
      },
      {
        id: 'step-3-7',
        stepNumber: 7,
        title: 'Four Great Vows',
        tradition: 'zen',
        traditionLabel: 'Zen Shiguseigan (四弘誓願)',
        instruction:
          'Face the four vows softly: beings numberless; delusions many; gates endless; the way unsurpassed. Let them orient, not overwhelm.',
        subtext:
          'Bodhisattva vows as compass, not performance.',
        durationSeconds: 90,
        breathingPace: 'slow',
        keyConcept: 'Shiguseigan (Four Bodhisattva Vows)',
      },
      {
        id: 'step-3-8',
        stepNumber: 8,
        title: 'Close with a Bow',
        tradition: 'comparative',
        traditionLabel: 'Vandanā & Gasshō (အမျှဝေခြင်း / 合掌)',
        instruction:
          'Bow once — to the seat, the teachers, and this moment. End without display.',
        subtext:
          'Reverence that fits in a single gesture.',
        durationSeconds: 60,
        breathingPace: 'slow',
        keyConcept: 'Sādhu (Well Done / Praise)',
      },
    ],
  },
  {
    id: 'module-body',
    number: 4,
    title: 'The Body: Posture as Object',
    subtitle: 'Zen upright ease vs. kāyagatāsati — sitting, scanning, resting as body',
    description:
      'A comparative sit on posture and body as the field of practice. Zen sitting offers upright ease, dropping body and mind, and contact with seat and ground. Theravāda kāyagatāsati meets the body through contact, scan, and rising-falling as it is — not as fitness or therapy.',
    estimatedMinutes: 12,
    zenFocus: 'Zazen posture (坐禅) — upright ease, dropping body and mind, the whole body as field',
    theravadaFocus: 'Kāyagatāsati (ကာယဂတာသတိ) — contact, scan, and noting the body as it sits',
    chimeStyle: 'zen_rin',
    recommendedBinauralFreq: 8.5,
    studyData: {
      title: 'Body as Seat and Field: Zazen Posture vs. Kāyagatāsati',
      subtitle: 'Upright ease and shinjin datsuraku compared with mindfulness immersed in the body',
      overview:
        'Both lineages sit in a body. Zen treats posture as the expression of sitting itself — spine at ease, weight dropped into the seat, awareness panoramic rather than managed. Myanmar Theravāda treats the body as a field of contact and change: pressure at the cushion, warmth, pulse, rising and falling, noted without turning the sit into exercise or treatment.',
      zenPerspective: {
        traditionName: 'Sōtō Zen / Chan sitting',
        lineageOrigin: 'Eihei Dōgen, Hongzhi Zhengjue, contemporary shikantaza seating instruction',
        coreConcept: 'Upright ease, dropping body and mind (身心脱落), the body as undivided field',
        canonicalBasis: 'Fukanzazengi, Zazengi, Shōbōgenzō “Zazenshin”',
        practicalMethod:
          'Sit so the spine lengthens without strain. Soften the face, drop the shoulders, let the weight rest in the seat and the ground. Do not arrange the body as a project. When the whole body is included, there is no separate watcher standing apart from sitting.',
        philosophicalAim:
          'Sitting is not a means to improve the body. Posture is the dharma-gate of ease — the body already participating in the field of practice.',
        primaryKeyTerms: [
          {
            term: 'Zazen',
            script: '坐禅',
            transliteration: 'Za-zen',
            definition: 'Seated meditation; the body sitting as the practice itself.',
          },
          {
            term: 'Shinjin Datsuraku',
            script: '身心脱落',
            transliteration: 'Shinjin datsuraku',
            definition: 'The casting off of body and mind; release from self-grasping.',
          },
          {
            term: 'Kajō',
            script: '家常',
            transliteration: 'Kajō',
            definition: 'Everyday suchness; ordinary sitting without special staging.',
          },
        ],
        quotes: [
          {
            author: 'Eihei Dōgen Zenji',
            source: 'Fukanzazengi',
            text: 'Sit in the meditation posture. Cast aside all involvements and cease the ten thousand things. Do not think of good or evil.',
          },
          {
            author: 'Kosho Uchiyama',
            source: 'Opening the Hand of Thought',
            text: 'The self that is sitting is the whole body sitting. We do not observe the body from somewhere else.',
          },
        ],
      },
      theravadaPerspective: {
        traditionName: 'Myanmar Theravāda (Satipaṭṭhāna / Mahāsi)',
        lineageOrigin: 'Mahāsatipaṭṭhāna Sutta; Mahāsi Sayadaw; contemporary kāyagatāsati instruction',
        coreConcept: 'Kāyagatāsati — mindfulness immersed in the body through contact and noting',
        canonicalBasis: 'Mahāsatipaṭṭhāna Sutta (DN 22), Kāyagatāsati Sutta (MN 119), Mahāsi noting method',
        practicalMethod:
          'Feel the points of contact: seat, hands, feet. Move attention through the body as it actually is — head, face, torso, hands, legs — noting pressure, warmth, movement. Rising and falling may appear in the abdomen or chest. Label lightly (“sitting,” “touching,” “rising”) and return. This is observation, not training the body.',
        philosophicalAim:
          'To see the body as a stream of contacts rather than a solid possession — clear enough to sit without turning practice into improvement.',
        primaryKeyTerms: [
          {
            term: 'Kāyagatāsati',
            script: 'ကာယဂတာသတိ',
            transliteration: 'Kāyagatā-sati',
            definition: 'Mindfulness gone to the body; attention immersed in bodily experience.',
          },
          {
            term: 'Phassa',
            script: 'ဖဿ',
            transliteration: 'Phassa',
            definition: 'Contact; the meeting of sense, object, and awareness.',
          },
          {
            term: 'Iriyāpatha',
            script: 'ဣရိယာပထ',
            transliteration: 'Iriyāpatha',
            definition: 'Postures; sitting, standing, walking, and lying as objects of sati.',
          },
        ],
        quotes: [
          {
            author: 'Mahāsatipaṭṭhāna Sutta',
            source: 'DN 22',
            text: 'When sitting, one knows: I am sitting. One abides contemplating the body in the body, ardent, clearly knowing, mindful.',
          },
          {
            author: 'Mahāsi Sayadaw',
            source: 'Practical Vipassanā Meditative Exercises',
            text: 'Note the sitting posture as “sitting, sitting.” When a sensation of touch is distinct, note “touching.” Then return to the primary object.',
          },
        ],
      },
      comparativeSynthesis: {
        epistemologicalComparison:
          'Zen includes the body as an undivided sitting field and drops the project of arranging it. Theravāda maps the body as contact, posture, and change, using light noting so the field is seen rather than owned.',
        convergentInsights: [
          'Both begin with a stable seat and an upright spine that is not rigid.',
          'Both refuse to treat the body as a problem to fix during the sit.',
          'Both rest in direct contact — cushion, ground, breath in the body — rather than in an idea of the body.',
        ],
        divergentNuances: [
          'Field vs. scan: Zen opens to the whole body at once; kāyagatāsati may move through regions, then return.',
          'Wordless sitting vs. light labels: Zen rarely names parts; Mahāsi may note “sitting” or “touching.”',
          'Dropping vs. discerning: Zen emphasizes shinjin datsuraku; Theravāda emphasizes seeing contact as contact.',
        ],
        scholarlyNote:
          'Many practitioners settle the seat with Theravāda contact-noting, then allow Zen whole-body sitting to open. Neither turn is athletic. The body is the place of practice, not a project of improvement.',
      },
    },
    practiceSteps: [
      {
        id: 'step-4-1',
        stepNumber: 1,
        title: 'Settle the Seat',
        tradition: 'comparative',
        traditionLabel: 'Āsana / Zazen seat',
        instruction:
          'Feel the sit-bones on the cushion or chair. Let the weight drop. You are already here.',
        subtext:
          'The body is the first ground of practice.',
        durationSeconds: 50,
        breathingPace: 'natural',
        keyConcept: 'Nisajja (Sitting)',
        paliOrJapaneseTerm: {
          term: 'Nisajja',
          script: 'နိသဇ္ဇ',
          definition: 'The act of sitting; the posture known as sitting.',
        },
      },
      {
        id: 'step-4-2',
        stepNumber: 2,
        title: 'Upright Without Strain',
        tradition: 'zen',
        traditionLabel: 'Zazen upright ease',
        instruction:
          'Lengthen the spine as if a soft thread lifts the crown. Let the shoulders fall.',
        subtext:
          'Alert and easeful at once.',
        durationSeconds: 60,
        breathingPace: 'slow',
        keyConcept: 'Upright ease',
        paliOrJapaneseTerm: {
          term: 'Chokushin',
          script: '直身',
          definition: 'An upright body; sitting straight without force.',
        },
      },
      {
        id: 'step-4-3',
        stepNumber: 3,
        title: 'Points of Contact',
        tradition: 'theravada',
        traditionLabel: 'Phassa — seat, hands, feet',
        instruction:
          'Notice three contacts: seat under you, hands resting, feet or legs touching support.',
        subtext:
          'Simple anchors before the scan.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Phassa (Contact)',
        paliOrJapaneseTerm: {
          term: 'Phassa',
          script: 'ဖဿ',
          definition: 'Contact; the meeting of body and world at a point of touch.',
        },
      },
      {
        id: 'step-4-4',
        stepNumber: 4,
        title: 'Head and Face',
        tradition: 'theravada',
        traditionLabel: 'Kāyagatāsati scan',
        instruction:
          'Attend to head and face as they are — weight of the skull, softness around the eyes and jaw.',
        subtext:
          'Include without fixing.',
        durationSeconds: 55,
        breathingPace: 'slow',
        keyConcept: 'Mukha (Face as body)',
      },
      {
        id: 'step-4-5',
        stepNumber: 5,
        title: 'Chest, Back, Belly',
        tradition: 'theravada',
        traditionLabel: 'Body in the body',
        instruction:
          'Move through the torso — back, chest, belly. Rising and falling may be here; simply know it.',
        subtext:
          'Tour the middle without commentary.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Kāya (Torso as field)',
      },
      {
        id: 'step-4-6',
        stepNumber: 6,
        title: 'Hands',
        tradition: 'theravada',
        traditionLabel: 'Noting contact',
        instruction:
          'Rest attention in the hands. If they touch, note the contact softly, then stay.',
        subtext:
          'Small sensations, clear knowing.',
        durationSeconds: 50,
        breathingPace: 'noting',
        keyConcept: 'Phusana (Touching)',
        paliOrJapaneseTerm: {
          term: 'Phusana',
          script: 'ဖုသန',
          definition: 'Touching; the felt contact at the hands.',
        },
      },
      {
        id: 'step-4-7',
        stepNumber: 7,
        title: 'Legs and Feet',
        tradition: 'theravada',
        traditionLabel: 'Lower body as seat',
        instruction:
          'Include legs and feet — heaviness, warmth, or meeting with floor or cushion.',
        subtext:
          'Complete the body’s map.',
        durationSeconds: 55,
        breathingPace: 'noting',
        keyConcept: 'Iriyāpatha (Posture known)',
      },
      {
        id: 'step-4-8',
        stepNumber: 8,
        title: 'Whole-Body Field',
        tradition: 'zen',
        traditionLabel: 'Shikantaza — body as field',
        instruction:
          'Drop the tour of parts. Let the whole body sit at once — seat, spine, face, hands, the room around.',
        subtext:
          'Zen open field after the scan.',
        durationSeconds: 75,
        breathingPace: 'open',
        keyConcept: 'Shinjin Datsuraku',
        paliOrJapaneseTerm: {
          term: 'Shinjin Datsuraku',
          script: '身心脱落',
          definition: 'Dropping body and mind; the whole sitting field without a manager.',
        },
      },
      {
        id: 'step-4-9',
        stepNumber: 9,
        title: 'Note Sitting',
        tradition: 'theravada',
        traditionLabel: '“Sitting, sitting”',
        instruction:
          'Return to a simple note of posture: “sitting, sitting.” If a strong sensation pulls you, note it, then return.',
        subtext:
          'Mahāsi body noting, kept light.',
        durationSeconds: 70,
        breathingPace: 'noting',
        keyConcept: 'Nāmakaraṇa (Mental noting)',
        paliOrJapaneseTerm: {
          term: 'Nisīdati',
          script: 'နိသီဒတိ',
          definition: 'One sits; the posture known as it occurs.',
        },
      },
      {
        id: 'step-4-10',
        stepNumber: 10,
        title: 'Rest as Body',
        tradition: 'comparative',
        traditionLabel: 'Ease in the seat',
        instruction:
          'Let scan and notes go quiet. Remain as this sitting body — weight in the seat, breath wherever it is.',
        subtext:
          'Nothing to improve; just sit.',
        durationSeconds: 60,
        breathingPace: 'open',
        keyConcept: 'Passaddhi (Calm of body)',
      },
    ],
  },
  {
    id: 'module-metta',
    number: 5,
    title: 'Mettā: Boundless Friendliness',
    subtitle: 'A full sit — self, friend, difficult person, all beings — beside Zen boundless vow',
    description:
      'A complete mettā sitting, distinct from the brief closing bow in the lineage module. Friendliness is offered in widening circles, without forcing warmth, and set beside Zen boundless heart and the four vows as orientation rather than magic.',
    estimatedMinutes: 14,
    zenFocus: 'Boundless heart / four vows (四弘誓願) — orientation of sitting, not a spell',
    theravadaFocus: 'Mettā bhāvanā (မေတ္တာဘာဝနာ) — self, friend, neutral, difficult, all beings',
    chimeStyle: 'temple_bell',
    recommendedBinauralFreq: 7.5,
    studyData: {
      title: 'Friendliness as Practice: Mettā Bhāvanā and Zen Boundless Vow',
      subtitle: 'Widening circles of goodwill beside non-dual compassion and the four vows',
      overview:
        'Theravāda mettā is cultivated in widening circles: oneself, a friend, a neutral person, a difficult person, and all beings. The phrases are a vehicle for goodwill, not a demand for forced emotion. Zen approaches this horizon through boundless heart and the bodhisattva vow — “sentient beings are numberless” — an orientation of sitting rather than a technique for producing warmth. This module offers a full sit, distinct from the short dedication in the lineage practice.',
      zenPerspective: {
        traditionName: 'Mahāyāna Zen / Bodhisattva vow',
        lineageOrigin: 'Four Bodhisattva Vows; Dōgen; Chan boundless compassion (jihi / karuṇā)',
        coreConcept: 'Boundless heart and shiguseigan — vow as orientation of sitting',
        canonicalBasis: 'Shiguseigan (四弘誓願), Metta in Mahāyāna as mahākaruṇā, Fukanzazengi’s ease',
        practicalMethod:
          'Sit with the body as it is. Let friendliness be the climate of the field rather than a spotlight on one person. The four vows are recited as an orientation, not as a claim of individual accomplishment. Boundless heart does not require manufactured sweetness.',
        philosophicalAim:
          'Compassion free from a managing self. Vow orients the sit toward all beings without turning the heart into a project of self-improvement.',
        primaryKeyTerms: [
          {
            term: 'Shiguseigan',
            script: '四弘誓願',
            transliteration: 'Shi-gu-seigan',
            definition: 'The four great vows; a facing toward all beings, delusions, dharma, and the way.',
          },
          {
            term: 'Jihi',
            script: '慈悲',
            transliteration: 'Ji-hi',
            definition: 'Compassion and kindness as the climate of practice.',
          },
          {
            term: 'Muhen',
            script: '無辺',
            transliteration: 'Mu-hen',
            definition: 'Without border; friendliness not confined to the liked.',
          },
        ],
        quotes: [
          {
            author: 'Zen Bodhisattva Vow',
            source: 'Shiguseigan',
            text: 'Sentient beings are numberless; I vow to save them. Delusions are inexhaustible; I vow to transform them.',
          },
          {
            author: 'Eihei Dōgen',
            source: 'Shōbōgenzō “Bodaisatta Shishōbō”',
            text: 'Kind speech arises from a loving mind. A loving mind is the source of kind speech.',
          },
        ],
      },
      theravadaPerspective: {
        traditionName: 'Myanmar Theravāda (Mettā bhāvanā)',
        lineageOrigin: 'Karaṇīya Mettā Sutta; Visuddhimagga; Myanmar monastic mettā practice',
        coreConcept: 'Mettā — unbound friendliness cultivated in widening circles',
        canonicalBasis: 'Karaṇīya Mettā Sutta (Sn 1.8), Visuddhimagga mettā chapter, Paṭisambhidāmagga',
        practicalMethod:
          'Begin with oneself, then a friend, a neutral person, someone difficult, and finally all beings. A simple phrase may support the sit: “May you be at ease.” If warmth does not arise, remain with the intention without forcing a feeling. Meet the difficult person honestly without inflating the self.',
        philosophicalAim:
          'To soften ill-will (byāpāda) and dwell in a heart that includes more than the preferred circle, without ignoring genuine difficulty.',
        primaryKeyTerms: [
          {
            term: 'Mettā',
            script: 'မေတ္တာ',
            transliteration: 'Mettā',
            definition: 'Friendliness; goodwill without clinging.',
          },
          {
            term: 'Byāpāda',
            script: 'ဗျာပါဒ',
            transliteration: 'Byāpāda',
            definition: 'Ill-will; the contraction mettā is meant to loosen.',
          },
          {
            term: 'Appamaññā',
            script: 'အပ္ပမညာ',
            transliteration: 'Appamaññā',
            definition: 'The immeasurables; friendliness without a border.',
          },
        ],
        quotes: [
          {
            author: 'Karaṇīya Mettā Sutta',
            source: 'Sutta Nipāta 1.8',
            text: 'Just as a mother would protect her only child with her life, even so toward all beings let one cultivate a boundless heart.',
          },
          {
            author: 'Visuddhimagga',
            source: 'Chapter IX',
            text: 'First one should develop loving-kindness toward oneself. Then toward a dear person, a neutral person, and a hostile person.',
          },
        ],
      },
      comparativeSynthesis: {
        epistemologicalComparison:
          'Theravāda cultivates friendliness through sequential circles so the heart expands naturally. Zen sits in boundlessness and lets vow express that orientation. Both reject friendliness as mere self-congratulation.',
        convergentInsights: [
          'Both aim at a heart that is not only for the liked.',
          'Both treat phrases and vows as supports, not as proof of attainment.',
          'Both return to the seat: friendliness is practiced in a body, not in an idea of being good.',
        ],
        divergentNuances: [
          'Sequence vs. field: mettā often moves person by person; Zen may radiate without a roster.',
          'Phrase vs. vow: Theravāda uses well-wishing lines; Zen uses the four vows as facing.',
          'Feeling vs. orientation: if warmth is absent, Theravāda keeps the intention; Zen keeps sitting in the vow without manufacturing emotion.',
        ],
        scholarlyNote:
          'Keep this sit distinct from the history module’s closing mettā and bodhisattva bow. Those are a dedication. This is the practice itself, walked in circles and then opened.',
      },
    },
    practiceSteps: [
      {
        id: 'step-5-1',
        stepNumber: 1,
        title: 'Settle for Friendliness',
        tradition: 'comparative',
        traditionLabel: 'Seat before phrases',
        instruction:
          'Sit as you are. Feel the seat, the hands, a few breaths. Friendliness begins from here.',
        subtext:
          'No need to manufacture a mood.',
        durationSeconds: 45,
        breathingPace: 'natural',
        keyConcept: 'Arrival',
      },
      {
        id: 'step-5-2',
        stepNumber: 2,
        title: 'Friendliness to Yourself',
        tradition: 'theravada',
        traditionLabel: 'Mettā — oneself',
        instruction:
          'Offer yourself a simple wish: “May I be at ease.” Soft, not inflated.',
        subtext:
          'Mettā starts close to home.',
        durationSeconds: 70,
        breathingPace: 'slow',
        keyConcept: 'Attā (Oneself as recipient)',
        paliOrJapaneseTerm: {
          term: 'Mettā',
          script: 'မေတ္တာ',
          definition: 'Friendliness; here turned first toward the one sitting.',
        },
      },
      {
        id: 'step-5-3',
        stepNumber: 3,
        title: 'A Friend',
        tradition: 'theravada',
        traditionLabel: 'Mettā — dear person',
        instruction:
          'Bring to mind someone for whom friendliness is easy. Wish them ease. Keep the image light.',
        subtext:
          'Warmth without clinging to the story.',
        durationSeconds: 65,
        breathingPace: 'slow',
        keyConcept: 'Piyapuggala (Dear person)',
      },
      {
        id: 'step-5-4',
        stepNumber: 4,
        title: 'A Neutral Person',
        tradition: 'theravada',
        traditionLabel: 'Mettā — neither dear nor difficult',
        instruction:
          'Include someone you neither cherish nor resist — a passerby, a name without charge. Wish them ease.',
        subtext:
          'Evenness of heart.',
        durationSeconds: 65,
        breathingPace: 'natural',
        keyConcept: 'Majjhatta (Neutral person)',
      },
      {
        id: 'step-5-5',
        stepNumber: 5,
        title: 'A Difficult Person',
        tradition: 'theravada',
        traditionLabel: 'Mettā without forcing warmth',
        instruction:
          'If it feels possible, include someone difficult. Wish them ease without rehearsing the conflict.',
        subtext:
          'Stretch carefully; never force.',
        durationSeconds: 70,
        breathingPace: 'slow',
        keyConcept: 'Byāpāda loosened',
        paliOrJapaneseTerm: {
          term: 'Byāpāda',
          script: 'ဗျာပါဒ',
          definition: 'Ill-will; mettā loosens it without demanding a performance of love.',
        },
      },
      {
        id: 'step-5-6',
        stepNumber: 6,
        title: 'Boundless Heart',
        tradition: 'zen',
        traditionLabel: 'Jihi — without a roster',
        instruction:
          'Set the sequence down. Sit in a heart without a list. Friendliness as the weather of the room.',
        subtext:
          'Zen boundlessness after the circles.',
        durationSeconds: 70,
        breathingPace: 'open',
        keyConcept: 'Jihi (Compassion)',
        paliOrJapaneseTerm: {
          term: 'Jihi',
          script: '慈悲',
          definition: 'Kindness and compassion as climate, not as a spotlight.',
        },
      },
      {
        id: 'step-5-7',
        stepNumber: 7,
        title: 'Four Vows',
        tradition: 'zen',
        traditionLabel: 'Shiguseigan — facing, not magic',
        instruction:
          'Quietly face the four vows — beings, delusions, gates, the way. Let them orient the sit.',
        subtext:
          'Orientation, not a speech.',
        durationSeconds: 75,
        breathingPace: 'slow',
        keyConcept: 'Shiguseigan',
        paliOrJapaneseTerm: {
          term: 'Shiguseigan',
          script: '四弘誓願',
          definition: 'The four great vows as orientation of practice.',
        },
      },
      {
        id: 'step-5-8',
        stepNumber: 8,
        title: 'Wish for All Beings',
        tradition: 'theravada',
        traditionLabel: 'Sabbe sattā — all beings',
        instruction:
          'Widen the wish in all directions — near and far. “May all beings be at ease.”',
        subtext:
          'Radiance without display.',
        durationSeconds: 80,
        breathingPace: 'slow',
        keyConcept: 'Sabbe sattā',
        paliOrJapaneseTerm: {
          term: 'Sabbe Sattā',
          script: 'သဗ္ဗေ သတ္တာ',
          definition: 'All beings; the widest circle of friendliness.',
        },
      },
      {
        id: 'step-5-9',
        stepNumber: 9,
        title: 'Return to the Seat',
        tradition: 'comparative',
        traditionLabel: 'Friendliness in this body',
        instruction:
          'Come back to cushion, hands, this room. Friendliness that can return home stays honest.',
        subtext:
          'Ground the heart again.',
        durationSeconds: 50,
        breathingPace: 'natural',
        keyConcept: 'Return',
      },
      {
        id: 'step-5-10',
        stepNumber: 10,
        title: 'Close Without Display',
        tradition: 'comparative',
        traditionLabel: 'A quiet ending',
        instruction:
          'Let the phrases rest. Sit a few breaths without improving the heart. If palms meet, let it be simple.',
        subtext:
          'End quietly.',
        durationSeconds: 50,
        breathingPace: 'open',
        keyConcept: 'Completion',
      },
    ],
  },
  {
    id: 'module-sound',
    number: 6,
    title: 'Sound: Hearing as Object',
    subtitle: 'Zen hearing and sota-noting with Aura’s live mix — headphones optional',
    description:
      'A sit that takes hearing as the object, including this room and Aura’s living sound. Zen rests in hearing without chasing. Theravāda notes “sound, sound” and returns. Silence, like and dislike, and the whole field of hearing are included. Headphones can help you hear the mix; they are not required. This is attention to sound as it is — not a claim that tones repair you.',
    estimatedMinutes: 11,
    zenFocus: 'Monastic hearing / shikantaza ear — sound as the field, not a quarry',
    theravadaFocus: 'Sota / sadda-noting (သောတ / အသံ) — “sound, sound,” then return',
    chimeStyle: 'burmese_kyeezee',
    recommendedBinauralFreq: 8.0,
    studyData: {
      title: 'Hearing as Path: Zen Ear and Sota-Noting',
      subtitle: 'Open listening beside sound as a noted sense-object, with live audio as companion',
      overview:
        'Sound is already present: the room, the live soundscape, a distant passing car, the space between sounds. Zen allows hearing to simply hear — no hunter, no captured object. Myanmar satipaṭṭhāna treats sound as an event at the ear-door: arising, noted, and passing away. Aura’s subtle soundscape can serve as companion in the field. Headphones can help with listening, but sitting with open room sound is equally complete. Practice here is attention to sound as it is, without claiming that sound repairs or treats the person.',
      zenPerspective: {
        traditionName: 'Chan / Sōtō hearing',
        lineageOrigin: '“Who is hearing?” (guanyin / kannon inquiry); Dōgen on sound of the valley; shikantaza',
        coreConcept: 'Hearing as undivided event; the ear not chasing an object',
        canonicalBasis: 'Śūraṅgama hearing practice (Avalokiteśvara); Dōgen “Keisei Sanshoku”; ordinary zazen',
        practicalMethod:
          'Allow sound to come and go without making it a task. Do not search for a special tone in the soundscape. When you notice yourself judging the sound, let the judgment drop. Hearing includes silence. The soundscape is background weather, not medicine.',
        philosophicalAim:
          'To rest as the field in which sound appears, without a listener standing outside it.',
        primaryKeyTerms: [
          {
            term: 'Kannongyō',
            script: '観音',
            transliteration: 'Kan-non / Guanyin',
            definition: 'Contemplation of sound; hearing as a gate of practice.',
          },
          {
            term: 'Keisei',
            script: '渓声',
            transliteration: 'Kei-sei',
            definition: 'The sound of the valley stream; ordinary sound as the way.',
          },
          {
            term: 'Mimi',
            script: '耳',
            transliteration: 'Mimi',
            definition: 'The ear; hearing without a project.',
          },
        ],
        quotes: [
          {
            author: 'Eihei Dōgen',
            source: 'Shōbōgenzō “Keisei Sanshoku”',
            text: 'The sound of the valley stream is the long, broad tongue of the Buddha. The colors of the mountains are the body of the Buddha.',
          },
          {
            author: 'Zen saying',
            source: 'Hearing inquiry',
            text: 'Who is hearing this sound? If you look for the hearer, you find only hearing.',
          },
        ],
      },
      theravadaPerspective: {
        traditionName: 'Myanmar Theravāda (sota-dvāra / sadda)',
        lineageOrigin: 'Salāyatana satipaṭṭhāna; Mahāsi noting of sound; Abhidhamma sense doors',
        coreConcept: 'Sadda as a sense object — noted, then released',
        canonicalBasis: 'Mahāsatipaṭṭhāna (sense bases), Saḷāyatana-vibhaṅga, Mahāsi sound-noting',
        practicalMethod:
          'When a sound becomes prominent, note “hearing, hearing” or “sound, sound.” Refrain from building a narrative around it. When it fades, recognize the quiet. If liking or disliking arises, note that gently as well, then return to hearing or to the breath. The soundscape is another transient object of awareness, not a treatment.',
        philosophicalAim:
          'To see sound as an event at the ear-door: arisen, felt, and passed away — without an owner who is altered or improved by it.',
        primaryKeyTerms: [
          {
            term: 'Sota',
            script: 'သောတ',
            transliteration: 'Sota',
            definition: 'The ear; the hearing faculty.',
          },
          {
            term: 'Sadda',
            script: 'သဒ္ဒ',
            transliteration: 'Sadda',
            definition: 'Sound as a sense object.',
          },
          {
            term: 'Sota-dvāra',
            script: 'သောတဒွါရ',
            transliteration: 'Sota-dvāra',
            definition: 'The ear-door; the meeting of ear, sound, and awareness.',
          },
        ],
        quotes: [
          {
            author: 'Mahāsi Sayadaw',
            source: 'Practical Vipassanā Meditative Exercises',
            text: 'If a sound is heard, note “hearing, hearing.” When the sound ceases, return to the primary object.',
          },
          {
            author: 'Mahāsatipaṭṭhāna Sutta',
            source: 'DN 22',
            text: 'One understands the ear, understands sounds, and understands the fetter that arises dependent on both.',
          },
        ],
      },
      comparativeSynthesis: {
        epistemologicalComparison:
          'Zen lets hearing be the whole event. Theravāda briefly names the event so it is seen and not followed. Aura’s live sound can serve either style: as weather in the field, or as an object to note and leave.',
        convergentInsights: [
          'Both refuse chasing sound as entertainment or as a problem to solve.',
          'Both include silence as part of hearing, not as failure of the mix.',
          'Both treat like and dislike of sound as extra, not as the truth of the tone.',
        ],
        divergentNuances: [
          'Naming vs. not naming: “sound, sound” versus wordless hearing.',
          'Return-path: Theravāda returns to a primary object; Zen may remain in the open ear.',
          'Mix as companion: useful for attention, never presented as a remedy.',
        ],
        scholarlyNote:
          'Headphones can make the studio mix easier to receive. They are optional. If the sound is too much, lower it or sit with the room. Practice is hearing, not being acted upon by a frequency.',
      },
    },
    practiceSteps: [
      {
        id: 'step-6-1',
        stepNumber: 1,
        title: 'Headphones, Optional',
        tradition: 'comparative',
        traditionLabel: 'Receiving the mix',
        instruction:
          'If headphones help you hear Aura’s mix, wear them loosely. If you prefer the room, leave them off.',
        subtext:
          'Tools serve the sit; they are not the sit.',
        durationSeconds: 40,
        breathingPace: 'natural',
        keyConcept: 'Receiving',
      },
      {
        id: 'step-6-2',
        stepNumber: 2,
        title: 'Room and Mix Together',
        tradition: 'comparative',
        traditionLabel: 'Open hearing',
        instruction:
          'Open to whatever is here: the live mix, a chair creak, traffic, your breath. Do not rank them.',
        subtext:
          'Hearing includes the whole field.',
        durationSeconds: 55,
        breathingPace: 'open',
        keyConcept: 'Field of hearing',
      },
      {
        id: 'step-6-3',
        stepNumber: 3,
        title: 'Zen Hearing',
        tradition: 'zen',
        traditionLabel: 'Who is hearing?',
        instruction:
          'Stop hunting for a particular layer. Let sound arrive. If you look for the hearer, notice only hearing.',
        subtext:
          'Open ear, no quarry.',
        durationSeconds: 70,
        breathingPace: 'open',
        keyConcept: 'Kannongyō',
        paliOrJapaneseTerm: {
          term: 'Kannon',
          script: '観音',
          definition: 'Contemplation of sound; hearing as a gate.',
        },
      },
      {
        id: 'step-6-4',
        stepNumber: 4,
        title: 'Note Sound, Sound',
        tradition: 'theravada',
        traditionLabel: 'Sadda noting',
        instruction:
          'When a sound is clear, note softly: “sound, sound.” Then stop naming and listen again.',
        subtext:
          'Mahāsi-style noting for hearing.',
        durationSeconds: 65,
        breathingPace: 'noting',
        keyConcept: 'Sadda',
        paliOrJapaneseTerm: {
          term: 'Sadda',
          script: 'သဒ္ဒ',
          definition: 'Sound as a sense object, briefly named.',
        },
      },
      {
        id: 'step-6-5',
        stepNumber: 5,
        title: 'Return from the Story',
        tradition: 'theravada',
        traditionLabel: 'Noting then return',
        instruction:
          'When the mind leaves hearing to explain or plan, note “thinking,” and come back to sound.',
        subtext:
          'Story is extra; hearing is enough.',
        durationSeconds: 55,
        breathingPace: 'noting',
        keyConcept: 'Return to sota-dvāra',
      },
      {
        id: 'step-6-6',
        stepNumber: 6,
        title: 'Silence as Object',
        tradition: 'zen',
        traditionLabel: 'The gap in hearing',
        instruction:
          'Give as much attention to the spaces between sounds as to the sounds themselves.',
        subtext:
          'Silence is part of the field.',
        durationSeconds: 60,
        breathingPace: 'open',
        keyConcept: 'Stillness in the ear',
      },
      {
        id: 'step-6-7',
        stepNumber: 7,
        title: 'Like and Dislike',
        tradition: 'theravada',
        traditionLabel: 'Vedanā at the ear',
        instruction:
          'When you prefer one layer or resist another, know “liking” or “disliking.” Then return to hearing.',
        subtext:
          'Preference seen, not obeyed.',
        durationSeconds: 60,
        breathingPace: 'noting',
        keyConcept: 'Sota-vedanā',
        paliOrJapaneseTerm: {
          term: 'Vedanā',
          script: 'ဝေဒနာ',
          definition: 'Feeling-tone; here the like or dislike that rides on sound.',
        },
      },
      {
        id: 'step-6-8',
        stepNumber: 8,
        title: 'Whole Field of Hearing',
        tradition: 'comparative',
        traditionLabel: 'Open ear, named or not',
        instruction:
          'Let noting go quiet if you wish. Sit in the whole field: mix, room, silence, the body that hears.',
        subtext:
          'Open awareness of sound.',
        durationSeconds: 70,
        breathingPace: 'open',
        keyConcept: 'Appamāṇa hearing',
      },
      {
        id: 'step-6-9',
        stepNumber: 9,
        title: 'Rest in Hearing',
        tradition: 'comparative',
        traditionLabel: 'Closing the ear-sit',
        instruction:
          'Let practice become simple: sitting, hearing, breathing. If you remove headphones later, keep the same ear.',
        subtext:
          'Carry quiet listening outward.',
        durationSeconds: 50,
        breathingPace: 'natural',
        keyConcept: 'Rest',
      },
    ],
  },
  {
    id: 'module-walking',
    number: 7,
    title: 'Walking: Kinhin & Caṅkama',
    subtitle: 'Sōtō Zen Half-Step Flow vs. Myanmar Mahāsi Six-Phase Stepping',
    description:
      'Walking practice as an unbroken continuum of mindfulness. Sōtō Zen kinhin coordinates upright posture and subtle breath pacing at half a step per breath cycle. Myanmar Mahāsi caṅkama unpacks each step into discrete stages of intention, lifting, moving, dropping, and touching — transforming ordinary locomotion into direct insight into materiality (rūpa) and mental intention (nāma).',
    estimatedMinutes: 10,
    zenFocus: 'Kinhin (経行) — Meditative walking with hands in Shashu; continuous seated presence in kinetic motion',
    theravadaFocus: 'Caṅkama (စင်္ကြံ လျှောက်ခြင်း) — Noting intention and physical movement of lifting, moving, and placing',
    chimeStyle: 'burmese_kyeezee',
    recommendedBinauralFreq: 10.0, // 10.0 Hz Alpha for alert meditative stride
    studyData: {
      title: 'The Dharma of Walking: Kinhin and Caṅkama',
      subtitle: 'Continuous Unhurried Presence (Dōgen) vs. Moment-to-moment Intention Noting (Mahāsi Vipassanā)',
      overview:
        'Walking meditation is not an informal break between periods of seated practice, but a vital training ground where stillness meets kinetic motion. Zen kinhin maintains the ungrasping poise of Shikantaza on foot, stepping half a footlength with each slow exhalation. Myanmar Theravāda caṅkama uses the pathway of walking to dissect the psycho-physical continuum, training the mind to perceive the mental intention (cetanā) that precedes each physical movement and the shifting tactile sensations of pressure, coolness, and release under the foot.',
      zenPerspective: {
        traditionName: 'Sōtō Zen / Chan Kinhin',
        lineageOrigin: 'Eihei Dōgen Zenji (1200–1253 CE), Eihei Shingi (Rules of Purity for Eiheiji), Master Hongzhi Zhengjue',
        coreConcept: 'Kinhin (経行) & Shashu (叉手) — Walking as the living manifestation of Zazen',
        canonicalBasis: 'Eihei Shingi (Kinhin-ki), Fukanzazengi, Shōbōgenzō "Gyōji" (Ceaseless Practice)',
        practicalMethod:
          'Hold the hands in Shashu: fold the left hand into a light fist with the thumb enclosed, rest it against the center of the chest, and cover it with the right palm, forearms parallel to the earth. Lower the gaze forty-five degrees forward. Advance forward half a footlength with each full exhalation. Do not hurry toward a destination; every single footfall is complete and self-contained.',
        philosophicalAim:
          'To demonstrate that practice is not confined to the meditation cushion. In walking, the mountains and rivers walk; the practitioner experiences no division between the traveler, the walking, and the earth.',
        primaryKeyTerms: [
          {
            term: 'Kinhin',
            script: '経行',
            transliteration: 'Kin-hin',
            definition: 'Meditative walking; literally "passing through like warp threads in weaving".',
          },
          {
            term: 'Shashu',
            script: '叉手',
            transliteration: 'Sha-shu',
            definition: 'Hand mudrā held against the sternum during walking and standing meditation.',
          },
          {
            term: 'Issoku-hanpo',
            script: '一息半歩',
            transliteration: 'Is-soku han-po',
            definition: 'One breath, half a step; pacing bodily movement in harmony with natural breathing.',
          },
        ],
        quotes: [
          {
            author: 'Eihei Dōgen Zenji',
            source: 'Shōbōgenzō "Gyōji" (1242 CE)',
            text: 'Walking is itself the ultimate reality. When you walk, there is nothing apart from walking. When you sit, there is nothing apart from sitting.',
          },
          {
            author: 'Master Hongzhi Zhengjue',
            source: 'Cultivating the Empty Field',
            text: 'Silently step, seamlessly adapt. Without leaving your home ground, step by step you manifest the boundless treasury of light.',
          },
        ],
      },
      theravadaPerspective: {
        traditionName: 'Myanmar Theravāda (Caṅkama & Mahāsi Vipassanā)',
        lineageOrigin: 'Venerable Mahāsi Sayadaw (1904–1982), Ledi Sayadaw (1846–1923), Mahāsatipaṭṭhāna Sutta',
        coreConcept: 'Caṅkama (စင်္ကြံ) & Iriyāpatha Satipaṭṭhāna (Mindfulness of the Four Postures)',
        canonicalBasis: 'Mahāsatipaṭṭhāna Sutta (Dīgha Nikāya 22, Iriyāpathababba), Visuddhimagga, Mahāsi Sayadaw "Practical Vipassanā Meditative Exercises"',
        practicalMethod:
          'Designate a straight path of 15 to 25 paces. Clasp hands loosely in front or behind the lower back. Before taking a step, notice the intention to step ("intending, intending"). Slowly lift the foot ("lifting"), carry it forward ("moving"), lower it ("dropping"), make contact with the floor ("touching"), and place weight ("pressing"). At the end of the walkway, pause, notice the intention to turn ("turning"), turn mindfully, and begin anew.',
        philosophicalAim:
          'To directly discern the causal relationship between nāma (mental volition/intention) and rūpa (physical movement and the four elements: earth/pathavī, fire/tejo, water/āpo, wind/vāyo), dissolving the persistent delusion that there is an independent "walker" who walks.',
        primaryKeyTerms: [
          {
            term: 'Caṅkama',
            script: 'စင်္ကြံ',
            transliteration: 'Caṅkama',
            definition: 'Walking meditation; pacing attentively along a designated path.',
          },
          {
            term: 'Iriyāpatha',
            script: 'ဣရိယာပုထ်',
            transliteration: 'Iriyāpatha',
            definition: 'The four natural bodily postures: walking, standing, sitting, and lying down.',
          },
          {
            term: 'Cetanā',
            script: 'စေတနာ',
            transliteration: 'Cetanā',
            definition: 'Mental volition; the intentional impulse that precedes physical movement.',
          },
        ],
        quotes: [
          {
            author: 'Mahāsi Sayadaw',
            source: 'Practical Vipassanā Meditative Exercises',
            text: 'When walking, the meditator should observe: as the foot lifts, note "lifting"; as it pushes forward, note "moving"; as it comes down, note "dropping". Perceive the actual tactile sensations as they arise and pass away.',
          },
          {
            author: 'Mahāsatipaṭṭhāna Sutta',
            source: 'Dīgha Nikāya 22',
            text: 'When walking, one understands: "I am walking"; when standing, one understands: "I am standing". Thus one abides contemplating the body in the body.',
          },
        ],
      },
      comparativeSynthesis: {
        epistemologicalComparison:
          'Zen walks in uninterrupted stillness where each half-step embodies the whole universe; Myanmar Theravāda analytically examines the micro-moments of intention and sensation to deconstruct the illusion of an ego-agent.',
        convergentInsights: [
          'Both establish that mindful walking is an equal, indispensable pillar of spiritual practice alongside sitting.',
          'Both emphasize slow, conscious movement that breaks automatic habitual velocity.',
          'Both reveal that walking requires no destination; the pathway itself is the locus of awakening.',
        ],
        divergentNuances: [
          'Hand Mudrā: Zen maintains precise chest mudrā (shashu); Theravāda allows clasped hands in front or behind the lower back for ease.',
          'Movement Rhythm: Zen anchors one step to one complete exhalation; Theravāda articulates up to six discrete mental labels per step (intending, lifting, pushing, dropping, touching, pressing).',
          'Conceptual Frame: Zen actualizes wholeness in motion; Theravāda cultivates analytical discernment of mental intention versus physical matter.',
        ],
        scholarlyNote:
          'Practitioners often find that alternating between seated meditation and walking meditation restores physical vigor, prevents mental torpor (thina-middha), and bridges contemplative lucidity directly into the activities of daily life.',
      },
    },
    practiceSteps: [
      {
        id: 'step-7-1',
        stepNumber: 1,
        title: 'Find the Walking Path',
        tradition: 'comparative',
        traditionLabel: 'The Dedicated Walkway (Caṅkama-patha)',
        instruction:
          'Stand at the beginning of a straight line of 10 to 20 paces. Rest hands in front or behind the back (or fold them in Zen shashu against the chest). Let the gaze soften downward about six feet ahead.',
        subtext:
          'Upright poise in standing is the foundation for conscious stepping.',
        durationSeconds: 45,
        breathingPace: 'natural',
        keyConcept: 'Iriyāpatha (Postural Stability)',
        paliOrJapaneseTerm: {
          term: 'Iriyāpatha',
          script: 'ဣရိယာပုထ်',
          definition: 'Mindful posture; establishing physical balance before locomotion begins.',
        },
      },
      {
        id: 'step-7-2',
        stepNumber: 2,
        title: 'Feel the Soles of the Feet',
        tradition: 'theravada',
        traditionLabel: 'Myanmar Theravada (Pathavī-dhātu)',
        instruction:
          'Before moving, feel the weight of the entire body resting upon the soles. Notice the pressure against the floor, hardness or softness, warmth or coolness.',
        subtext:
          'The earth element (pathavī) experienced directly through physical contact.',
        durationSeconds: 45,
        breathingPace: 'natural',
        keyConcept: 'Pathavī-dhātu (Earth Element)',
      },
      {
        id: 'step-7-3',
        stepNumber: 3,
        title: 'Notice the Intention to Move',
        tradition: 'theravada',
        traditionLabel: 'Mahāsi Noting (Cetanā Recognition)',
        instruction:
          'Before lifting a foot, become aware of the quiet mental intention to step. Note silently “intending, intending.” Notice how the mind leads and the body follows.',
        subtext:
          'Recognizing the subtle distinction between the mental volition (nāma) and the physical act (rūpa).',
        durationSeconds: 50,
        breathingPace: 'noting',
        keyConcept: 'Cetanā (Volitional Intention)',
        paliOrJapaneseTerm: {
          term: 'Cetanā',
          script: 'စေတနာ',
          definition: 'The mental impulse of intention that precedes physical action.',
        },
      },
      {
        id: 'step-7-4',
        stepNumber: 4,
        title: 'Lifting and Moving',
        tradition: 'theravada',
        traditionLabel: 'Mahāsi Noting (Vāyo-dhātu)',
        instruction:
          'Slowly lift the heel and toes, noting “lifting.” Move the foot forward through the air, noting “moving.” Feel the lightness and motion of the wind element.',
        subtext:
          'The foot suspended in space — sensations of tension and forward trajectory.',
        durationSeconds: 60,
        breathingPace: 'noting',
        keyConcept: 'Vāyo-dhātu (Wind Element in Motion)',
      },
      {
        id: 'step-7-5',
        stepNumber: 5,
        title: 'Dropping and Pressing',
        tradition: 'theravada',
        traditionLabel: 'Mahāsi Noting (Phassa & Bhāro)',
        instruction:
          'Lower the foot, noting “dropping.” As the sole meets the ground, note “touching.” As your weight shifts onto it, note “pressing.”',
        subtext:
          'Grounding each step fully before initiating the next movement.',
        durationSeconds: 60,
        breathingPace: 'noting',
        keyConcept: 'Phassa (Sensory Touch)',
      },
      {
        id: 'step-7-6',
        stepNumber: 6,
        title: 'One Breath, Half a Step',
        tradition: 'zen',
        traditionLabel: 'Sōtō Zen Kinhin (Issoku-hanpo)',
        instruction:
          'Now soften mental labels. Step half a foot length forward with each calm out-breath. Pause gently on the in-breath with weight balanced across both feet.',
        subtext:
          'Walking not to arrive anywhere, but walking as the uninterrupted unfolding of Zazen.',
        durationSeconds: 75,
        breathingPace: 'slow',
        keyConcept: 'Issoku-hanpo (一息半歩)',
        paliOrJapaneseTerm: {
          term: 'Issoku-hanpo',
          script: '一息半歩',
          definition: 'One breath, half a step; the harmonized cadence of Sōtō Zen kinhin.',
        },
      },
      {
        id: 'step-7-7',
        stepNumber: 7,
        title: 'The Mindful Turn',
        tradition: 'comparative',
        traditionLabel: 'End of the Line (Āvattana)',
        instruction:
          'When reaching the end of your walkway, come to a complete standstill. Note “stopping, stopping.” Notice the intention to turn. Pivot slowly in small arc steps, then stand centered.',
        subtext:
          'Transitions reveal where mindfulness tends to lapse into automation.',
        durationSeconds: 50,
        breathingPace: 'natural',
        keyConcept: 'Āvattana (Conscious Turning)',
      },
      {
        id: 'step-7-8',
        stepNumber: 8,
        title: 'Continuous Presence on Foot',
        tradition: 'comparative',
        traditionLabel: 'Integration (Gyōji · အမြဲမပြတ် သတိ)',
        instruction:
          'Walk back along the path at an easy, natural pace. Let walking, breathing, and room sounds merge into one living field of awareness.',
        subtext:
          'Carry this grounded poise into every step you take off the cushion.',
        durationSeconds: 60,
        breathingPace: 'open',
        keyConcept: 'Gyōji (Continuous Practice)',
      },
    ],
  },
  {
    id: 'module-emptiness',
    number: 8,
    title: 'Emptiness: Śūnyatā & Suññatā',
    subtitle: 'Zen Heart Sutra Non-Duality vs. Theravāda Anattā & Voidness',
    description:
      'An inquiry into the core teaching of emptiness. Sōtō Zen reveals emptiness not as blank nothingness, but as the boundless, interconnected suchness of all form (Rūpaṃ śūnyatā). Myanmar Theravāda investigates suññatā through anattā — systematically observing how all five aggregates are empty of an enduring soul, owner, or permanent essence.',
    estimatedMinutes: 12,
    zenFocus: 'Kū (空) — Form is emptiness, emptiness is form; boundless non-dual spaciousness',
    theravadaFocus: 'Suññatā & Anattā (သုညတ / အနတ္တ) — Empty of a permanent self, owner, or controller',
    chimeStyle: 'temple_bell',
    recommendedBinauralFreq: 7.83, // 7.83 Hz Schumann Resonance for vast open stillness
    studyData: {
      title: 'The Great Open Ground: Śūnyatā and Suññatā',
      subtitle: 'The Non-Dual Sky of the Heart Sutra vs. The Deconstructive Voidness of the Pali Canon',
      overview:
        'Emptiness is the apex and foundational insight of both Buddhist traditions, guarding against both nihilism and eternalism. In Zen, emptiness (śūnyatā / kū) points to the radical interdependence and transparency of reality: form is not separate from openness, and thoughts, sounds, and breath are the dynamic play of luminous emptiness. In Myanmar Theravāda, suññatā is contemplated through the lens of non-self (anattā) and dependent origination (paṭiccasamuppāda): investigating each arising phenomenon to realize it is void of self, devoid of stability, and free from an internal commander.',
      zenPerspective: {
        traditionName: 'Mahāyāna Zen / Prajñāpāramitā',
        lineageOrigin: 'Avalokiteśvara Bodhisattva, Master Huineng (638–713 CE), Eihei Dōgen (Genjōkōan)',
        coreConcept: 'Kū (空) & Rūpaṃ Śūnyatā (色即是空 — Form is Emptiness)',
        canonicalBasis: 'Heart Sutra (Prajñāpāramitā Hṛdaya), Diamond Sutra (Vajracchedikā), Dōgen "Genjōkōan"',
        practicalMethod:
          'Rest as open, unbound presence. When sounds, body sensations, or thoughts arise, recognize that they lack solid, independent existence. They emerge from stillness and dissolve into stillness like patterns in water. Do not try to blank the mind or grasp at empty space; simply allow all experiences to reveal their natural ungrabable transparency.',
        philosophicalAim:
          'Dissolution of the dualistic boundary between subject and object, inside and outside, samsara and nirvana. Experiencing the original radiance of things just as they are (tathatā / suchness).',
        primaryKeyTerms: [
          {
            term: 'Kū',
            script: '空',
            transliteration: 'Kū / Śūnyatā',
            definition: 'Emptiness; the open, ungraspable, interdependent nature of all phenomena.',
          },
          {
            term: 'Genjōkōan',
            script: '現成公案',
            transliteration: 'Gen-jō-kō-an',
            definition: 'Actualization of fundamental reality in immediate, everyday experience.',
          },
          {
            term: 'Shin',
            script: '心',
            transliteration: 'Shin / Citta',
            definition: 'The boundless luminous mind before dualistic discrimination arises.',
          },
        ],
        quotes: [
          {
            author: 'Heart Sutra',
            source: 'Prajñāpāramitā Hṛdaya',
            text: 'Form does not differ from emptiness; emptiness does not differ from form. That which is form is emptiness; that which is emptiness is form. The same is true of feelings, perceptions, impulses, and consciousness.',
          },
          {
            author: 'Sixth Patriarch Huineng',
            source: 'Platform Sutra (8th Century CE)',
            text: 'Fundamentally there is not a single thing; where can dust alight? When the mind is free from clinging, the pure nature of reality displays itself.',
          },
        ],
      },
      theravadaPerspective: {
        traditionName: 'Myanmar Theravāda (Suññatā & Anattā Lineage)',
        lineageOrigin: 'Venerable Mahāsi Sayadaw, Mogok Sayadaw (1899–1962), Ledi Sayadaw (1846–1923)',
        coreConcept: 'Suññatā (သုညတ) & Anattā (အနတ္တ) — Void of an abiding self or owner',
        canonicalBasis: 'Cūḷasuññata Sutta (Majjhima Nikāya 121), Anattalakkhaṇa Sutta (Saṃyutta Nikāya 22.59), Visuddhimagga',
        practicalMethod:
          'Examine each experiential component: bodily feeling, perception, mental formation, consciousness. Note them clearly as they rise and vanish. Ask quietly in direct observation: Can any of these be commanded to endure? Is there a central owner behind them? Seeing their constant cessation (bhaṅga), realize they are empty of self-entity (atta-suñña).',
        philosophicalAim:
          'Disenchantment with identification (nibbidā), release from grasping (virāga), and cessation of suffering through realizing the unconditioned peace of Nibbāna.',
        primaryKeyTerms: [
          {
            term: 'Suññatā',
            script: 'သုညတ',
            transliteration: 'Suññatā',
            definition: 'Voidness, emptiness; free from permanent selfhood, substance, or ownership.',
          },
          {
            term: 'Anattā',
            script: 'အနတ္တ',
            transliteration: 'Anattā',
            definition: 'Non-self; the complete absence of an autonomous controller in any phenomenon.',
          },
          {
            term: 'Paṭiccasamuppāda',
            script: 'ပဋိစ္စသမုပ္ပါဒ်',
            transliteration: 'Paṭiccasamuppāda',
            definition: 'Dependent origination; the causal interrelationship of all conditioned phenomena.',
          },
        ],
        quotes: [
          {
            author: 'Suññatā Sutta',
            source: 'Majjhima Nikāya 121',
            text: 'Whatever is not there, one regards as void of that; whatever remains, one knows as present: "This is present." Thus there is entry into emptiness that is undeflected and pure.',
          },
          {
            author: 'Mogok Sayadaw',
            source: 'Discourses on Dependent Origination',
            text: 'All phenomena are merely arising and dissolving. When one sees this continuous passing, the illusion of an unchanging person collapses. What remains is only cause and effect.',
          },
        ],
      },
      comparativeSynthesis: {
        epistemologicalComparison:
          'Zen views emptiness as the affirmative, unconditioned totality of living experience; Theravāda uses emptiness as an empirical scalpel to sever self-attachment and craving across the five aggregates.',
        convergentInsights: [
          'Both emphatically reject nihilism (ucchedavāda) and eternalism (sassatavāda).',
          'Both affirm that suffering arises exclusively from mistaking empty, impermanent events for an enduring ego.',
          'Both locate the ultimate peace not in escaping the world, but in awakening to the unconditioned nature of the present moment.',
        ],
        divergentNuances: [
          'Affirmative Radiant Void vs. Analytical Deconstructive Void: Zen embraces form as emptiness itself; Theravāda dissects phenomena into transient mental and material elements (nāma-rūpa).',
          'Practice Language: Zen employs poetry, paradox, and immediate pointing; Theravāda relies on systematic categorization of the aggregates and causal links.',
          'Culmination Frame: Zen emphasizes the original completeness of the ordinary mind; Theravāda maps the progressive disenchantment leading to the unconditioned element (Asaṅkhata-dhātu).',
        ],
        scholarlyNote:
          'Far from cold indifference, the realization of emptiness in both traditions unlocks boundless compassion: when there is no rigid ego-fortress to defend, empathy for all beings arises effortlessly and unobstructed.',
      },
    },
    practiceSteps: [
      {
        id: 'step-8-1',
        stepNumber: 1,
        title: 'The Open Horizon',
        tradition: 'zen',
        traditionLabel: 'Boundless Posture (Kū no Zazen)',
        instruction:
          'Sit in upright, relaxed stillness. Allow the boundary between the skin and the surrounding room to soften. Rest like the vast open sky through which clouds drift.',
        subtext:
          'Awareness is not a box enclosed within the skull, but the open space in which all events occur.',
        durationSeconds: 45,
        breathingPace: 'slow',
        keyConcept: 'Kū (Boundless Space)',
        paliOrJapaneseTerm: {
          term: 'Kū',
          script: '空',
          definition: 'Emptiness; space devoid of boundary or self-imprisonment.',
        },
      },
      {
        id: 'step-8-2',
        stepNumber: 2,
        title: 'Clouds in the Open Sky',
        tradition: 'comparative',
        traditionLabel: 'Witnessing the Flow (Anattā & Hishiryō)',
        instruction:
          'Allow thoughts, memories, and ambient sounds to appear without pushing them away or holding onto them. Notice how each thought arises from silence and returns to silence.',
        subtext:
          'Thoughts require no owner to arise and no effort to dissolve.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Hishiryō (Non-Thinking)',
      },
      {
        id: 'step-8-3',
        stepNumber: 3,
        title: 'The Five Streams',
        tradition: 'theravada',
        traditionLabel: 'Myanmar Theravada (Pañcakkhandhā Noting)',
        instruction:
          'Gently observe: physical sensations (rūpa), pleasant or unpleasant feelings (vedanā), perceptions (saññā), mental urges (saṅkhāra), and consciousness (viññāṇa). Each is constantly changing.',
        subtext:
          'None of the five aggregates remain still for even a single second.',
        durationSeconds: 70,
        breathingPace: 'noting',
        keyConcept: 'Pañcakkhandhā (Five Aggregates)',
        paliOrJapaneseTerm: {
          term: 'Khandha',
          script: 'ခန္ဓာ',
          definition: 'The five aggregates of clinging that comprise empirical experience.',
        },
      },
      {
        id: 'step-8-4',
        stepNumber: 4,
        title: 'Looking for the Observer',
        tradition: 'comparative',
        traditionLabel: 'Inquiry into Non-Self (Anattā-anupassanā)',
        instruction:
          'Look backward toward the one who is looking. Is there a physical center, a permanent watcher, or a thinker? Or is there simply seeing, hearing, knowing?',
        subtext:
          'There is experiencing, but no enduring entity behind experience.',
        durationSeconds: 60,
        breathingPace: 'open',
        keyConcept: 'Anattā (Non-Self)',
      },
      {
        id: 'step-8-5',
        stepNumber: 5,
        title: 'Form is Emptiness',
        tradition: 'zen',
        traditionLabel: 'Prajñāpāramitā (Rūpaṃ Śūnyatā)',
        instruction:
          'Feel the solid sensations in the legs, spine, and breath. Notice how under close observation, solidity turns into tingling, pulsing, vibrating energy without a fixed boundary.',
        subtext:
          'What seems solid is empty of fixed essence.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Rūpaṃ Śūnyatā (色即是空)',
        paliOrJapaneseTerm: {
          term: 'Rūpaṃ Śūnyatā',
          script: '色即是空',
          definition: 'Form is emptiness; matter is transparent and devoid of separate selfhood.',
        },
      },
      {
        id: 'step-8-6',
        stepNumber: 6,
        title: 'Emptiness is Form',
        tradition: 'zen',
        traditionLabel: 'Prajñāpāramitā (Śūnyatāiva Rūpam)',
        instruction:
          'Now recognize that this openness is not blank nothingness. Openness expresses itself vividly as the breath, the chiming bell, the room temperature, and the heartbeat.',
        subtext:
          'Emptiness is the mother of all living forms.',
        durationSeconds: 60,
        breathingPace: 'open',
        keyConcept: 'Śūnyatāiva Rūpam (空即是色)',
      },
      {
        id: 'step-8-7',
        stepNumber: 7,
        title: 'Resting in Suchness',
        tradition: 'comparative',
        traditionLabel: 'Tathatā / Suññatā Vihāra',
        instruction:
          'Let go of all technique and all searching. Rest in things as they are. Nothing to acquire, nothing to eliminate. Peaceful, awake, and transparent.',
        subtext:
          'Dwelling in emptiness is dwelling in joyful unburdened clarity.',
        durationSeconds: 70,
        breathingPace: 'natural',
        keyConcept: 'Tathatā (Suchness)',
        paliOrJapaneseTerm: {
          term: 'Tathatā',
          script: 'တထတာ',
          definition: 'Suchness; the unconditioned reality of phenomena just as they are.',
        },
      },
      {
        id: 'step-8-8',
        stepNumber: 8,
        title: 'Radiant Compassion',
        tradition: 'comparative',
        traditionLabel: 'Closing Dedication (Karuṇā & Puññānumodanā)',
        instruction:
          'From this ungraspable open ground, allow a quiet wish for the freedom and peace of all living beings to radiate in all directions. Open the eyes gently.',
        subtext:
          'Emptiness and compassion are two wings of a single bird.',
        durationSeconds: 50,
        breathingPace: 'natural',
        keyConcept: 'Mahā-karuṇā (Great Compassion)',
      },
    ],
  },
];
