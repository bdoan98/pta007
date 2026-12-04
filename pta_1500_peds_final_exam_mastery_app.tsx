import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Brain,
  CheckCircle2,
  XCircle,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Award,
  Search,
  Activity,
  Baby,
  Stethoscope,
  ClipboardList,
  Calculator,
  Sparkles,
  AlertTriangle,
  Layers,
  TrendingUp
} from 'lucide-react';

// ============================================================================
// CUSTOM CLINICAL & ANATOMICAL SVG ILLUSTRATIONS
// ============================================================================

const MedicalIllustration = ({ type }) => {
  switch (type) {
    case 'neural-tube':
      return (
        <div className="my-4 p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col items-center">
          <svg viewBox="0 0 360 150" className="w-full max-w-md h-auto">
            <rect width="360" height="150" rx="10" fill="#F8FAFC" />
            {/* Ectoderm layer */}
            <path d="M 30 35 Q 180 20 330 35" stroke="#64748B" strokeWidth="4" fill="none" />
            <text x="40" y="24" fontSize="11" fontWeight="bold" fill="#475569">Surface Ectoderm</text>

            {/* Neural Crest Cells */}
            <circle cx="145" cy="48" r="10" fill="#C084FC" stroke="#7E22CE" strokeWidth="2" />
            <circle cx="215" cy="48" r="10" fill="#C084FC" stroke="#7E22CE" strokeWidth="2" />
            <line x1="135" y1="48" x2="85" y2="55" stroke="#7E22CE" strokeWidth="1.5" strokeDasharray="3,2" />
            <text x="15" y="58" fontSize="11" fontWeight="bold" fill="#6B21A8">Neural Crest → PNS</text>

            {/* Neural Tube */}
            <ellipse cx="180" cy="82" rx="22" ry="28" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
            <ellipse cx="180" cy="82" rx="7" ry="13" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.5" />
            <line x1="180" y1="110" x2="180" y2="132" stroke="#15803D" strokeWidth="1.5" />
            <text x="115" y="143" fontSize="11" fontWeight="bold" fill="#166534">Neural Tube → CNS (Brain &amp; Cord)</text>

            {/* Somites */}
            <path d="M 110 75 Q 130 60 142 85 Q 135 112 108 105 Z" fill="#FDA4AF" stroke="#BE123C" strokeWidth="2" />
            <path d="M 250 75 Q 230 60 218 85 Q 225 112 252 105 Z" fill="#FDA4AF" stroke="#BE123C" strokeWidth="2" />
            <line x1="250" y1="90" x2="275" y2="90" stroke="#BE123C" strokeWidth="1.5" />
            <text x="278" y="88" fontSize="11" fontWeight="bold" fill="#9F1239">Somites</text>
            <text x="278" y="101" fontSize="10" fill="#9F1239">→ Vertebrae</text>
          </svg>
          <span className="text-xs text-slate-500 mt-1 font-medium">
            Embryonic Cross-Section (Completed by Week 6)
          </span>
        </div>
      );

    case 'atnr-stnr':
      return (
        <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* ATNR Fencing */}
          <div className="p-3 bg-indigo-50/60 border border-indigo-200 rounded-xl flex flex-col items-center">
            <svg viewBox="0 0 220 140" className="w-full max-w-[210px] h-auto">
              <rect width="220" height="140" rx="8" fill="#EEF2FF" />
              {/* Head turned right (viewer's right) */}
              <circle cx="110" cy="34" r="16" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
              <path d="M 118 30 L 125 33 L 118 36" fill="#B45309" />
              <text x="132" y="37" fontSize="10" fontWeight="bold" fill="#3730A3">Face Side</text>
              {/* Torso */}
              <rect x="96" y="52" width="28" height="44" rx="10" fill="#6366F1" />
              {/* Face-side Arm Extended */}
              <line x1="124" y1="58" x2="178" y2="52" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
              {/* Skull-side Arm Flexed */}
              <polyline points="96,58 72,72 82,48" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              {/* Face-side Leg Extended */}
              <line x1="118" y1="96" x2="148" y2="128" stroke="#4F46E5" strokeWidth="6" strokeLinecap="round" />
              {/* Skull-side Leg Flexed */}
              <polyline points="102,96 76,108 92,126" fill="none" stroke="#4F46E5" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              <text x="12" y="132" fontSize="10" fontWeight="bold" fill="#312E81">ATNR: "Fencing Posture"</text>
            </svg>
            <span className="text-[11px] text-indigo-800 font-semibold mt-1">
              Face side extends • Skull side flexes
            </span>
          </div>

          {/* STNR Quadruped */}
          <div className="p-3 bg-teal-50/60 border border-teal-200 rounded-xl flex flex-col items-center">
            <svg viewBox="0 0 220 140" className="w-full max-w-[210px] h-auto">
              <rect width="220" height="140" rx="8" fill="#F0FDFA" />
              {/* Head Extended Up */}
              <circle cx="165" cy="40" r="14" fill="#FDE68A" stroke="#0F766E" strokeWidth="2" />
              <path d="M 165 22 L 165 12 M 161 16 L 165 12 L 169 16" stroke="#0D9488" strokeWidth="2" fill="none" />
              <text x="128" y="18" fontSize="9" fontWeight="bold" fill="#0F766E">Head Extends</text>
              {/* Trunk */}
              <line x1="75" y1="62" x2="150" y2="55" stroke="#14B8A6" strokeWidth="12" strokeLinecap="round" />
              {/* Arms Extended */}
              <line x1="145" y1="60" x2="152" y2="112" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
              {/* Legs Flexed (Sitting back on heels) */}
              <polyline points="75,64 55,95 85,112" fill="none" stroke="#0F766E" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              <text x="14" y="132" fontSize="10" fontWeight="bold" fill="#115E59">STNR: Head Ext → Arms Ext / Legs Flex</text>
            </svg>
            <span className="text-[11px] text-teal-800 font-semibold mt-1">
              Head Flexion reverses pattern
            </span>
          </div>
        </div>
      );

    case 'babinski-galant':
      return (
        <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Babinski */}
          <div className="p-3 bg-amber-50/60 border border-amber-200 rounded-xl flex flex-col items-center">
            <svg viewBox="0 0 220 140" className="w-full max-w-[210px] h-auto">
              <rect width="220" height="140" rx="8" fill="#FFFBEB" />
              {/* Foot outline */}
              <path d="M 85 120 Q 75 80 82 50 Q 95 42 115 50 Q 125 85 112 120 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
              {/* Great toe extended */}
              <ellipse cx="83" cy="34" rx="6" ry="12" transform="rotate(-15 83 34)" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
              {/* Fanned smaller toes */}
              <circle cx="96" cy="36" r="4.5" fill="#FBBF24" stroke="#92400E" strokeWidth="1.5" />
              <circle cx="107" cy="39" r="4" fill="#FBBF24" stroke="#92400E" strokeWidth="1.5" />
              <circle cx="117" cy="43" r="3.5" fill="#FBBF24" stroke="#92400E" strokeWidth="1.5" />
              <circle cx="125" cy="48" r="3" fill="#FBBF24" stroke="#92400E" strokeWidth="1.5" />
              {/* Stroke arrow */}
              <path d="M 108 110 Q 116 80 88 55" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="4,2" />
              <polygon points="88,55 95,56 90,62" fill="#DC2626" />
              <text x="14" y="20" fontSize="10" fontWeight="bold" fill="#92400E">Babinski Sign (+)</text>
              <text x="128" y="85" fontSize="9" fill="#B45309">Great toe ext.</text>
              <text x="128" y="97" fontSize="9" fill="#B45309">+ toe fanning</text>
            </svg>
            <span className="text-[11px] text-amber-900 font-semibold mt-1">
              Normal &lt;1–2 yrs • UMN sign &gt;2 yrs
            </span>
          </div>

          {/* Galant */}
          <div className="p-3 bg-rose-50/60 border border-rose-200 rounded-xl flex flex-col items-center">
            <svg viewBox="0 0 220 140" className="w-full max-w-[210px] h-auto">
              <rect width="220" height="140" rx="8" fill="#FFF1F2" />
              {/* Curved spine & trunk */}
              <circle cx="122" cy="26" r="13" fill="#FDE68A" stroke="#9F1239" strokeWidth="2" />
              <path d="M 118 40 Q 92 70 118 100" fill="none" stroke="#FB7185" strokeWidth="20" strokeLinecap="round" />
              {/* Spine line */}
              <path d="M 118 40 Q 92 70 118 100" fill="none" stroke="#881337" strokeWidth="2" strokeDasharray="3,3" />
              {/* Stimulus stroke on left */}
              <line x1="78" y1="52" x2="78" y2="88" stroke="#E11D48" strokeWidth="2.5" />
              <polygon points="78,88 74,81 82,81" fill="#E11D48" />
              <text x="14" y="68" fontSize="9" fontWeight="bold" fill="#BE123C">Paraspinal</text>
              <text x="14" y="79" fontSize="9" fontWeight="bold" fill="#BE123C">Stimulus</text>
              <text x="135" y="73" fontSize="9" fill="#881337">Trunk curves</text>
              <text x="135" y="84" fontSize="9" fill="#881337">to stimulus</text>
              <text x="14" y="130" fontSize="10" fontWeight="bold" fill="#881337">Galant Reflex (Integrates 2 mos)</text>
            </svg>
            <span className="text-[11px] text-rose-900 font-semibold mt-1">
              Lateral trunk incurvation &amp; hip hike
            </span>
          </div>
        </div>
      );

    case 'landau-parachute':
      return (
        <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Landau */}
          <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl flex flex-col items-center">
            <svg viewBox="0 0 220 140" className="w-full max-w-[210px] h-auto">
              <rect width="220" height="140" rx="8" fill="#ECFDF5" />
              {/* Extended arched body */}
              <circle cx="172" cy="42" r="14" fill="#FDE68A" stroke="#047857" strokeWidth="2" />
              <path d="M 42 46 Q 110 85 162 50" fill="none" stroke="#10B981" strokeWidth="14" strokeLinecap="round" />
              {/* Examiner hands supporting tummy */}
              <rect x="96" y="72" width="28" height="16" rx="4" fill="#94A3B8" />
              <text x="72" y="102" fontSize="9" fill="#475569">Prone Suspension</text>
              <text x="14" y="128" fontSize="10" fontWeight="bold" fill="#065F46">Landau: "Superman" Extension</text>
            </svg>
            <span className="text-[11px] text-emerald-900 font-semibold mt-1">
              Onset 3–4 mos • Integrates 12–24 mos
            </span>
          </div>

          {/* Parachute */}
          <div className="p-3 bg-sky-50/60 border border-sky-200 rounded-xl flex flex-col items-center">
            <svg viewBox="0 0 220 140" className="w-full max-w-[210px] h-auto">
              <rect width="220" height="140" rx="8" fill="#F0F9FF" />
              {/* Floor */}
              <line x1="20" y1="115" x2="200" y2="115" stroke="#64748B" strokeWidth="3" />
              {/* Plunging infant */}
              <line x1="75" y1="35" x2="122" y2="75" stroke="#0284C7" strokeWidth="14" strokeLinecap="round" />
              <circle cx="134" cy="82" r="12" fill="#FDE68A" stroke="#0369A1" strokeWidth="2" />
              {/* Extended arms & open hands */}
              <line x1="122" y1="76" x2="148" y2="113" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
              <line x1="115" y1="78" x2="126" y2="113" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
              <text x="14" y="25" fontSize="10" fontWeight="bold" fill="#0C4A6E">Forward Parachute</text>
              <text x="14" y="132" fontSize="9" fontWeight="bold" fill="#0369A1">Onset 6–7 mos • Persists for life</text>
            </svg>
            <span className="text-[11px] text-sky-900 font-semibold mt-1">
              UEs extend &amp; fingers splay to break fall
            </span>
          </div>
        </div>
      );

    case 'cp-brain-map':
      return (
        <div className="my-4 p-4 bg-rose-50/50 border border-rose-200 rounded-xl flex flex-col items-center">
          <svg viewBox="0 0 360 155" className="w-full max-w-md h-auto">
            <rect width="360" height="155" rx="10" fill="#FFF1F2" />
            {/* Cerebral Cortex */}
            <path d="M 45 75 C 45 25, 165 25, 165 75 C 165 95, 140 100, 105 100 C 70 100, 45 95, 45 75 Z" fill="#FCA5A5" stroke="#B91C1C" strokeWidth="2.5" />
            <text x="80" y="55" fontSize="11" fontWeight="bold" fill="#7F1D1D">CORTEX</text>

            {/* Basal Ganglia */}
            <ellipse cx="105" cy="82" rx="24" ry="13" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="2" />
            <text x="86" y="85" fontSize="8.5" fontWeight="bold" fill="#1E3A8A">Basal Ganglia</text>

            {/* Cerebellum */}
            <ellipse cx="132" cy="115" rx="24" ry="15" fill="#FCD34D" stroke="#B45309" strokeWidth="2" />
            <text x="111" y="118" fontSize="8.5" fontWeight="bold" fill="#78350F">Cerebellum</text>

            {/* Arrows & Labels */}
            <line x1="165" y1="50" x2="215" y2="40" stroke="#B91C1C" strokeWidth="2" />
            <text x="222" y="44" fontSize="11" fontWeight="bold" fill="#991B1B">Spastic CP (↑ Tone/Catch)</text>

            <line x1="130" y1="82" x2="215" y2="82" stroke="#1D4ED8" strokeWidth="2" />
            <text x="222" y="86" fontSize="11" fontWeight="bold" fill="#1E40AF">Athetoid CP (Fluctuating)</text>

            <line x1="156" y1="115" x2="215" y2="122" stroke="#B45309" strokeWidth="2" />
            <text x="222" y="126" fontSize="11" fontWeight="bold" fill="#92400E">Ataxic CP (Balance/Coord.)</text>
          </svg>
          <span className="text-xs text-rose-800 mt-1 font-medium">
            Lesion Location Determines Primary Motor Classification of Cerebral Palsy
          </span>
        </div>
      );

    case 'erbs-palsy':
      return (
        <div className="my-4 p-4 bg-purple-50/50 border border-purple-200 rounded-xl flex flex-col items-center">
          <svg viewBox="0 0 340 150" className="w-full max-w-md h-auto">
            <rect width="340" height="150" rx="10" fill="#FAF5FF" />
            {/* Infant torso & head */}
            <circle cx="95" cy="34" r="18" fill="#FDE68A" stroke="#6B21A8" strokeWidth="2" />
            <rect x="72" y="54" width="46" height="68" rx="14" fill="#D8B4FE" stroke="#6B21A8" strokeWidth="2" />
            {/* Normal Left Arm */}
            <polyline points="118,62 142,78 134,55" fill="none" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            {/* Affected Right Arm (Waiter's Tip) */}
            <line x1="72" y1="62" x2="64" y2="112" stroke="#EF4444" strokeWidth="7" strokeLinecap="round" />
            {/* Pronated & Wrist Flexed */}
            <path d="M 64 112 Q 52 122 64 128" fill="none" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />

            {/* Annotations */}
            <text x="160" y="36" fontSize="11" fontWeight="bold" fill="#581C87">Erb’s Palsy (C5–C6 LMN Lesion)</text>
            <text x="160" y="56" fontSize="10" fill="#6B21A8">• Shoulder: Adducted &amp; Internally Rotated</text>
            <text x="160" y="73" fontSize="10" fill="#6B21A8">• Elbow: Extended</text>
            <text x="160" y="90" fontSize="10" fill="#6B21A8">• Forearm: Pronated</text>
            <text x="160" y="107" fontSize="10" fill="#6B21A8">• Wrist/Fingers: Flexed ("Waiter’s Tip")</text>
            <text x="160" y="128" fontSize="9.5" fontWeight="bold" fill="#7E22CE">Most recover in 3–4 mos with conservative PT</text>
          </svg>
        </div>
      );

    case 'gowers-salter':
      return (
        <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Gower's Sign */}
          <div className="p-3 bg-indigo-50/60 border border-indigo-200 rounded-xl flex flex-col items-center">
            <svg viewBox="0 0 220 140" className="w-full max-w-[210px] h-auto">
              <rect width="220" height="140" rx="8" fill="#EEF2FF" />
              <line x1="15" y1="118" x2="205" y2="118" stroke="#94A3B8" strokeWidth="2" />
              {/* Step 1: Quadruped */}
              <circle cx="52" cy="85" r="7" fill="#FDE68A" stroke="#3730A3" strokeWidth="1.5" />
              <polyline points="25,116 32,92 48,92 46,116" fill="none" stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" />
              {/* Step 2: Bear Stand */}
              <circle cx="112" cy="75" r="7" fill="#FDE68A" stroke="#3730A3" strokeWidth="1.5" />
              <polyline points="82,116 92,72 108,82 106,116" fill="none" stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" />
              {/* Step 3: Hands walking up thighs */}
              <circle cx="166" cy="45" r="7" fill="#FDE68A" stroke="#3730A3" strokeWidth="1.5" />
              <polyline points="152,116 155,78 164,54" fill="none" stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" />
              <polyline points="162,62 156,82" fill="none" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
              <text x="14" y="22" fontSize="10" fontWeight="bold" fill="#312E81">Gower’s Maneuver (DMD)</text>
              <text x="14" y="133" fontSize="9" fill="#3730A3">Walks hands up legs due to hip/quad weakness</text>
            </svg>
          </div>

          {/* Salter-Harris SALTER */}
          <div className="p-3 bg-slate-100 border border-slate-300 rounded-xl flex flex-col items-center justify-center">
            <div className="text-xs font-bold text-slate-800 mb-1.5">Salter-Harris Growth Plate Mnemonic</div>
            <div className="w-full space-y-1 text-[11px]">
              <div className="flex items-center gap-2 bg-white px-2 py-1 rounded border border-slate-200">
                <span className="font-extrabold text-blue-600 w-9">I • S</span>
                <span className="text-slate-700"><strong>S</strong>traight across physis only</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-2 py-1 rounded border border-slate-200">
                <span className="font-extrabold text-blue-600 w-9">II • A</span>
                <span className="text-slate-700"><strong>A</strong>bove (away from joint)</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-2 py-1 rounded border border-slate-200">
                <span className="font-extrabold text-blue-600 w-9">III • L</span>
                <span className="text-slate-700"><strong>L</strong>ower (into joint / epiphysis)</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-2 py-1 rounded border border-slate-200">
                <span className="font-extrabold text-blue-600 w-9">IV • T</span>
                <span className="text-slate-700"><strong>T</strong>hrough both metaphysis &amp; epiphysis</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-2 py-1 rounded border border-slate-200">
                <span className="font-extrabold text-blue-600 w-9">V • ER</span>
                <span className="text-slate-700"><strong>ER</strong>asure / crush compression</span>
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
};

