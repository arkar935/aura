import { MeditationModule } from './types';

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
        'Meditation upon the breath represents the primary gateway in both Buddhist traditions, yet their epistemological approaches diverge radically. Zen treats the breath not as an object to be monitored by a subject, but as the natural manifestation of inherent Buddha-nature. Myanmar Theravada treats the breath as a dynamic tactile aggregate of the wind element (vayo-dhātu), to be systematically noted to dismantle the illusion of a solid self.',
      zenPerspective: {
        traditionName: 'Sōtō Zen / Chan Buddhism',
        lineageOrigin: 'Eihei Dōgen (1200–1253 CE), Master Hongzhi Zhengjue, Master Baizhang Huaihai',
        coreConcept: 'Shikantaza (只管打坐) & Shinjin Datsuraku (身心脱落 — Dropping Body and Mind)',
        canonicalBasis: 'Fukanzazengi (Universal Guide to Zazen), Shōbōgenzō (Treasury of the True Dharma Eye), Sandōkai',
        practicalMethod:
          'Sit in upright stillness. Do not count the breaths; do not fixate on the nostrils or the belly. Allow the breath to breathe itself. When thoughts arise, do not pursue them or push them away. Awareness is spacious, panoramic, and non-grasping. Zazen is not a method to attain enlightenment; sitting itself is the actualization of enlightenment (shusho itto).',
        philosophicalAim:
          'Realization of Non-Duality (Advaya) and Original Enlightenment (Hongaku). The illusion of a meditator watching a breath collapses into unified reality.',
        primaryKeyTerms: [
          {
            term: 'Shikantaza',
            script: '只管打坐',
            transliteration: 'Shikan-taza',
            definition: 'Nothing but precisely sitting; objectless, purposeless seated meditation.',
          },
          {
            term: 'Shinjin Datsuraku',
            script: '身心脱落',
            transliteration: 'Shinjin datsuraku',
            definition: 'The casting off of body and mind; total liberation from self-grasping.',
          },
          {
            term: 'Hishiryō',
            script: '非思量',
            transliteration: 'Hi-shiryō',
            definition: 'Thinking of not-thinking; pure awareness beyond conceptual cognition.',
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
          'Anchor attention firmly on the physical expansion and contraction of the abdomen caused by the breath. Mentally note "rising" from the start to the end of the expansion, and "falling" from the start to the end of contraction. If an itch, sound, thought, or sensation arises, turn awareness toward it, note it 2–3 times (e.g., "itching, itching", "thinking, thinking"), and immediately return to the primary anchor.',
        philosophicalAim:
          'Systematic development of Momentary Concentration (Khanika Samādhi) to penetrate the Five Aggregates (Khandhas) and directly realize the Three Marks of Existence (Anicca, Dukkha, Anattā), culminating in the 16 Stages of Insight Knowledge (Vipassanā-ñāṇa).',
        primaryKeyTerms: [
          {
            term: 'Anāpānasati',
            script: 'အာနာပါနဿတိ',
            transliteration: 'Ānāpānasati',
            definition: 'Mindfulness of in-and-out breathing; direct sensory tracking of breath dynamics.',
          },
          {
            term: 'Vayo-dhātu',
            script: 'ဝါယောဓာတ်',
            transliteration: 'Vāyo-dhātu',
            definition: 'The Wind/Air element; the tactile qualities of pressure, movement, tension, and release.',
          },
          {
            term: 'Sammasana-ñāṇa',
            script: 'သမ္မသနဉာဏ်',
            transliteration: 'Sammasana-ñāṇa',
            definition: 'Knowledge of comprehension; discerning the momentary rise and fall of all sensations.',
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
          'Where Myanmar Theravada employs high-resolution micro-analysis (deconstructing phenomena into distinct discrete temporal frames through active noting), Zen applies radical holistic synthesis (resting in the undivided field before the split of subject and object).',
        convergentInsights: [
          'Both reject intellectual rumination in favor of immediate, somatic direct experience in the present instant.',
          'Both reveal that there is no independent, solid "soul" or "ego" controlling the respiratory mechanism.',
          'Both establish unshakeable inner equanimity (Upekkhā / Upekkha) towards pleasant, unpleasant, and neutral physical feelings.',
        ],
        divergentNuances: [
          'Anchor vs. Field: Myanmar style uses a strict local anchor (the abdominal wall or nasal tip); Sōtō Zen drops the anchor into the entire bodily-environmental field.',
          'Active Labeling vs. Wordless Presence: Mahāsi utilizes silent descriptive naming ("rising", "falling") as an energetic tether; Zen strictly avoids any secondary verbalization.',
          'Linear Stages vs. Sudden Wholeness: Theravada maps a progressive staircase of 16 Vipassanā knowledges; Zen emphasizes that every single seated breath is complete in itself.',
        ],
        scholarlyNote:
          'Practitioners frequently discover that starting a meditation session with the Myanmar noting technique quickly cuts through mental agitation, creating the concentrated foundation upon which Zen objectless open awareness can naturally blossom.',
      },
    },
    practiceSteps: [
      {
        id: 'step-1-1',
        stepNumber: 1,
        title: 'Spinal Alignment & Grounding',
        tradition: 'comparative',
        traditionLabel: 'Foundational Posture (Āsana / Zazen)',
        instruction:
          'Settle into your meditation posture. Ground your sit-bones evenly into the cushion or chair. Lengthen your spine upward, aligning the crown of your head with the sky while relaxing the shoulders downward.',
        subtext:
          'In both Dōgen’s Fukanzazengi and the Visuddhimagga, the upright physical posture is the stable container for mental liberation.',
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
        title: 'Three Harmonizing Cleansing Breaths',
        tradition: 'comparative',
        traditionLabel: 'Transition to Stillness',
        instruction:
          'Take three deep, full inhalations through your nose, expanding the chest and belly. Exhale slowly and softly through parted lips, letting go of all physiological and cognitive tension.',
        subtext:
          'Releasing external worldly preoccupations. Acknowledge your intention to cultivate pure awareness.',
        durationSeconds: 45,
        breathingPace: 'slow',
        keyConcept: 'Passaddhi (Tranquility)',
      },
      {
        id: 'step-1-3',
        stepNumber: 3,
        title: 'Sensory Contact at the Nostril Tip',
        tradition: 'theravada',
        traditionLabel: 'Myanmar Theravada (Phassa Awareness)',
        instruction:
          'Rest your attention at the threshold of the nostrils or upper lip. Notice the subtle friction of the incoming cool air and the outgoing warm air without altering the rhythm.',
        subtext:
          'This is the classical Pa-Auk / Anāpānasati touch-point (phassa), sharpening the mind like the tip of a needle.',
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
        title: 'Locating the Abdominal Expansion',
        tradition: 'theravada',
        traditionLabel: 'Mahāsi Vipassanā Tradition',
        instruction:
          'Shift your primary awareness downward into the abdomen, two inches below the navel. Feel the physical expansion as you inhale, and the deflation as you exhale.',
        subtext:
          'You are not visualizing the stomach; you are feeling the actual somatic sensations of pressure, tautness, and warmth.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Vāyo-dhātu (Wind Element)',
      },
      {
        id: 'step-1-5',
        stepNumber: 5,
        title: 'Applying Mental Noting: "Rising, Falling"',
        tradition: 'theravada',
        traditionLabel: 'Mahāsi Noting Method (မဟာစည် မှတ်နည်း)',
        instruction:
          'As the abdomen expands, mentally note softly inside your mind: "Rising". As the abdomen contracts, mentally note: "Falling". Keep the mental label synchronized with the physical movement.',
        subtext:
          'The mental note acts as a guide wire, preventing the monkey-mind from straying into past memories or future anxieties.',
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
        title: 'Dissecting the Beginning, Middle, & End',
        tradition: 'theravada',
        traditionLabel: 'Insight into Momentariness (Khaṇika)',
        instruction:
          'Look closer at each "Rising". Can you feel where the movement starts? Where it reaches peak tension? Where it dissolves? Observe that "Rising" is not one solid thing, but a stream of micro-sensations.',
        subtext:
          'Here begins Sammasana-ñāṇa: the direct realization that the physical world is composed of rapidly rising and dissolving sparks of energy.',
        durationSeconds: 75,
        breathingPace: 'noting',
        keyConcept: 'Udayabbaya (Arising and Passing Away)',
      },
      {
        id: 'step-1-7',
        stepNumber: 7,
        title: 'Releasing the Verbal Label',
        tradition: 'comparative',
        traditionLabel: 'Bridge: Moving Beyond Language',
        instruction:
          'Gently quiet the internal words "Rising" and "Falling". Retain the direct, vivid feeling of the breath moving through your lower dantian / hara without speaking internally.',
        subtext:
          'Stepping from conceptual designation (Paññatti) to pure experiential reality (Paramattha).',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Paramattha Dhamma (Ultimate Reality)',
      },
      {
        id: 'step-1-8',
        stepNumber: 8,
        title: 'Expanding the Field: Sōtō Shikantaza',
        tradition: 'zen',
        traditionLabel: 'Zen Shikantaza (只管打坐)',
        instruction:
          'Drop the focal point entirely. Do not confine awareness to the abdomen or the nose. Allow awareness to expand like the open sky, encompassing the whole body, sounds in the room, and the subtle movement of breath.',
        subtext:
          'Dōgen taught: "Do not try to make a Buddha. Sitting itself is the total dynamic unfolding of reality (Genjōkōan)."',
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
        title: 'Non-Dual Breath: The Universe Breathes',
        tradition: 'zen',
        traditionLabel: 'Zen / Shinjin Datsuraku',
        instruction:
          'Notice that you do not "breathe". The breath simply occurs. There is no inside meditator and outside world. The whole cosmos breathes through this open posture.',
        subtext:
          'Rest in Hishiryō (thinking of not-thinking). Pure, unconditioned presence without seeking any result.',
        durationSeconds: 90,
        breathingPace: 'open',
        keyConcept: 'Shinjin Datsuraku (Dropping Body & Mind)',
      },
      {
        id: 'step-1-10',
        stepNumber: 10,
        title: 'Integration & Dedication of Merit',
        tradition: 'comparative',
        traditionLabel: 'Puññadāna / Bodhisattva Dedication',
        instruction:
          'Gently deepen your breath. Bring awareness back to the contact of your hands and feet. Quietly dedicate the clarity, peace, and merit of this sitting to the liberation of all sentient beings.',
        subtext:
          'Theravada: "Sabbe sattā sukhi hontu" (May all beings be well). Zen: "Sentient beings are numberless; I vow to save them all."',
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
        'When thoughts, emotions, and memories surge during meditation, how should the practitioner respond? Zen points directly to the pristine nature of the Mind itself—like a mirror that reflects mountains and rivers without being stained by them. Myanmar Theravada directs the practitioner to turn the laser of mindfulness onto the thought itself, noting its arising (uppāda), observing its instantaneous decay (bhaṅga), and recognizing that no thinker exists behind the thought.',
      zenPerspective: {
        traditionName: 'Chan / Rinzai & Sōtō Zen Traditions',
        lineageOrigin: 'The Sixth Patriarch Huineng (638–713 CE), Master Linji Yixuan, Master Takuan Sōhō',
        coreConcept: 'Mushin (無心 — No-Mind), Wunian (無念 — No-Thought), & Apratiṣṭhita (Non-Abiding)',
        canonicalBasis: 'The Platform Sutra of Huineng, The Diamond Sutra (Vajracchedikā Prajñāpāramitā), The Heart Sutra',
        practicalMethod:
          'Do not suppress thoughts; do not cling to thoughts. Let thoughts arise and vanish like clouds drifting across the blue sky. The sky is never harmed by clouds. Huineng declared: "To have thought while remaining free from thought is called No-Thought (Wunian). In the midst of all situations, the mind remains unattached."',
        philosophicalAim:
          'Direct realization of Emptiness (Śūnyatā) and Original Luminous Mind (Prabhāsvara-citta). Transcending conceptual dualism between thinker and thought.',
        primaryKeyTerms: [
          {
            term: 'Mushin',
            script: '無心',
            transliteration: 'Mu-shin / Wuxin',
            definition: 'State of mind unaffected by emotion or conceptual bias; fluid, spontaneous, unfettered.',
          },
          {
            term: 'Wunian',
            script: '無念',
            transliteration: 'Wu-nian',
            definition: 'No-thought; awareness devoid of attachment and conceptual fabrication.',
          },
          {
            term: 'Fudōshin',
            script: '不動心',
            transliteration: 'Fu-dō-shin',
            definition: 'Immovable mind; stability that is not rigid, but like flowing water.',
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
          'Observe the mental event the instant it occurs. Note it precisely: "thinking, thinking", "remembering, remembering", "planning, planning". Observe that the thought is an ephemeral wave of consciousness (citta) with its mental factors (cetasikas). Note how it appears, lingers for a fraction of a second, and dissolves into nothingness. See that there is no "self" owning the thought.',
        philosophicalAim:
          'Cittānupassanā (Contemplation of the Mind). Severing the illusion of continuity (Santati-paññatti) to extinguish clinging and attain Nibbāna (the unconditioned peace).',
        primaryKeyTerms: [
          {
            term: 'Anicca',
            script: 'အနိစ္စ',
            transliteration: 'A-nicca',
            definition: 'The fundamental truth of impermanence, inconstancy, and relentless flux.',
          },
          {
            term: 'Anattā',
            script: 'အနတ္တ',
            transliteration: 'An-attā',
            definition: 'Non-self; the total absence of a permanent, unchanging soul or independent controller.',
          },
          {
            term: 'Bhaṅga-ñāṇa',
            script: 'ဘင်္ဂဉာဏ်',
            transliteration: 'Bhaṅga-ñāṇa',
            definition: 'Insight knowledge into dissolution: directly witnessing the continuous vanishing of phenomena.',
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
          'Zen treats thoughts as ripples upon an ocean of primordial clarity, advising the meditator to remain as the vast water rather than wrestling with the ripples. Myanmar Theravada provides the scientific microscope, encouraging the meditator to dissect the chemical composition of each ripple until its illusory substance evaporates.',
        convergentInsights: [
          'Both agree that thoughts are empty of inherent, permanent existence.',
          'Both emphasize that suffering arises from clinging to pleasant thoughts and resisting unpleasant thoughts.',
          'Both teach that you are not your thoughts—consciousness is fundamentally unobstructed.',
        ],
        divergentNuances: [
          'Direct Deconstruction vs. Radiant Non-Interference: Mahāsi directly confronts the thought with a naming note ("planning", "imagining"); Zen treats the thought as transparent smoke, allowing it to dissipate without any intervention.',
          'Abhidhamma Psychological Taxonomy vs. Poetic Radical Directness: Theravada relies on sophisticated psychological mapping (cittas, cetasikas); Zen cuts through all conceptual analysis with paradoxical koans and silent presence.',
          'Linear Stages of Insight vs. Everyday Mind is the Way: Theravada cultivates progressive stages of insight leading up to cessation; Zen asserts that ordinary, unstained awareness in daily tasks (chopping wood, carrying water) is itself enlightenment.',
        ],
        scholarlyNote:
          'When intense emotional rumination or intrusive thoughts arise, the Myanmar noting technique is uniquely potent for breaking compulsive thought loops. Once calm is re-established, transitioning into Zen Mushin provides boundless ease and mental spaciousness.',
      },
    },
    practiceSteps: [
      {
        id: 'step-2-1',
        stepNumber: 1,
        title: 'Establishing the Calm Observer',
        tradition: 'comparative',
        traditionLabel: 'Citta-Visuddhi (Purity of Mind)',
        instruction:
          'Rest comfortably in upright stillness. Turn your inner gaze inward, regarding your mind not as a battlefield, but as a vast, quiet hall.',
        subtext:
          'We do not seek to stop thinking; we simply establish a seat of non-reactive witness consciousness.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Sati (Mindfulness / Smṛti)',
      },
      {
        id: 'step-2-2',
        stepNumber: 2,
        title: 'Catching the First Ripple of Thought',
        tradition: 'theravada',
        traditionLabel: 'Myanmar Cittānupassanā',
        instruction:
          'Wait quietly like a cat at a mousehole. Notice the very first impulse of a mental image, phrase, memory, or storyline starting to form.',
        subtext:
          'Awareness becomes so sharp that you see the thought before it fully forms into a complex narrative.',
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
        title: 'Precision Noting: "Thinking, Thinking"',
        tradition: 'theravada',
        traditionLabel: 'Mahāsi Noting Method (စိတ်မှတ်နည်း)',
        instruction:
          'The moment a thought forms, immediately apply a soft, objective mental label: "Thinking, thinking" or "Planning, planning". Observe what happens to the thought the instant you name it.',
        subtext:
          'Notice how the mental note acts like a gentle touch of a finger to a soap bubble—the thought instantly dissolves.',
        durationSeconds: 75,
        breathingPace: 'noting',
        keyConcept: 'Sampaññāna (Clear Comprehension)',
      },
      {
        id: 'step-2-4',
        stepNumber: 4,
        title: 'Observing the Dissolution: Anicca',
        tradition: 'theravada',
        traditionLabel: 'Bhaṅga-ñāṇa Contemplation (ဘင်္ဂဉာဏ်)',
        instruction:
          'Pay close attention to where the thought goes after it dissolves. Notice that it does not leave a residue. It simply vanishes into empty space. This is the truth of Anicca (Impermanence).',
        subtext:
          'Everything that has the nature to arise also has the nature to cease. Rest in the quiet gap after the thought disappears.',
        durationSeconds: 75,
        breathingPace: 'noting',
        keyConcept: 'Anicca (Impermanence)',
      },
      {
        id: 'step-2-5',
        stepNumber: 5,
        title: 'Investigating Non-Self: Anattā',
        tradition: 'theravada',
        traditionLabel: 'Anattā-Lakkhaṇa Contemplation (အနတ္တ)',
        instruction:
          'Inquire deeply: Did "you" command that thought to appear? Can you prevent the next thought from arising? Recognize that thoughts are natural weather patterns arising from past conditions, not a personal "self".',
        subtext:
          'When non-ownership is understood, you no longer feel guilty or agitated by random thoughts.',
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
        title: 'Transition to Zen: Releasing the Note',
        tradition: 'comparative',
        traditionLabel: 'Bridge: Moving into Objectless Stillness',
        instruction:
          'Now, release the verbal labeling "thinking, thinking". Step back from active deconstruction into pure, effortless panoramic awareness.',
        subtext:
          'Moving from the sharp scalpel of Vipassanā into the open sky of Chan / Zen.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Śūnyatā (Boundless Emptiness)',
      },
      {
        id: 'step-2-7',
        stepNumber: 7,
        title: 'The Mirror Mind: Zen Mushin (無心)',
        tradition: 'zen',
        traditionLabel: 'Zen Mushin / Unfettered Mind',
        instruction:
          'Allow your mind to be like a clear mirror. A mirror reflects a red flower when it appears, and a white flower when it appears. When the flower leaves, the mirror keeps no color. It remains pristinely clear.',
        subtext:
          'Takuan Sōhō: "The mind that does not abide anywhere is the true mind."',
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
        title: 'Clouds in the Open Sky: Wunian (無念)',
        tradition: 'zen',
        traditionLabel: 'Platform Sutra / Huineng',
        instruction:
          'Thoughts may pass through awareness like geese flying across an autumn sky. The sky has no intention to receive the geese; the geese have no desire to leave a reflection. Let everything pass freely.',
        subtext:
          'Do not push thoughts away; do not invite them in. Simply allow awareness to remain open and untainted.',
        durationSeconds: 90,
        breathingPace: 'open',
        keyConcept: 'Wunian (No-Thought / Non-Abiding)',
      },
      {
        id: 'step-2-9',
        stepNumber: 9,
        title: 'Resting in the Luminous Silence',
        tradition: 'zen',
        traditionLabel: 'Original Face (Honrai no Menmoku)',
        instruction:
          'Notice the boundless silence in which thoughts appear and dissolve. This silence is your Original Nature. Unborn, undying, eternally at peace.',
        subtext:
          'Rest in this radiant stillness for several quiet breaths.',
        durationSeconds: 90,
        breathingPace: 'slow',
        keyConcept: 'Prabhāsvara (Luminosity of Mind)',
      },
      {
        id: 'step-2-10',
        stepNumber: 10,
        title: 'Seamless Integration into Daily Action',
        tradition: 'comparative',
        traditionLabel: 'Everyday Zen & Sati in Activity',
        instruction:
          'Take a slow, nourishing breath. Feel your physical body sitting here, grounded and clear. Bring this open, non-clinging mind forward into every conversation and movement today.',
        subtext:
          'Master Nanquan: "Ordinary mind is the Tao." Mahāsi Sayadaw: "Maintain noting in all four postures."',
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
        'Both Zen and Myanmar Theravada are ancient streams descending from the historical Shakyamuni Buddha, but their modes of preservation reflect distinct cultural genii. Zen emphasized the direct heart-to-heart transmission outside scriptures (Jikishi ninshin, kenshō jōbutsu). Myanmar Theravada took on the sacred civilizational duty of preserving the exact words of the Pāli Canon with absolute fidelity, while pioneering the modern mass Vipassanā meditation movement that transformed global mindfulness.',
      zenPerspective: {
        traditionName: 'Chan / Zen Lineage Transmission',
        lineageOrigin: 'Bodhidharma (5th–6th c. CE), Dazu Huike, Sengcan, Daoxin, Hongren, Huineng (6th Patriarch), Eihei Dōgen',
        coreConcept: 'Kyōge Betsuden (教外別傳 — A Special Transmission Outside the Scriptures)',
        canonicalBasis: 'Lankāvatāra Sūtra, Platform Sūtra, Shōbōgenzō, The Gateless Gate (Mumonkan), Blue Cliff Record (Hekiganroku)',
        practicalMethod:
          'Direct pointing to the human mind. Transmission from master to disciple verified through interviews (Dokusan / Sanzen), solving koans, and rigorous monastic retreats (Sesshin). Dōgen traveled to Song China in 1223, returned to Japan, and founded Eihei-ji in 1244, teaching that zazen is the universal gate open to all beings.',
        philosophicalAim:
          'Kenshō (見性 — Seeing into one’s true nature) and Living as the Bodhisattva in the world. Embodying wisdom and compassion without rigid scholasticism.',
        primaryKeyTerms: [
          {
            term: 'Kyōge Betsuden',
            script: '教外別傳',
            transliteration: 'Kyōge-betsuden',
            definition: 'A special transmission outside the doctrinal teachings; not founded upon words and letters.',
          },
          {
            term: 'Kenshō',
            script: '見性',
            transliteration: 'Ken-shō',
            definition: 'Seeing into one’s fundamental Buddha-nature; the awakening experience.',
          },
          {
            term: 'Dharma Transmission',
            script: '法脈',
            transliteration: 'Shiho / Hōmyaku',
            definition: 'The unbroken lineage of awakened mind passed from master to successor.',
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
          'Preservation through uncompromising memorization, recitation, and scholastic mastery (Pariyatti), linked immediately to experiential forest and hermitage meditation (Patipatti). King Mindon convened the Fifth Council carving the entire Canon on 729 marble stelae at Kuthodaw Pagoda. Ledi Sayadaw opened Vipassanā to laypeople. Mahāsi Sayadaw systematized intensive retreats that spread to Thailand, Sri Lanka, Europe, and America.',
        philosophicalAim:
          'Total liberation from Samsāra through the eradication of mental defilements (Kilesas) and the realization of Nibbāna, preserving the Sāsana (Dharma dispension) for 5,000 years.',
        primaryKeyTerms: [
          {
            term: 'Sāsana',
            script: 'သာသနာ',
            transliteration: 'Sāsana',
            definition: 'The Buddhist Dispensation; the living lineage of the Buddha’s teaching and practice.',
          },
          {
            term: 'Tipiṭaka',
            script: 'တိပိဋက',
            transliteration: 'Ti-piṭaka',
            definition: 'The Three Baskets of the Pāli Canon: Vinaya (Discipline), Sutta (Discourses), Abhidhamma (Philosophy).',
          },
          {
            term: 'Saṅgāyanā',
            script: 'သံဂါယနာ',
            transliteration: 'Saṅgāyanā',
            definition: 'Great Buddhist Council of Elder Monks reciting and reciting the Dhamma for pristine authenticity.',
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
          'Myanmar preserved the architectural blueprint and precise linguistic vehicle of Early Buddhism with legendary accuracy; Zen stripped away institutional complexity to express the fiery, poetic immediacy of awakening in direct dialogue and seated silence.',
        convergentInsights: [
          'Both lineages survived centuries of political turmoil, colonialism, and modernization by returning relentlessly to silent practice.',
          'Both lineages birthed the modern global mindfulness revolution—Theravada through Vipassanā retreats (MBSR, Insight Meditation Society) and Zen through Western zendos, literature, and art.',
          'Both honor the historical Buddha not as a mythological deity, but as a human being who discovered the universal path out of suffering.',
        ],
        divergentNuances: [
          'Scriptural Canonical Anchor vs. Iconoclastic Directness: Myanmar monks memorize the entire 40+ volumes of the Tipiṭaka word-for-word; Zen masters frequently burn commentaries or create playful koans to shock students out of bookish attachment.',
          'Forest & Monastery Monasticism vs. Lay Practice Integration: Myanmar has historically sustained vast monastic universities; Zen adapted fluidly into samurai culture, tea ceremony (Chadō), martial arts, and secular householder practice.',
          'Monastic Councils vs. Patriarchal Lineage Charts: Theravada validates truth through collective Sangha consensus (Saṅgāyanā); Zen validates truth through individual mind-to-mind transmission (Inka Shōmei).',
        ],
        scholarlyNote:
          'Today, contemporary contemplative science draws equally from Myanmar Theravada’s precise cognitive categorization of mental states and Zen’s embodied non-dual neuroscience of flow and presence.',
      },
    },
    practiceSteps: [
      {
        id: 'step-3-1',
        stepNumber: 1,
        title: 'Recollection of the Lineage Stream',
        tradition: 'comparative',
        traditionLabel: 'Saṅghānussati / Ancestral Reverence',
        instruction:
          'Sit in upright, grounded posture. Bring to mind the unbroken 2,600-year stream of dedicated practitioners, forest monks, hermits, and lay masters who preserved this path for you today.',
        subtext:
          'You are not sitting alone; you are supported by millions who sat before you in bamboo groves, caves, and mountain monasteries.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Saṅghānussati (Recollection of the Noble Sangha)',
      },
      {
        id: 'step-3-2',
        stepNumber: 2,
        title: 'Myanmar Theravada: Homage to the Tipiṭaka',
        tradition: 'theravada',
        traditionLabel: 'Dhammānussati (Purity of the Pāli Canon)',
        instruction:
          'Feel gratitude for the tireless preservation of the Pāli Canon in the pagodas and monasteries of Myanmar—carved in marble, recited in councils, keeping the Buddha’s exact instructions alive.',
        subtext:
          '"Svākkhāto Bhagavatā Dhammo" — The Dhamma is well-expounded, directly visible, timeless, inviting investigation.',
        durationSeconds: 60,
        breathingPace: 'natural',
        keyConcept: 'Dhammānussati (Recollection of the Dhamma)',
      },
      {
        id: 'step-3-3',
        stepNumber: 3,
        title: 'Contemplating the Three Jewels (Ti-ratana)',
        tradition: 'theravada',
        traditionLabel: 'Taking Refuge in Direct Experience',
        instruction:
          'Silently anchor in your heart: Refuge in the Buddha (Awakened Consciousness), Refuge in the Dhamma (Universal Truth), Refuge in the Sangha (Harmonious Community of Practitioners).',
        subtext:
          'Refuge is not external worship; it is recognizing the sanctuary of truth within your own awareness.',
        durationSeconds: 60,
        breathingPace: 'slow',
        keyConcept: 'Ti-ratana (The Three Refuges)',
      },
      {
        id: 'step-3-4',
        stepNumber: 4,
        title: 'Zen Lineage: Transmission Beyond Words',
        tradition: 'zen',
        traditionLabel: 'Chan / Zen Lineage Connection',
        instruction:
          'Connect with the lineage of Bodhidharma facing the wall at Shaolin, Huineng pounding rice, and Dōgen studying in the cold mountain winds of Eihei-ji. Recognize that the same awakened mind is looking through your eyes right now.',
        subtext:
          'Mind to mind, heart to heart. Beyond scripture and doctrine.',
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
        title: 'The Living Stream in Your Own Heart',
        tradition: 'comparative',
        traditionLabel: 'Embodied Lineage',
        instruction:
          'Rest in quiet breathing. See that this present moment is the exact meeting point where both ancient traditions converge—right here in your honest, attentive sitting.',
        subtext:
          'The historical lineage becomes alive only when you embody it in this very breath.',
        durationSeconds: 75,
        breathingPace: 'natural',
        keyConcept: 'Ekayāna (The Single Vehicle of Awakening)',
      },
      {
        id: 'step-3-6',
        stepNumber: 6,
        title: 'Radiating Mettā: Myanmar Loving-Kindness',
        tradition: 'theravada',
        traditionLabel: 'Mettā Bhāvanā (မေတ္တာဘာဝနာ)',
        instruction:
          'Radiate boundless goodwill from your heart center in all directions—east, west, north, south, above, and below. Silently chant internally: "Sabbe sattā averā hontu, abyāpajjhā hontu, anīghā hontu, sukhi attānaṁ pariharantu."',
        subtext:
          '"May all beings be free from hatred, free from oppression, free from physical pain, and may they live happily."',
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
        title: 'The Four Great Bodhisattva Vows',
        tradition: 'zen',
        traditionLabel: 'Zen Shiguseigan (四弘誓願)',
        instruction:
          'Quietly reaffirm the Bodhisattva aspiration: "Sentient beings are numberless, I vow to save them all. Delusions are inexhaustible, I vow to transform them all. Dharma gates are boundless, I vow to enter them all. The Buddha Way is unsurpassable, I vow to embody it completely."',
        subtext:
          'A vow not made by the ego, but made as an expression of infinite compassionate nature.',
        durationSeconds: 90,
        breathingPace: 'slow',
        keyConcept: 'Shiguseigan (Four Bodhisattva Vows)',
      },
      {
        id: 'step-3-8',
        stepNumber: 8,
        title: 'Universal Reverence & Closing Bow',
        tradition: 'comparative',
        traditionLabel: 'Vandanā & Gasshō (အမျှဝေခြင်း / 合掌)',
        instruction:
          'Bring your palms together at your heart center in Gasshō / Añjali. Take a deep, grounded breath and make a slow, reverent bow honoring the Dhamma, your teachers, and all beings in the cosmos.',
        subtext:
          'Theravada: "A-mhya, A-mhya, A-mhya! Sādhu, Sādhu, Sādhu!" (Share the merit! Well done!). Zen: "Gasshō."',
        durationSeconds: 60,
        breathingPace: 'slow',
        keyConcept: 'Sādhu (Well Done / Praise)',
      },
    ],
  },
];
