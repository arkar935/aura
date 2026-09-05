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
            definition: 'Dropping body and mind; releasing the grip of a manager-self.',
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
        'Theravāda mettā is trained in a sequence: oneself, a friend, a neutral person, a difficult person, then all beings. The phrases are a vehicle for the tone of friendliness, not a demand that feeling appear on cue. Zen approaches the same horizon as boundless heart and as vow — “sentient beings are numberless” — an orientation of sitting rather than a technique for producing warmth. This module is a full sit, not the short dedication that closes the history practice.',
      zenPerspective: {
        traditionName: 'Mahāyāna Zen / Bodhisattva vow',
        lineageOrigin: 'Four Bodhisattva Vows; Dōgen; Chan boundless compassion (jihi / karuṇā)',
        coreConcept: 'Boundless heart and shiguseigan — vow as orientation of sitting',
        canonicalBasis: 'Shiguseigan (四弘誓願), Metta in Mahāyāna as mahākaruṇā, Fukanzazengi’s ease',
        practicalMethod:
          'Sit with the body as it is. Let friendliness be the climate of the field rather than a spotlight on one person. The four vows are recited as a facing, not as a claim that you will accomplish the infinite. Boundless does not mean forced sweetness.',
        philosophicalAim:
          'Compassion without a manager who is being good. Vow orients the sit toward all beings without turning the heart into a project of self-improvement.',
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
            term: 'Mujō',
            script: '無辺',
            transliteration: 'Mu-hen / boundless',
            definition: 'Without edge; friendliness not confined to the liked.',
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
          'Begin with oneself, then a friend, a person toward whom you are neutral, someone difficult, then all beings. Use a simple phrase if it helps: “May you be at ease.” If warmth does not come, stay with the intention without forcing a feeling. Do not skip the difficult person by inflating the self.',
        philosophicalAim:
          'To soften ill-will (byāpāda) and to sit in a heart that can include more than the preferred circle — without pretending that difficulty has vanished.',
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
          'Theravāda trains friendliness as a sequence of objects so the heart can include more. Zen often sits already in boundlessness and lets vow name that orientation. Both refuse friendliness as self-congratulation.',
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
        'Sound is already happening: the room, the mix, a distant voice, the gap between tones. Zen often lets hearing hear — no hunter, no captured object. Myanmar satipaṭṭhāna treats sound as a sense-door event: it arises, is noted, and passes. Aura’s live layers can be part of the field. Use headphones if they help you hear; sitting with speakers or quiet is also complete. Nothing here claims that a frequency repairs, treats, or completes a person.',
      zenPerspective: {
        traditionName: 'Chan / Sōtō hearing',
        lineageOrigin: '“Who is hearing?” (guanyin / kannon inquiry); Dōgen on sound of the valley; shikantaza',
        coreConcept: 'Hearing as undivided event; the ear not chasing an object',
        canonicalBasis: 'Śūraṅgama hearing practice (Avalokiteśvara); Dōgen “Keisei Sanshoku”; ordinary zazen',
        practicalMethod:
          'Let sound come and go without turning it into a task. Do not hunt for a special tone in the mix. When you notice you are judging the sound, drop the judge. Hearing includes silence. The mix is weather, not medicine.',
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
          'When a sound is distinct, note “sound, sound.” Do not build a story about it. When it fades, know the quiet. If like or dislike appears, note that too, then return to hearing or to the body. The mix in the headphones is one more object — not a treatment.',
        philosophicalAim:
          'To see sound as an event at the ear-door: arisen, felt, gone — without a owner who is improved by it.',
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
];