// ============================================================================
// STUDY GUIDE & EXAM DATA (FROM PTA 1500 TERM 3 REVIEW SLIDES 1–185)
// ============================================================================

const STUDY_MODULES = [
  {
    id: 'neuro-prenatal',
    title: 'Nervous System & Prenatal Development',
    icon: Brain,
    color: 'blue',
    summary: 'Embryonic germ layers, CNS/PNS structures, prenatal stages, and directional rules of motor control (Slides 3–15).',
    cards: [
      {
        subtitle: 'Neural Tube & Germ Layers (Slides 3–4)',
        illustration: 'neural-tube',
        points: [
          'Basic form of the Central Nervous System (CNS) is completed by the 6th week of gestation.',
          'Neural Tube (primitive ectoderm) → Central Nervous System (brain & spinal cord).',
          'Neural Crest → Peripheral Nervous System (PNS).',
          'Somites → Spinal vertebrae & skeletal musculature.'
        ]
      },
      {
        subtitle: 'Brain Regions & Motor Control (Slides 5–8)',
        points: [
          'Cerebral Cortex: Memory, attention, perception, language, consciousness; raised folds = gyri, grooves = sulci.',
          'Basal Ganglia: Procedural habits, voluntary motor control, eye movements, posture/tone. Lesions → Athetoid CP, Parkinson’s, Huntington’s.',
          'Cerebellum: Coordination, precision/accuracy, motor planning, and balance/equilibrium.'
        ]
      },
      {
        subtitle: 'Three Prenatal Stages (Slides 9–13)',
        points: [
          '1. Germinal Stage (0–2 weeks): Fertilization → zygote → mitosis → implants on uterine wall → blastocyst (ectoderm, mesoderm, endoderm).',
          '2. Embryonic Stage (Weeks 3–8): Rapid development of major organ systems; HIGH-RISK period for teratogens/congenital damage.',
          '3. Fetal Stage (9 weeks–birth): Longest stage; organ refinement. Greatest fetal mobility occurs around 20 weeks.'
        ]
      },
      {
        subtitle: 'Directional Concepts of Motor Development (Slides 14–15)',
        points: [
          'Cephalocaudal: Head-to-toe progression (head control before trunk).',
          'Proximal to Distal: Midline/axis stability precedes shoulder/pelvic girdle and distal extremity control.',
          'Flexion to Extension: Term newborns begin in physiological flexion and gradually develop anti-gravity extension.',
          'Other rules: Gross to fine, random to volitional, concentric before eccentric, mass to specific (dissociation).'
        ]
      }
    ]
  },
  {
    id: 'primitive-reflexes',
    title: 'Primitive Reflexes & Integration',
    icon: Activity,
    color: 'indigo',
    summary: 'Stimuli, motor responses, normal integration ages, and functional red flags when reflexes fail to integrate (Slides 16–33).',
    cards: [
      {
        subtitle: 'Traction & Galant Reflexes (Slides 17–18)',
        points: [
          'Traction Response (Integrates 2–5 mos): Pull supine infant to sit by hands → shoulder/UE pull with active head control after initial lag. Absent = hypotonia.',
          'Galant Reflex (Integrates 2 mos): Stroke paraspinal skin in prone → hip hike & lateral trunk curve toward stimulus. Retained = asymmetrical sitting, scoliosis, bedwetting, waistband sensitivity, common in Athetoid CP.'
        ]
      },
      {
        subtitle: 'Palmar, Plantar & Babinski (Slides 19–20, 29)',
        illustration: 'babinski-galant',
        points: [
          'Palmar Grasp (Integrates 4–9 mos): Pressure on ulnar palm/metacarpal heads → fingers curl. Significance: Bonding with caregiver and development of grasp. Retained = cannot release volitionally, poor weight-bearing on open hand.',
          'Plantar Grasp (Integrates 9 mos): Pressure on ball of foot/metatarsal heads → toes curl. Readiness indicator for independent gait; retained = difficulty standing flat/wearing shoes.',
          'Babinski Reflex (Integrates 9–10 mos, latest 2 yrs): Stroke lateral sole to medial across ball → great toe extends & other toes fan. Positive after age 2 = corticospinal tract (UMN) damage; absent in infant = UMN red flag.',
          'Exam Concept — Retained vs. Integrated: "Integrated" means a primitive reflex has naturally disappeared as the CNS matures. "Retained" means the reflex is still active past its expected integration window (e.g., a 15-month-old functioning at a 12-month developmental level who still exhibits STNR [integrates 9–11 mos], preventing reciprocal crawling).'
        ]
      },
      {
        subtitle: 'Moro & Stepping Reflexes (Slides 21–24)',
        points: [
          'Moro Reflex (Integrates 4–6 mos / ~5 mos): Sudden head drop → UE abduction/extension/finger splay, then adduction/flexion ("startle") + cry. Asymmetry = Erb’s palsy, clavicle fracture, or brain lesion. Retained = hypersensitivity, motion sickness, fearful/withdrawn OR aggressive/controlling behavior.',
          'Walking/Stepping Reflex (Integrates 2 mos): Hold upright with soles touching surface & lean forward → reciprocal stepping. Retained = interferes with standing balance & smooth LE coordination.'
        ]
      },
      {
        subtitle: 'ATNR, STNR & TLR (Slides 25–33)',
        illustration: 'atnr-stnr',
        points: [
          'ATNR (Integrates 4–6 mos; red flag >6 mos): Rotate head to side → "fencing" posture (face-side UE/LE extend, skull-side UE/LE flex). Retained = #1 reflex linked to reading/dyslexia, cannot cross midline, turns paper 90° to write, scoliosis/hip dislocation.',
          'STNR (Integrates 9–11 mos): Head flexion → arms flex, legs extend; Head extension → arms extend, legs flex. Retained = cannot crawl reciprocally (bunny hops, bottom scoots, bear walks), W-sitting, slumps at desk.',
          'TLR (Integrates 6 mos): Supine = increased extensor tone; Prone = increased flexor tone. Retained backward TLR = extensor thrusting, toe-walking, fear of heights/motion sickness.'
        ]
      }
    ]
  },
  {
    id: 'postural-reactions',
    title: 'Postural Reactions & Motor Control',
    icon: Sparkles,
    color: 'teal',
    summary: '4 stages of motor control plus Righting, Protective, and Equilibrium reactions (Slides 34–45).',
    cards: [
      {
        subtitle: '4 Stages of Motor Control (Slide 34)',
        points: [
          '1. Mobility (0–3 mos): Random, reflex-based movements in supine/prone.',
          '2. Stability: Maintaining a steady anti-gravity weight-bearing posture via tonic holding and co-contraction.',
          '3. Controlled Mobility: Weight-shifting within a stable posture (proximal mobility over distal stability, e.g., rocking on all fours).',
          '4. Skill: Highest level; distal freedom and reciprocal locomotion (creeping, walking, unilateral reaching).'
        ]
      },
      {
        subtitle: 'Righting Reactions — 1st to Develop (Slides 36–42)',
        illustration: 'landau-parachute',
        points: [
          'Keep head/eyes/mouth oriented horizontally in space; peak at 10–12 mos, disappear by age 5 when child stands from supine without trunk rotation.',
          'Neck on Body Righting (NOB): Turn head → immature log-roll (integrates 4–6 mos) vs. mature segmental roll (integrates 5 yrs).',
          'Body on Body Righting (BOB): Cross one flexed LE over other → immature log-roll (onset 34 wks, integrates 4–6 mos) vs. mature segmental roll (onset 4–6 mos, integrates 5 yrs).',
          'Optical & Labyrinthine Righting: Onset 0–2 mos, persists for life; keeps head upright when body tilts.',
          'Landau Reaction: Prone suspension under tummy → "Superman" extension of head, spine, UEs, hips. Onset 3–4 mos, integrates 12–24 mos.'
        ]
      },
      {
        subtitle: 'Protective & Equilibrium Reactions (Slides 43–45)',
        points: [
          'Protective Extension (2nd to develop): Limbs extend toward direction of rapid displacement to catch a fall.',
          'Forward Parachute Reaction: Plunge infant head-first toward mat → arms extend & fingers splay. Onset 6–7 mos, persists for life.',
          'Equilibrium Reactions (Last & most advanced): Develop in all postures starting in prone; adapt whole-body COG over BOS via trunk/head lateral flexion and limb counter-movements.'
        ]
      }
    ]
  },
  {
    id: 'milestones-theories',
    title: 'Developmental Milestones & Theories',
    icon: Baby,
    color: 'emerald',
    summary: 'Gross/fine motor timelines, physiological flexion, Piaget’s cognitive stages, and Erikson’s psychosocial stages (Slides 46–67).',
    cards: [
      {
        subtitle: 'Key Motor & Fine Motor Milestones (Slides 48–50, 58–66)',
        points: [
          'Vision: Newborns are nearsighted and see best at 8–10 inches (distance to caregiver’s face); distinguish a real face from a picture at 3 mos; depth perception & color vision develop by 5 mos.',
          '2–3 mos: Prone on elbows, lifts head 45–90°; ATNR strongest at 2 mos.',
          '4 mos: Symmetry emerges; midline head control; pelvic bridging.',
          '5 mos: "Happy baby" (feet to mouth); pulls to sit with chin tuck and NO head lag.',
          '6–8 mos: Segmental rolling; sits independently (7 mos); pivots 360° in prone & belly crawls (7 mos); Radial Palmar grasp (7 mos—forearm pronation with radial deviation/raking toward thumb side of palm).',
          '8–10 mos: 4-point reciprocal creeping (9–10 mos); cruising; Radial Digital grasp (8–9 mos); Inferior Pincer grasp (9–12 mos).',
          '10–15 mos: Stands alone (10–11 mos); walks independently (12 mos); creeps up stairs & squat-to-stand (12–15 mos).',
          'Childhood: 24 mos (2-foot jump); 3.5 yrs (alternating stairs, hops on 1 foot); 6 yrs (rides bicycle, jumping jacks).'
        ]
      },
      {
        subtitle: 'Piaget’s Cognitive Stages (Slides 46, 51, 67)',
        points: [
          'Sensorimotor (0–2 yrs): Learns via sensory/motor actions; develops cause-and-effect and Object Permanence.',
          'Preoperational (2–7 yrs): Symbolic/pretend play, language explosion, unidimensional thinking.',
          'Concrete Operational (7–11 yrs): Logical thought with real objects, conservation, classification, inductive reasoning (abstract thinking still hard).',
          'Formal Operational (11+ yrs): Abstract problem solving, deductive & inductive reasoning.'
        ]
      },
      {
        subtitle: 'Erikson’s Psychosocial Stages (Slide 47)',
        points: [
          'Infancy: Trust vs. Mistrust | Late Infancy: Autonomy vs. Shame & Doubt.',
          'Preschool: Initiative vs. Guilt | School Age: Industry vs. Inferiority.',
          'Adolescence: Identity vs. Role Confusion | Early Adulthood: Intimacy vs. Isolation.',
          'Middle Adulthood: Generativity vs. Stagnation | Late Adulthood: Ego Integrity vs. Despair.'
        ]
      }
    ]
  },
  {
    id: 'assessments-systems',
    title: 'Assessments, Interventions & Service Models',
    icon: ClipboardList,
    color: 'amber',
    summary: 'Norm vs. Criterion-referenced tests, NDT/PNF/SI/Holds, and Medical vs. School vs. Early Intervention systems (Slides 68–87).',
    cards: [
      {
        subtitle: 'Psychometrics & Assessment Tools (Slides 69–76)',
        points: [
          'Reliability = consistency/repeatability; Validity = accuracy (does it measure what it claims?).',
          'Norm-Referenced (compares to typical peers; determines eligibility): PDMS-2 (0–6 yrs; 0–2 scale), BOT-2 (4–21 yrs; 8 subtests), Bayley, AIMS, PEDI.',
          'Criterion-Referenced (compares to defined milestones; best for treatment planning): GMFM-88 (measures quantity, not quality, in CP), SFA (K–6th grade, school-only), HELP.'
        ]
      },
      {
        subtitle: 'Pediatric Interventions & Carrying Holds (Slides 77–83)',
        points: [
          'NDT: Hands-on proximal key points of control to facilitate normal postural alignment/function.',
          'PNF: Diagonal functional movement patterns for strength & neuromuscular control.',
          'Conductive Education (CE): Conductor-led group setting, rhythmic intention, repetitive task series.',
          'Sensory Integration (SI): Controlled vestibular, proprioceptive, tactile input for sensory processing.',
          'Carrying Holds: Football/Prone hold (builds neck extensors/tummy time); Star hold (UEs extended, LEs abducted—breaks up flexor/adductor tone); Meatball hold (flexes UEs/LEs—breaks up extensor tone).'
        ]
      },
      {
        subtitle: 'Service Environments & Team Models (Slides 84–87)',
        points: [
          'Early Intervention (EI, Birth–3 yrs): IDEA Part C; family-centered in natural environment (home); uses an IFSP (Individualized Family Service Plan); Transdisciplinary model.',
          'Education System (3–21 yrs): School-based; educationally relevant goals; uses an IEP (Individualized Education Program); Interdisciplinary model.',
          'Team Models: Multidisciplinary (parallel, little communication) → Interdisciplinary (separate evals, shared info/goals) → Transdisciplinary (most integrated, crosses role boundaries, single primary provider).'
        ]
      }
    ]
  },
  {
    id: 'pathologies-nicu',
    title: 'Pediatric Pathologies & NICU Care',
    icon: Stethoscope,
    color: 'rose',
    summary: 'CP, TBI, Shaken Baby, JRA, Erb’s Palsy, AMC, Down Syndrome, Spina Bifida, ASD, OI, DMD, Perthes, and NICU protocols (Slides 88–134).',
    cards: [
      {
        subtitle: 'CP, TBI & Shaken Baby Syndrome (Slides 88–100)',
        illustration: 'cp-brain-map',
        points: [
          'Cerebral Palsy Motor Types: Cortex lesion → Spastic (most common); Basal Ganglia → Athetoid (fluctuating/writhing tone); Cerebellum → Ataxic (wide base of support, balance/coordination deficits). 1 in 3 have seizures.',
          'CP Anatomical Distributions: Diplegia = bilateral symmetric involvement of two limbs (primarily both lower extremities > upper extremities); Hemiplegia = unilateral involvement of the upper and lower extremity on the SAME side of the body; Quadriplegia = all four extremities + trunk.',
          'Postural & Contracture Risks: Persistent W-sitting (often linked to retained STNR) and sacral sitting predispose children to hip/hamstring contractures and poor trunk alignment.',
          'Meds/Surg: Baclofen pump (fewer side effects), Botox, Dorsal Rhizotomy (cuts afferent dorsal roots).',
          'TBI Severity: Mild (LOC <30 min; early HA/nausea/photophobia; late slowed processing/irritability), Moderate (LOC 30 min–24 hrs, GCS 9–12), Severe (LOC >24 hrs, GCS <8).',
          'Shaken Baby Syndrome: Non-accidental TBI; subdural & retinal hemorrhages WITHOUT external signs of abuse. SPTAs report suspected abuse to CI; PTAs report to supervising PT.'
        ]
      },
      {
        subtitle: 'Neuromuscular & Genetic Disorders (Slides 101–120)',
        illustration: 'erbs-palsy',
        points: [
          'JRA: Pauciarticular (≤4 joints, knees), Polyarticular (≥5 joints), Systemic (organs/rash/fever). Hyperemia causes epiphyseal overgrowth (leg length discrepancy). Rx: aquatic therapy, cryotherapy, joint protection.',
          'Erb’s Palsy: C5–C6 brachial plexus LMN injury → "Waiter’s tip" (shoulder IR/adducted, elbow extended, forearm pronated, wrist flexed). Most recover in 3–4 mos.',
          'Arthrogryposis (AMC): Non-progressive congenital contractures in all 4 limbs, clubfoot, diminished DTRs. Priority: 1 elbow in flexion (feeding/face) & 1 in extension (toileting/reach).',
          'Down Syndrome: Hypotonia, ligamentous laxity, single palmar crease. Red flag: Atlantoaxial Instability (C1–C2) → UMN signs (clumsiness, hyperreflexia, +Babinski, incontinence).',
          'Spina Bifida: Myelomeningocele = cord + meninges protrude → flaccid LEs, >80% hydrocephalus (shunt), latex allergy. Tethered Cord = progressive LE spasticity, back pain, urologic changes. Early upright standing frame.',
          'ASD: Rett Syndrome (hand-wringing stereotypes), Childhood Disintegrative (normal to age 2, regresses at 3–4), Asperger’s (normal/high IQ, pragmatic social deficits).'
        ]
      },
      {
        subtitle: 'Pediatric Orthopedics & NICU Care (Slides 121–134)',
        illustration: 'gowers-salter',
        points: [
          'Torticollis & Plagiocephaly: Left torticollis = head tilted LEFT, chin rotated RIGHT. Plagiocephaly = flat head from supine positioning/lack of tummy time.',
          'Osteogenesis Imperfecta (OI): Brittle bone (collagen defect), fractures, hypermobility. Rx: gentle handling, aquatic therapy, fracture prevention.',
          'Duchenne Muscular Dystrophy (DMD): X-linked; proximal weakness, calf pseudohypertrophy (fat/connective tissue), (+) Gower’s sign (walks hands up thighs to stand).',
          'Legg-Calvé-Perthes: Avascular necrosis of femoral head → limp, (+) Trendelenburg, hip/groin pain. Salter-Harris Fractures (Types I–V growth plate injuries).',
          'NICU Care: Adjusted Age (AA) = Chronological Age (CA) − weeks premature. Brazelton 6 States: QUIET ALERT is optimal for PT. Clustered care runs on a 3-hour cycle.'
        ]
      }
    ]
  },
  {
    id: 'geriatrics-lifecycle',
    title: 'Lifecycle & Geriatric Highlights',
    icon: TrendingUp,
    color: 'purple',
    summary: 'Cellular aging (apoptosis), fluid vs. crystallized intelligence, and age-related gait & mobility changes (Slides 135–185).',
    cards: [
      {
        subtitle: 'Cellular Aging & Cognitive Intelligence (Slides 150–151)',
        points: [
          'Apoptosis: Orderly, genetically programmed cell death ("cellular suicide") in which cells divide a pre-programmed number of times before dying and being cleared by macrophages.',
          'Fluid Intelligence (Declines with age): Ability to use short-term memory, create new concepts, perceive complex relationships, and perform abstract reasoning.',
          'Crystallized Intelligence (Improves with age): Cumulative lifelong knowledge shaped by education and sociocultural experiences; involves understanding principles, perspectives, and emotional/moral relationships (e.g., right/wrong, love/hate).'
        ]
      },
      {
        subtitle: 'Age-Related Gait, Bedrest & Homeostasis (Slides 141–149, 154–168)',
        points: [
          'Elderly Gait Pattern Changes: Characterized by smaller/shorter steps (shuffling gait), reduced step height, slower velocity, and a narrow base of support with decreased hip/knee flexion.',
          'Sarcopenia & Bedrest: Age-related loss of muscle mass/strength contributing to frailty and falls; bedrest causes ~3% strength loss per day. Prescribed exercise rule: "Anything above rest works" to prevent contractile protein accumulation.',
          'BADLs vs. IADLs: Basic ADLs = bathing, dressing, feeding, toileting. Instrumental ADLs = driving, shopping, cooking, managing money/medications, using the phone.'
        ]
      }
    ]
  }
];

const FLASHCARDS = [
  {
    id: 1,
    category: 'Embryology',
    q: 'What do the Neural Tube, Neural Crest, and Somites each develop into, and by what gestational week is the basic CNS formed?',
    a: '• Neural Tube → CNS (Brain & Spinal Cord)\n• Neural Crest → Peripheral Nervous System (PNS)\n• Somites → Spinal vertebrae\n• Completed by: 6th week of gestation.'
  },
  {
    id: 2,
    category: 'Embryology',
    q: 'Which prenatal stage (weeks 3–8) is considered the highest risk for major structural damage from teratogens?',
    a: 'The Embryonic Stage (weeks 3–8 of gestation), during which all major organ systems rapidly form.'
  },
  {
    id: 3,
    category: 'Primitive Reflexes',
    q: 'What is the integration age of the ATNR, and what are the classic signs if it is retained in school-age children?',
    a: 'Integrates: 4–6 months (Red flag if strong >6 mos).\nRetained signs: #1 reflex linked to reading/dyslexia, difficulty crossing midline, turns paper 90° to write vertically, risk of scoliosis/hip dislocation.'
  },
  {
    id: 4,
    category: 'Primitive Reflexes',
    q: 'How does the STNR present when the head is flexed vs. extended, when does it integrate, and how does retention affect mobility?',
    a: 'Head Flexed → Arms flex, legs extend.\nHead Extended → Arms extend, legs flex.\nIntegrates: 9–11 months.\nRetained: Cannot creep reciprocally on all fours (bunny hops, bottom scoots, bear walks), W-sitting, slumps at table.'
  },
  {
    id: 5,
    category: 'Primitive Reflexes',
    q: 'What does a retained Galant reflex look like clinically, and when should it normally integrate?',
    a: 'Integrates: 2 months.\nRetained signs: Asymmetrical sitting posture, scoliosis, bedwetting/bladder issues, sensitivity to clothing tags/waistbands, inability to sit still; common in Athetoid CP.'
  },
  {
    id: 6,
    category: 'Primitive Reflexes',
    q: 'When does the Babinski reflex integrate, and what is the clinical significance of a positive vs. absent Babinski?',
    a: 'Integrates: 9–10 months (latest 2 years old).\n• Positive after age 2: Corticospinal tract / Upper Motor Neuron (UMN) lesion.\n• Absent in a newborn: Red flag for UMN lesion.'
  },
  {
    id: 7,
    category: 'Postural Reactions',
    q: 'Describe the Landau reaction (stimulus, response, onset, and integration).',
    a: 'Stimulus: Hold infant in horizontal prone suspension under the tummy.\nResponse: Head, spine, UEs, and hips extend ("Superman" posture).\nOnset: 3–4 months | Integrates: 12–24 months.'
  },
  {
    id: 8,
    category: 'Postural Reactions',
    q: 'When does the Forward Parachute reaction emerge, and when does it integrate?',
    a: 'Onset: 6–7 months.\nIntegration: Never—it persists throughout life to protect the head/face during a fall.'
  },
  {
    id: 9,
    category: 'Milestones',
    q: 'List the fine motor grasp progression from 7 to 12 months (Radial Palmar, Radial Digital, Inferior Pincer).',
    a: '• 7 months: Radial Palmar grasp (cube)\n• 8–9 months: Radial Digital grasp (cube)\n• 9–12 months: Fine Inferior Pincer grasp (pellet)'
  },
  {
    id: 10,
    category: 'Milestones',
    q: 'At what age does an infant pull to sit with a chin tuck and NO head lag, and grab their feet in supine ("happy baby")?',
    a: '5 months old.'
  },
  {
    id: 11,
    category: 'Assessments',
    q: 'Differentiate Norm-Referenced vs. Criterion-Referenced pediatric tests and name 2 examples of each.',
    a: '• Norm-Referenced: Compares child to typical peers; determines service eligibility (PDMS-2, BOT-2, Bayley, AIMS, PEDI).\n• Criterion-Referenced: Compares to defined skill milestones; best for treatment planning (GMFM-88, SFA, HELP).'
  },
  {
    id: 12,
    category: 'Service Models',
    q: 'Contrast Early Intervention (EI) vs. School-Based PT (Age range, IDEA Part, and Document Name).',
    a: '• Early Intervention: Birth to 3 yrs, IDEA Part C, home/natural environment, uses an IFSP (Individualized Family Service Plan).\n• School System: 3 to 21 yrs, educationally relevant goals, uses an IEP (Individualized Education Program).'
  },
  {
    id: 13,
    category: 'Interventions',
    q: 'When would you use a "Star" carrying hold vs. a "Meatball" carrying hold?',
    a: '• Star Hold: Keeps LEs abducted & UEs extended → inhibits excessive UE flexor and LE adductor tone.\n• Meatball Hold: Flexes UEs and LEs into a ball → inhibits excessive extensor tone.'
  },
  {
    id: 14,
    category: 'Pathologies',
    q: 'Match the brain lesion location to the 3 motor types of Cerebral Palsy: Cortex, Basal Ganglia, Cerebellum.',
    a: '• Cortex → Spastic CP (most common)\n• Basal Ganglia → Athetoid CP (fluctuating/writhing tone)\n• Cerebellum → Ataxic CP (balance & coordination deficits)'
  },
  {
    id: 15,
    category: 'Pathologies',
    q: 'What are the hallmark signs of Shaken Baby Syndrome, and who does an SPTA report suspected abuse to?',
    a: 'Hallmark signs: Subdural hematoma and retinal hemorrhages WITHOUT external signs of abuse.\nReporting: SPTAs report immediately to their Clinical Instructor (CI); PTAs report to the supervising PT.'
  },
  {
    id: 16,
    category: 'Pathologies',
    q: 'What spinal levels and posture define Erb’s Palsy ("Waiter’s Tip")?',
    a: 'C5–C6 brachial plexus LMN injury.\nPosture: Shoulder adducted & internally rotated, elbow extended, forearm pronated, wrist/fingers flexed.'
  },
  {
    id: 17,
    category: 'Pathologies',
    q: 'What are the red flag signs of Atlantoaxial Instability (C1–C2) in a child with Down Syndrome?',
    a: 'Upper Motor Neuron (UMN) compression signs: increased clumsiness, hyperreflexia, positive Babinski, bowel/bladder incontinence, neck pain/torticollis, decreased hand function.'
  },
  {
    id: 18,
    category: 'NICU',
    q: 'Which of Brazelton’s 6 behavioral states is optimal for PT intervention in the NICU, and how is Adjusted Age calculated?',
    a: 'Optimal State: Quiet Alert state.\nFormula: Adjusted Age (AA) = Chronological Age (CA) − Weeks of Prematurity.'
  },
  {
    id: 19,
    category: 'Milestones',
    q: 'What are the key vision milestones at birth, 3 months, and 5 months, and what is the primary significance of the Palmar Grasp reflex?',
    a: 'Birth: Nearsighted; sees best at 8–10 inches.\n3 mos: Distinguishes a real face from a picture.\n5 mos: Depth perception and color vision develop.\nPalmar Grasp Significance: Bonding with caregiver and development of voluntary grasp.'
  },
  {
    id: 20,
    category: 'Pathologies',
    q: 'Contrast Diplegic vs. Hemiplegic Cerebral Palsy, and describe the forearm/hand mechanics of a 7-month Radial Palmar grasp.',
    a: 'Diplegia: Symmetric involvement of 2 limbs (primarily both LEs).\nHemiplegia: Involvement of UE and LE on the SAME side.\n7-mo Radial Palmar Grasp: Forearm pronation with radial deviation (raking/grasping toward the thumb side of the palm).'
  },
  {
    id: 21,
    category: 'Lifecycle & Geriatrics',
    q: 'Contrast Fluid Intelligence vs. Crystallized Intelligence, and define Apoptosis.',
    a: 'Fluid Intelligence (declines): Short-term memory, abstract reasoning, solving novel problems.\nCrystallized Intelligence (improves): Cumulative lifelong knowledge, education, understanding principles/perspectives (right/wrong).\nApoptosis: Genetically programmed cell death.'
  }
];

const EXAM_QUESTIONS = [
  {
    id: 1,
    category: 'Embryology',
    question: 'During embryonic development, which structure differentiates from the primitive ectoderm to form the peripheral nervous system (PNS), and by what gestational week is the basic form of the CNS completed?',
    illustration: 'neural-tube',
    options: [
      'Neural tube; 4th week of gestation',
      'Neural crest; 6th week of gestation',
      'Somites; 8th week of gestation',
      'Blastocyst; 12th week of gestation'
    ],
    correct: 1,
    rationale: 'The neural crest forms the peripheral nervous system (PNS), the neural tube forms the central nervous system (CNS), and somites form the spinal vertebrae. The basic CNS form is completed by the 6th week of gestation (Slides 3–4).'
  },
  {
    id: 2,
    category: 'Primitive Reflexes',
    question: 'An 8-year-old child referred to PT demonstrates difficulty crossing midline, struggles significantly with reading (dyslexia), and turns their notebook 90 degrees to write vertically. Which retained primitive reflex is MOST strongly associated with these findings?',
    illustration: 'atnr-stnr',
    options: [
      'Symmetrical Tonic Neck Reflex (STNR)',
      'Galant Reflex',
      'Asymmetrical Tonic Neck Reflex (ATNR)',
      'Moro Reflex'
    ],
    correct: 2,
    rationale: 'Retention of the ATNR (which should integrate by 4–6 months) prevents midline crossing, causes children to turn paper 90° to write vertically, and is cited as the single most important primitive reflex associated with reading challenges/dyslexia (Slide 26).'
  },
  {
    id: 3,
    category: 'Primitive Reflexes',
    question: 'A 14-month-old infant cannot reciprocally crawl on hands and knees; instead, the child "bunny hops" forward or bottom-scoots and frequently sits in a "W" position. Which primitive reflex failed to integrate at 9–11 months?',
    illustration: 'atnr-stnr',
    options: [
      'Tonic Labyrinthine Reflex (TLR)',
      'Symmetrical Tonic Neck Reflex (STNR)',
      'Palmar Grasp Reflex',
      'Landau Reaction'
    ],
    correct: 1,
    rationale: 'The STNR normally integrates at 9–11 months. Without integration, head flexion causes arms to flex/legs to extend and head extension causes arms to extend/legs to flex, preventing reciprocal 4-point crawling and leading to bunny hopping and W-sitting (Slides 27–28).'
  },
  {
    id: 4,
    category: 'Primitive Reflexes',
    question: 'While performing a neurological screen on a 3-year-old child, you stroke the lateral sole of the foot toward the ball and across to the great toe. The great toe extends and the remaining toes fan outward. How should you interpret this finding?',
    illustration: 'babinski-galant',
    options: [
      'Normal developmental response until age 5',
      'Positive Babinski sign indicating possible corticospinal tract (UMN) damage',
      'Retained Plantar Grasp reflex interfering with shoe wear',
      'Normal Landau righting response'
    ],
    correct: 1,
    rationale: 'The Babinski reflex normally integrates by 9–10 months (and at the very latest by 2 years old). A positive Babinski (great toe extension + fanning) after age 2 indicates possible corticospinal tract / Upper Motor Neuron disease (Slide 29).'
  },
  {
    id: 5,
    category: 'Primitive Reflexes',
    question: 'A 6-year-old child with athetoid cerebral palsy exhibits an asymmetrical sitting posture, scoliosis, and extreme sensitivity to tags and waistbands on clothing. Which primitive reflex should have integrated at 2 months of age?',
    illustration: 'babinski-galant',
    options: [
      'Galant Reflex',
      'Traction Response',
      'Walking/Stepping Reflex',
      'Moro Reflex'
    ],
    correct: 0,
    rationale: 'The Galant reflex integrates at 2 months. Without integration, it causes asymmetrical sitting posture, scoliosis, bladder issues/bedwetting, tag/waistband sensitivity, and is frequently seen in children with athetoid CP (Slide 18).'
  },
  {
    id: 6,
    category: 'Postural Reactions',
    question: 'You hold a 5-month-old infant in horizontal prone suspension supported under the abdomen. The infant actively lifts their head, arches their spine, and extends their arms and legs into a "Superman" posture. What reaction is this, and when does it integrate?',
    illustration: 'landau-parachute',
    options: [
      'Forward Parachute reaction; persists throughout life',
      'Landau reaction; integrates at 12–24 months',
      'Tonic Labyrinthine Reflex; integrates at 6 months',
      'Optical Righting reaction; integrates at 10 months'
    ],
    correct: 1,
    rationale: 'The Landau reaction (whole-body righting against gravity in prone suspension) emerges at 3–4 months, produces a "Superman" extension posture, and integrates between 12–24 months (Slide 42).'
  },
  {
    id: 7,
    category: 'Postural Reactions',
    question: 'Which statement accurately describes the Forward Parachute reaction?',
    illustration: 'landau-parachute',
    options: [
      'It emerges at 2 months and integrates by 6 months',
      'It emerges at 6–7 months and persists throughout life',
      'It is the first postural reaction to develop in newborns',
      'It elicits flexion of the upper extremities to tuck the chin'
    ],
    correct: 1,
    rationale: 'The Forward Parachute (protective extension downward) emerges at 6–7 months as the infant’s UEs extend and fingers splay to break a fall, and it persists throughout life (Slide 44).'
  },
  {
    id: 8,
    category: 'Motor Control',
    question: 'An 8-month-old infant is able to maintain a quadruped position and is practicing rocking forward and backward over their hands and knees before beginning to creep. Which stage of motor control does this represent?',
    options: [
      'Stage 1: Mobility',
      'Stage 2: Stability',
      'Stage 3: Controlled Mobility',
      'Stage 4: Skill'
    ],
    correct: 2,
    rationale: 'Controlled Mobility (Stage 3) occurs when mobility is superimposed on previously developed postural stability via weight-shifting within a posture (proximal mobility combined with distal stability) (Slide 34).'
  },
  {
    id: 9,
    category: 'Milestones',
    question: 'During a developmental screening, a typically developing infant pulls to sit with a chin tuck and NO head lag, and grabs their feet to bring them to their mouth in supine ("happy baby"). What is the approximate chronological age of this infant?',
    options: [
      '2 months',
      '4 months',
      '5 months',
      '9 months'
    ],
    correct: 2,
    rationale: 'At 5 months, an infant demonstrates "bottom lifting" (grabbing feet to mouth in supine) and leads with a chin tuck with no head lag when pulled from supine to sit (Slide 60).'
  },
  {
    id: 10,
    category: 'Milestones',
    question: 'Which fine motor grasp is typically expected when an infant is 8–9 months old and picks up a 1-inch cube?',
    options: [
      'Ulnar palmar raking grasp',
      'Radial palmar grasp',
      'Radial digital grasp',
      'Fine inferior pincer grasp'
    ],
    correct: 2,
    rationale: 'On a cube: Radial Palmar grasp develops at 7 months, and Radial Digital grasp develops at 8–9 months. Fine Inferior Pincer grasp (on a pellet) develops at 9–12 months (Slide 50).'
  },
  {
    id: 11,
    category: 'Theories',
    question: 'A 9-year-old elementary student is able to classify objects, understand conservation of volume, and use inductive logic with tangible items, though abstract hypothetical reasoning remains difficult. According to Piaget, which cognitive stage is this child in?',
    options: [
      'Sensorimotor Stage',
      'Preoperational Stage',
      'Concrete Operational Stage',
      'Formal Operational Stage'
    ],
    correct: 2,
    rationale: 'Piaget’s Concrete Operational stage (ages 7–11) is characterized by logical problem-solving with real/concrete objects, classification, conservation, and inductive reasoning (Slides 46, 67).'
  },
  {
    id: 12,
    category: 'Assessments',
    question: 'A pediatric physical therapist wants to select a criterion-referenced assessment to measure how much gross motor activity (quantity) a child with cerebral palsy can accomplish in order to guide treatment planning. Which tool is MOST appropriate?',
    options: [
      'Peabody Developmental Motor Scales-2 (PDMS-2)',
      'Bruininks-Oseretsky Test of Motor Proficiency-2 (BOT-2)',
      'Gross Motor Function Measure (GMFM-88)',
      'Alberta Infant Motor Scale (AIMS)'
    ],
    correct: 2,
    rationale: 'The GMFM-88 is a criterion-referenced tool specifically designed to measure change in motor function over time in children with CP, focusing on quantity accomplished rather than quality (Slides 74–75).'
  },
  {
    id: 13,
    category: 'Service Models',
    question: 'A 22-month-old toddler with developmental delay receives home-based physical therapy funded under IDEA Part C. Which service document guides this child’s family-centered care, and what happens when the child turns 3 years old?',
    options: [
      'IEP; transitions to hospital-based multidisciplinary care',
      'IFSP; transitions to an education-centered IEP in the school system',
      '504 Plan; services terminate automatically at age 3',
      'IFSP; remains under IDEA Part C until age 6'
    ],
    correct: 1,
    rationale: 'Early Intervention (birth to 3 years) is governed by IDEA Part C and uses an Individualized Family Service Plan (IFSP). At age 3, services transition to the public school system under an education-centered IEP (Slides 77, 85–86).'
  },
  {
    id: 14,
    category: 'Interventions',
    question: 'A parent asks how to carry their 6-month-old infant who has strong extensor tone and frequently arches their back. Which carrying position should the PTA recommend to inhibit extensor dominance?',
    options: [
      'Football hold',
      'Star hold',
      'Meatball (flexion) hold',
      'Vertical axillary suspension'
    ],
    correct: 2,
    rationale: 'The "Meatball" or flexion hold flexes the infant’s UEs and LEs together to break up excessive extensor tone. (The Star hold breaks up LE adductor/UE flexor tone; the Football hold promotes neck extension) (Slide 83).'
  },
  {
    id: 15,
    category: 'Pathologies',
    question: 'A child diagnosed with Athetoid Cerebral Palsy demonstrates fluctuating muscle tone with slow, writhing, involuntary movements. Where is the primary CNS lesion located?',
    illustration: 'cp-brain-map',
    options: [
      'Cerebral cortex',
      'Basal ganglia (extrapyramidal)',
      'Cerebellum',
      'Anterior horn cells of the spinal cord'
    ],
    correct: 1,
    rationale: 'Damage near the basal ganglia causes athetoid/dyskinetic CP (fluctuating tone and writhing movements). Cortex damage causes spastic CP, and cerebellar damage causes ataxic CP (Slides 54, 89).'
  },
  {
    id: 16,
    category: 'Pathologies',
    question: 'An SPTA treating an infant notices lethargy, poor feeding, unexplained vomiting, and medical chart notes showing retinal and subdural hemorrhages with no external bruising. Suspecting Shaken Baby Syndrome, what is the SPTA’s immediate legal and ethical responsibility?',
    options: [
      'Confront the parents directly before documenting',
      'Wait until the next visit to verify if additional signs appear',
      'Report the suspicion immediately to their Clinical Instructor (CI)',
      'Discharge the patient without notifying the supervising PT'
    ],
    correct: 2,
    rationale: 'Shaken Baby Syndrome presents with subdural and retinal hemorrhages often without external signs of abuse. SPTAs are mandated reporters and must immediately report suspected abuse to their Clinical Instructor (PTAs report to their supervising PT) (Slides 99–100).'
  },
  {
    id: 17,
    category: 'Pathologies',
    question: 'A newborn presents with the right arm adducted and internally rotated at the shoulder, elbow extended, forearm pronated, and wrist flexed ("waiter’s tip" deformity) following shoulder dystocia at birth. Which nerve roots are involved?',
    illustration: 'erbs-palsy',
    options: [
      'C8–T1 (Klumpke’s palsy)',
      'C5–C6 (Erb’s palsy)',
      'C1–C2 (Atlantoaxial instability)',
      'L2–L4 (Lumbar plexus)'
    ],
    correct: 1,
    rationale: 'Erb’s palsy is a lower motor neuron brachial plexus injury at C5–C6 affecting the deltoid, rotator cuff, biceps, brachialis, and coracobrachialis, producing the classic "waiter’s tip" posture (Slides 104–105).'
  },
  {
    id: 18,
    category: 'Pathologies',
    question: 'While working with a 7-year-old boy with Down Syndrome, you observe new-onset clumsiness, hyperreflexia in the lower extremities, a positive Babinski sign, and recent urinary incontinence. What emergency condition must you suspect?',
    options: [
      'Tethered cord syndrome',
      'Atlantoaxial instability (C1–C2 dislocation compressing the spinal cord)',
      'Legg-Calvé-Perthes disease',
      'Juvenile Rheumatoid Arthritis flare'
    ],
    correct: 1,
    rationale: 'Children with Down Syndrome have ligamentous laxity that puts them at risk for Atlantoaxial Instability (C1–C2). Subluxation causes Upper Motor Neuron signs (clumsiness, hyperreflexia, +Babinski, incontinence, torticollis) (Slide 111).'
  },
  {
    id: 19,
    category: 'Pathologies',
    question: 'A 5-year-old boy with Duchenne Muscular Dystrophy rises from the floor by pushing into a bear-stand and walking his hands sequentially up his thighs to achieve upright stance. What is this clinical sign called, and what causes it?',
    illustration: 'gowers-salter',
    options: [
      'Trendelenburg sign; gluteus medius weakness',
      'Gower’s sign; proximal pelvic girdle and quadriceps weakness',
      'Ortolani sign; congenital hip dysplasia',
      'Babinski sign; upper motor neuron spasticity'
    ],
    correct: 1,
    rationale: 'Gower’s maneuver/sign is a hallmark of Duchenne Muscular Dystrophy, where the child uses their hands to push up their legs due to severe proximal pelvic girdle and lower extremity weakness (Slides 125–126).'
  },
  {
    id: 20,
    category: 'NICU',
    question: 'An infant born at 32 weeks gestation is now 12 weeks old chronologically. According to Brazelton’s behavioral states, when is the best time to perform PT interventions, and what is the infant’s Adjusted Age (AA)?',
    options: [
      'Active awake state; Adjusted Age = 20 weeks',
      'Quiet alert state; Adjusted Age = 4 weeks',
      'Drowsy state; Adjusted Age = 8 weeks',
      'Light sleep state; Adjusted Age = 12 weeks'
    ],
    correct: 1,
    rationale: 'Full-term gestation is 40 weeks, so the infant was born 8 weeks premature (40 − 32 = 8). Adjusted Age = CA (12 wks) − 8 wks premature = 4 weeks. Brazelton’s "Quiet Alert" state is the optimal window for NICU PT intervention (Slides 131, 133).'
  },
  {
    id: 21,
    category: 'Primitive Reflexes',
    question: 'A 15-month-old child presents with a 3-month gross motor developmental delay (functioning at a 12-month level) and is unable to reciprocally crawl on hands and knees. Which primitive reflex is most likely RETAINED beyond its normal integration window?',
    options: [
      'Symmetrical Tonic Neck Reflex (STNR)',
      'Walking/Stepping Reflex',
      'Traction Response',
      'Palmar Grasp Reflex'
    ],
    correct: 0,
    rationale: 'A retained reflex is one that persists past its normal integration age. The STNR integrates at 9–11 months; if retained at 12–15 months, it links head motion to reciprocal limb movement and prevents normal 4-point crawling (Slides 27–28).'
  },
  {
    id: 22,
    category: 'Milestones',
    question: 'During fine motor development at 7 months of age, an infant transitions from a primitive ulnar raking grasp to a radial palmar grasp on a cube. Which forearm and wrist motions characterize this progression, and at what age do depth perception and color vision typically emerge?',
    options: [
      'Forearm supination with ulnar deviation; 3 months',
      'Forearm pronation with radial deviation; 5 months',
      'Forearm neutral with wrist extension; 2 months',
      'Forearm pronation with ulnar deviation; 9 months'
    ],
    correct: 1,
    rationale: 'At 7 months, infants use forearm pronation and radial deviation to achieve a radial palmar grasp (bringing objects toward the thumb side). Newborns see best at 8–10 inches, recognize real faces at 3 months, and develop color vision and depth perception by 5 months (Slides 48, 50).'
  },
  {
    id: 23,
    category: 'Pathologies',
    question: 'A pediatric PT evaluation documents "Spastic Diplegic Cerebral Palsy." Which anatomical distribution of motor impairment does this diagnosis describe?',
    options: [
      'Involvement of the upper and lower extremity on the same side of the body',
      'Symmetric involvement primarily affecting both lower extremities more than the upper extremities',
      'Involvement of a single upper extremity only',
      'Fluctuating writhing movements caused by a cerebellar lesion'
    ],
    correct: 1,
    rationale: 'Diplegia refers to symmetric involvement of two limbs—most commonly both lower extremities (with minimal upper extremity involvement). Hemiplegia affects the UE and LE on the same side of the body.'
  },
  {
    id: 24,
    category: 'Lifecycle & Geriatrics',
    question: 'Which cognitive capacity continues to improve with age based on cumulative education, life experiences, and understanding of social principles, and what is the term for genetically programmed cell death?',
    options: [
      'Fluid intelligence; Necrosis',
      'Crystallized intelligence; Apoptosis',
      'Abstract reasoning; Sarcopenia',
      'Short-term memory; Osteomalacia'
    ],
    correct: 1,
    rationale: 'Crystallized intelligence reflects cumulative lifelong learning and improves with age (whereas fluid intelligence/abstract short-term processing declines). Apoptosis is orderly, genetically programmed cell death (Slides 150–151).'
  }
];

const MAS_GRADES = [
  { grade: '0', desc: 'No increase in muscle tone.' },
  { grade: '1', desc: 'Slight increase in muscle tone, manifested by a catch and release or by minimal resistance at the end of the ROM when the affected part is moved in flexion or extension.' },
  { grade: '1+', desc: 'Slight increase in muscle tone, manifested by a catch, followed by minimal resistance throughout the remainder (less than half) of the ROM.' },
  { grade: '2', desc: 'More marked increase in muscle tone through most of the ROM, but affected part(s) easily moved.' },
  { grade: '3', desc: 'Considerable increase in muscle tone; passive movement difficult.' },
  { grade: '4', desc: 'Affected part(s) rigid in flexion or extension.' }
];

const RANCHO_LEVELS = [
  { level: 'Level I', title: 'No Response', desc: 'No response to pain, touch, sound, or sight.' },
  { level: 'Level II', title: 'Generalized Response', desc: 'Generalized, non-purposeful reflex response to pain.' },
  { level: 'Level III', title: 'Localized Response', desc: 'Blinks to strong light, turns toward/away from sound, inconsistent response to commands.' },
  { level: 'Level IV', title: 'Confused-Agitated', desc: 'Alert, very active, aggressive/bizarre behavior, non-purposeful motor activity, extremely short attention span.' },
  { level: 'Level V', title: 'Confused-Non-Agitated', desc: 'Gross attention to environment, highly distractible, requires continual redirection, agitated by overstimulation.' },
  { level: 'Level VI', title: 'Confused-Appropriate', desc: 'Inconsistent orientation, impaired recent memory, consistently follows simple directions, goal-directed with assistance.' },
  { level: 'Level VII', title: 'Automatic-Appropriate', desc: 'Performs daily routine in familiar environment in automatic, robot-like manner; lacks realistic future planning.' },
  { level: 'Level VIII', title: 'Purposeful-Appropriate', desc: 'Alert, oriented, recalls and integrates past and recent events, independent in home/community.' }
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [activeTab, setActiveTab] = useState('study');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModuleId, setSelectedModuleId] = useState('all');

  // Flashcard state
  const [cardCategory, setCardCategory] = useState('All');
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredCards, setMasteredCards] = useState([]);

  // Interactive Calculators state
  const [chronologicalWeeks, setChronologicalWeeks] = useState(16);
  const [gestationalWeeksAtBirth, setGestationalWeeksAtBirth] = useState(30);
  const [gcsEye, setGcsEye] = useState(4);
  const [gcsMotor, setGcsMotor] = useState(6);
  const [gcsVerbal, setGcsVerbal] = useState(5);

  // Mock Exam state
  const [examStarted, setExamStarted] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [showRationale, setShowRationale] = useState(false);
  const [examSubmitted, setExamSubmitted] = useState(false);

  // Filtered Study Modules
  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STUDY_MODULES.filter(mod => selectedModuleId === 'all' || mod.id === selectedModuleId)
      .map(mod => {
        if (!q) return mod;
        const matchedCards = mod.cards.filter(
          c =>
            c.subtitle.toLowerCase().includes(q) ||
            c.points.some(p => p.toLowerCase().includes(q))
        );
        if (
          mod.title.toLowerCase().includes(q) ||
          mod.summary.toLowerCase().includes(q) ||
          matchedCards.length > 0
        ) {
          return {
            ...mod,
            cards: matchedCards.length > 0 ? matchedCards : mod.cards
          };
        }
        return null;
      })
      .filter(Boolean);
  }, [searchQuery, selectedModuleId]);

  // Filtered Flashcards
  const flashcardCategories = useMemo(
    () => ['All', ...Array.from(new Set(FLASHCARDS.map(f => f.category)))],
    []
  );

  const activeFlashcards = useMemo(() => {
    if (cardCategory === 'All') return FLASHCARDS;
    return FLASHCARDS.filter(f => f.category === cardCategory);
  }, [cardCategory]);

  const currentFlashcard = activeFlashcards[cardIndex] || activeFlashcards[0];

  // Adjusted Age Calculation (NICU)
  const weeksPremature = Math.max(0, 40 - Number(gestationalWeeksAtBirth || 40));
  const adjustedAgeWeeks = Number(chronologicalWeeks || 0) - weeksPremature;

  // Glasgow Coma Scale Calculation
  const gcsTotal = Number(gcsEye) + Number(gcsMotor) + Number(gcsVerbal);
  const gcsSeverity =
    gcsTotal >= 13
      ? { label: 'Mild TBI (13–15)', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' }
      : gcsTotal >= 9
      ? { label: 'Moderate TBI (9–12)', color: 'text-amber-700 bg-amber-50 border-amber-200' }
      : { label: 'Severe TBI (≤ 8)', color: 'text-rose-700 bg-rose-50 border-rose-200' };

  // Exam Scoring
  const examScore = useMemo(() => {
    let correct = 0;
    EXAM_QUESTIONS.forEach(q => {
      if (userAnswers[q.id] === q.correct) correct++;
    });
    return correct;
  }, [userAnswers]);

  const handleSelectOption = (questionId, optionIdx) => {
    if (examSubmitted) return;
    setUserAnswers(prev => ({ ...prev, [questionId]: optionIdx }));
    setShowRationale(true);
  };

  const resetExam = () => {
    setUserAnswers({});
    setCurrentQIndex(0);
    setShowRationale(false);
    setExamSubmitted(false);
    setExamStarted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* TOP HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm shrink-0">
              <Baby className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                PTA 1500 • PEDS Final Exam Mastery
              </h1>
              <p className="text-xs text-slate-500 hidden sm:block">
                Pediatric &amp; Lifecycle Physical Therapy Review (Slides 1–185)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              <Award className="w-3.5 h-3.5" />
              Mastered: {masteredCards.length}/{FLASHCARDS.length}
            </span>
            {Object.keys(userAnswers).length > 0 && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Quiz: {examScore}/{EXAM_QUESTIONS.length}
              </span>
            )}
          </div>
        </div>

        {/* PRIMARY NAVIGATION TABS */}
        <nav className="max-w-6xl mx-auto px-4 flex gap-1 overflow-x-auto no-scrollbar">
          {[
            { id: 'study', label: 'Study Guide', icon: BookOpen },
            { id: 'flashcards', label: `Flashcards (${masteredCards.length}/${FLASHCARDS.length})`, icon: Layers },
            { id: 'tools', label: 'Clinical Scales & Calculators', icon: Calculator },
            { id: 'exam', label: `Mock Final Exam (${EXAM_QUESTIONS.length} Qs)`, icon: Award }
          ].map(item => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                  active
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* MAIN CONTENT CONTAINER */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
        {/* =================================================================== */}
        {/* TAB 1: HIGH-YIELD STUDY GUIDE                                       */}
        {/* =================================================================== */}
        {activeTab === 'study' && (
          <div className="space-y-6">
            {/* Search & Module Filter Bar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search reflexes, milestones, CP, Erb's palsy, IFSP/IEP, NICU..."
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl"
                  >
                    Clear Search
                  </button>
                )}
              </div>

              {/* Topic Pills */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedModuleId('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    selectedModuleId === 'all'
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  All Topics ({STUDY_MODULES.length})
                </button>
                {STUDY_MODULES.map(mod => (
                  <button
                    key={mod.id}
                    onClick={() => setSelectedModuleId(mod.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      selectedModuleId === mod.id
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {mod.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Study Module Cards */}
            {filteredModules.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
                <p className="text-slate-500 text-sm">
                  No study topics matched "{searchQuery}". Try searching another term.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredModules.map(mod => {
                  const Icon = mod.icon;
                  return (
                    <section
                      key={mod.id}
                      className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
                    >
                      <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white flex items-start gap-3.5">
                        <div className="p-2.5 rounded-xl bg-blue-600/10 text-blue-600 shrink-0 mt-0.5">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h2 className="text-lg font-bold text-slate-900">{mod.title}</h2>
                          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{mod.summary}</p>
                        </div>
                      </div>

                      <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {mod.cards.map((card, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:border-blue-200 transition-colors flex flex-col justify-between"
                          >
                            <div>
                              <h3 className="text-sm font-bold text-blue-900 mb-2.5 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                                {card.subtitle}
                              </h3>
                              {card.illustration && <MedicalIllustration type={card.illustration} />}
                              <ul className="space-y-2">
                                {card.points.map((pt, pIdx) => (
                                  <li
                                    key={pIdx}
                                    className="text-xs sm:text-sm text-slate-700 leading-relaxed pl-3.5 relative before:content-['•'] before:absolute before:left-0 before:text-blue-500 before:font-bold"
                                  >
                                    {pt}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* =================================================================== */}
        {/* TAB 2: INTERACTIVE FLASHCARDS                                       */}
        {/* =================================================================== */}
        {activeTab === 'flashcards' && (
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Category Filter */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex flex-wrap gap-1.5">
                {flashcardCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                      setCardCategory(cat);
                      setCardIndex(0);
                      setIsFlipped(false);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      cardCategory === cat
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <span className="text-xs font-bold text-slate-500">
                Card {cardIndex + 1} of {activeFlashcards.length}
              </span>
            </div>

            {/* Interactive Flip Card */}
            {currentFlashcard && (
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="cursor-pointer select-none bg-white rounded-3xl border-2 border-slate-200 hover:border-blue-400 shadow-md p-6 sm:p-10 min-h-[280px] flex flex-col justify-between transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {currentFlashcard.category}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    {isFlipped ? 'ANSWER (Click to see Question)' : 'QUESTION (Click to reveal Answer)'}
                  </span>
                </div>

                <div className="my-6">
                  {!isFlipped ? (
                    <p className="text-lg sm:text-xl font-bold text-slate-900 leading-snug text-center">
                      {currentFlashcard.q}
                    </p>
                  ) : (
                    <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-5">
                      <p className="text-sm sm:text-base text-slate-800 whitespace-pre-line leading-relaxed font-medium">
                        {currentFlashcard.a}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      const exists = masteredCards.includes(currentFlashcard.id);
                      setMasteredCards(prev =>
                        exists
                          ? prev.filter(id => id !== currentFlashcard.id)
                          : [...prev, currentFlashcard.id]
                      );
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                      masteredCards.includes(currentFlashcard.id)
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {masteredCards.includes(currentFlashcard.id) ? 'Mastered!' : 'Mark as Mastered'}
                  </button>

                  <span className="text-xs text-blue-600 font-semibold">Tap card to flip</span>
                </div>
              </div>
            )}

            {/* Flashcard Controls */}
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={() => {
                  setIsFlipped(false);
                  setCardIndex(prev => (prev === 0 ? activeFlashcards.length - 1 : prev - 1));
                }}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              <button
                onClick={() => {
                  setIsFlipped(false);
                  setCardIndex(prev => (prev + 1) % activeFlashcards.length);
                }}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-sm font-semibold text-white hover:bg-blue-700 shadow-sm"
              >
                Next Card
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* TAB 3: CLINICAL SCALES & CALCULATORS                                */}
        {/* =================================================================== */}
        {activeTab === 'tools' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* NICU Adjusted Age Calculator */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
                <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                    <Baby className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      NICU Adjusted Age (AA) Calculator
                    </h2>
                    <p className="text-xs text-slate-500">
                      Slide 131: AA = Chronological Age (CA) − Weeks of Prematurity
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Gestational Age at Birth (Weeks)
                    </label>
                    <input
                      type="number"
                      min="22"
                      max="40"
                      value={gestationalWeeksAtBirth}
                      onChange={e => setGestationalWeeksAtBirth(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-[11px] text-slate-500">Full term = 40 weeks</span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Chronological Age Since Birth (Weeks)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="104"
                      value={chronologicalWeeks}
                      onChange={e => setChronologicalWeeks(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-blue-800">
                      Weeks Premature: <span className="font-bold">{weeksPremature} wks</span>
                    </p>
                    <p className="text-sm font-extrabold text-blue-950 mt-0.5">
                      Adjusted Age (AA): {adjustedAgeWeeks} weeks (
                      {(adjustedAgeWeeks / 4.33).toFixed(1)} months)
                    </p>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 bg-white text-blue-700 rounded-lg border border-blue-200">
                    Brazelton Optimal State: Quiet Alert
                  </span>
                </div>
              </div>

              {/* Glasgow Coma Scale (GCS) Calculator */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
                <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                  <div className="p-2 rounded-lg bg-rose-50 text-rose-600">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Pediatric TBI Glasgow Coma Scale (GCS)
                    </h2>
                    <p className="text-xs text-slate-500">
                      Slides 95–96: Mild (13–15), Moderate (9–12), Severe (≤8)
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Eye Opening (1–4)
                    </label>
                    <select
                      value={gcsEye}
                      onChange={e => setGcsEye(Number(e.target.value))}
                      className="w-full px-2.5 py-2 text-xs border border-slate-300 rounded-xl bg-white"
                    >
                      <option value={4}>4 - Spontaneous</option>
                      <option value={3}>3 - To speech</option>
                      <option value={2}>2 - To pain</option>
                      <option value={1}>1 - None</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Motor Response (1–6)
                    </label>
                    <select
                      value={gcsMotor}
                      onChange={e => setGcsMotor(Number(e.target.value))}
                      className="w-full px-2.5 py-2 text-xs border border-slate-300 rounded-xl bg-white"
                    >
                      <option value={6}>6 - Obeys commands</option>
                      <option value={5}>5 - Localizes pain</option>
                      <option value={4}>4 - Withdraws</option>
                      <option value={3}>3 - Abnormal flexion</option>
                      <option value={2}>2 - Extensor response</option>
                      <option value={1}>1 - None</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Verbal Response (1–5)
                    </label>
                    <select
                      value={gcsVerbal}
                      onChange={e => setGcsVerbal(Number(e.target.value))}
                      className="w-full px-2.5 py-2 text-xs border border-slate-300 rounded-xl bg-white"
                    >
                      <option value={5}>5 - Oriented</option>
                      <option value={4}>4 - Confused conv.</option>
                      <option value={3}>3 - Inappropriate words</option>
                      <option value={2}>2 - Incomprehensible</option>
                      <option value={1}>1 - None</option>
                    </select>
                  </div>
                </div>

                <div
                  className={`p-3.5 rounded-xl border flex items-center justify-between ${gcsSeverity.color}`}
                >
                  <span className="text-sm font-extrabold">Total GCS Score: {gcsTotal} / 15</span>
                  <span className="text-xs font-bold uppercase tracking-wide">
                    {gcsSeverity.label}
                  </span>
                </div>
              </div>
            </div>

            {/* Reference Tables: Modified Ashworth Scale & Rancho Los Amigos */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Modified Ashworth Scale */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 bg-slate-900 text-white">
                  <h3 className="text-sm font-bold">Modified Ashworth Scale (Spasticity)</h3>
                  <p className="text-xs text-slate-300">Slide 57 • Grades 0 to 4</p>
                </div>
                <div className="divide-y divide-slate-100">
                  {MAS_GRADES.map(item => (
                    <div key={item.grade} className="p-3.5 flex items-start gap-3">
                      <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-extrabold text-xs shrink-0 border border-blue-200">
                        Grade {item.grade}
                      </span>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rancho Los Amigos Scale */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 bg-indigo-900 text-white">
                  <h3 className="text-sm font-bold">
                    Rancho Los Amigos Levels of Cognitive Functioning
                  </h3>
                  <p className="text-xs text-indigo-200">Slide 97 • TBI Recovery Levels I–VIII</p>
                </div>
                <div className="divide-y divide-slate-100">
                  {RANCHO_LEVELS.map(item => (
                    <div key={item.level} className="p-3 flex items-start gap-3">
                      <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-bold text-xs shrink-0 border border-indigo-200">
                        {item.level}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-slate-900">{item.title}</p>
                        <p className="text-xs text-slate-600 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* TAB 4: COMPREHENSIVE MOCK FINAL EXAM                                */}
        {/* =================================================================== */}
        {activeTab === 'exam' && (
          <div className="max-w-3xl mx-auto">
            {!examStarted ? (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 text-center space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center mx-auto shadow-md">
                  <Award className="w-8 h-8" />
                </div>
                <div className="space-y-2 max-w-xl mx-auto">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    PTA 1500 PEDS Comprehensive Final Exam
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600">
                    {EXAM_QUESTIONS.length} NPTE-style clinical scenario questions covering Embryology, Primitive Reflexes,
                    Postural Reactions, Milestones, Assessments, Interventions, Pediatric Pathologies, NICU Care, and Lifecycle Aging.
                  </p>
                </div>
                <button
                  onClick={() => setExamStarted(true)}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm transition-all"
                >
                  Start Practice Final Exam
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ) : examSubmitted ? (
              /* EXAM RESULTS SUMMARY */
              <div className="space-y-6">
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 text-center space-y-4">
                  <span className="inline-block px-4 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                    EXAM COMPLETE
                  </span>
                  <h2 className="text-3xl font-extrabold text-slate-900">
                    Score: {examScore} / {EXAM_QUESTIONS.length} (
                    {Math.round((examScore / EXAM_QUESTIONS.length) * 100)}%)
                  </h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    {examScore / EXAM_QUESTIONS.length >= 0.8
                      ? 'Outstanding job! You have mastered the core PTA 1500 PEDS review concepts.'
                      : 'Review the detailed rationales below to strengthen any missed reflexes, milestones, or clinical presentations.'}
                  </p>
                  <button
                    onClick={resetExam}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Retake Mock Exam
                  </button>
                </div>

                {/* Detailed Question Review */}
                <div className="space-y-4">
                  {EXAM_QUESTIONS.map((q, idx) => {
                    const chosen = userAnswers[q.id];
                    const isCorrect = chosen === q.correct;
                    return (
                      <div
                        key={q.id}
                        className={`bg-white rounded-2xl border-2 p-5 space-y-3 ${
                          isCorrect ? 'border-emerald-200' : 'border-rose-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-500">
                            Question {idx + 1} • {q.category}
                          </span>
                          {isCorrect ? (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                              <CheckCircle2 className="w-4 h-4" /> Correct
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700">
                              <XCircle className="w-4 h-4" /> Incorrect
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-bold text-slate-900">{q.question}</p>
                        <div className="text-xs space-y-1">
                          <p className="text-slate-600">
                            Your Answer:{' '}
                            <span className="font-semibold text-slate-900">
                              {chosen !== undefined ? q.options[chosen] : 'Unanswered'}
                            </span>
                          </p>
                          <p className="text-emerald-700 font-semibold">
                            Correct Answer: {q.options[q.correct]}
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 text-xs text-slate-700 leading-relaxed border border-slate-200">
                          <strong>Rationale:</strong> {q.rationale}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* ACTIVE QUESTION CARD */
              (() => {
                const q = EXAM_QUESTIONS[currentQIndex];
                const selectedOpt = userAnswers[q.id];
                const hasAnswered = selectedOpt !== undefined;

                return (
                  <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                        <span>
                          Question {currentQIndex + 1} of {EXAM_QUESTIONS.length}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                          {q.category}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-600 transition-all duration-300"
                          style={{
                            width: `${((currentQIndex + 1) / EXAM_QUESTIONS.length) * 100}%`
                          }}
                        />
                      </div>
                    </div>

                    {/* Question Stem */}
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {q.question}
                    </h3>

                    {/* Optional Clinical Illustration */}
                    {q.illustration && <MedicalIllustration type={q.illustration} />}

                    {/* Answer Options */}
                    <div className="space-y-3">
                      {q.options.map((opt, idx) => {
                        let style =
                          'border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/30 text-slate-800';
                        if (hasAnswered) {
                          if (idx === q.correct) {
                            style =
                              'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                          } else if (idx === selectedOpt) {
                            style = 'border-rose-500 bg-rose-50 text-rose-950';
                          } else {
                            style = 'border-slate-200 bg-slate-50 text-slate-400';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            onClick={() => handleSelectOption(q.id, idx)}
                            className={`w-full text-left p-4 rounded-2xl border-2 text-sm transition-all flex items-start gap-3 ${style}`}
                          >
                            <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span className="leading-relaxed">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Instant Rationale Box */}
                    {hasAnswered && showRationale && (
                      <div
                        className={`p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed ${
                          selectedOpt === q.correct
                            ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                            : 'bg-amber-50/80 border-amber-200 text-amber-950'
                        }`}
                      >
                        <p className="font-bold mb-1">
                          {selectedOpt === q.correct ? '✓ Correct!' : '✗ Review Concept:'}
                        </p>
                        <p>{q.rationale}</p>
                      </div>
                    )}

                    {/* Navigation Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <button
                        onClick={() => {
                          setCurrentQIndex(prev => Math.max(0, prev - 1));
                        }}
                        disabled={currentQIndex === 0}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Previous
                      </button>

                      {currentQIndex < EXAM_QUESTIONS.length - 1 ? (
                        <button
                          onClick={() => {
                            setCurrentQIndex(prev => prev + 1);
                          }}
                          className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-sm"
                        >
                          Next Question
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => setExamSubmitted(true)}
                          className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm"
                        >
                          Finish &amp; View Score
                          <Award className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()
            )}
          </div>
        )}
      </main>
    </div>
  );
}