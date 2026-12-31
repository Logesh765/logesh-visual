/* ==========================================================================
   Logesh S M — Video Editor | Motion Graphics Artist | Creative Content Partner
   Real 18 Videos from D:\FINAL DV EXPORT\MY WORKS + Basic / Gold / Premium Pricing
   Strict Two-Color UI Palette (#0A0A0A & #F4F4F0)
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   1. ALL 18 REAL VIDEOS (Mapped from D:\FINAL DV EXPORT\MY WORKS)
   - `driveId`: Optional Google Drive File ID so videos play live via Drive
     embed anywhere online (e.g. '1AbCdEf...' from drive.google.com/file/d/<ID>/view)
   - `driveUrl`: Opens the individual video or your Drive folder if clicked
   -------------------------------------------------------------------------- */
const DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1YbUN4o9cWtQnO6dDKgFc84RClJyz-_s9';

const REELS = [
  /* ── MOTION GRAPHICS (New Volume E:\ — ONLY 001 & 002) ── */
  {
    id: 'motion-01',
    index: '01',
    title: 'Motion Breakdown — 001',
    tier: 'premium',
    tierLabel: 'MOTION',
    price: '₹2,500',
    category: 'motion',
    categoryLabel: 'Before & After Motion',
    duration: '00:08',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/motion-001.jpg',
    videoUrl: '/videos-e/001.mp4',
    liveVideoUrl: 'assets/videos/motion-01.mp4',
    role: 'Motion Graphics · Resolve Breakdown',
    software: 'DaVinci Resolve · After Effects',
    description:
      'High-impact before-and-after motion graphics reel pairing animated waveform cues with crisp visual reveal framing.'
  },
  {
    id: 'motion-02',
    index: '02',
    title: 'UI & App Motion — 002',
    tier: 'premium',
    tierLabel: 'MOTION',
    price: '₹2,500',
    category: 'motion',
    categoryLabel: 'UI Motion Design',
    duration: '00:41',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/motion-002.jpg',
    videoUrl: '/videos-e/002.mp4',
    liveVideoUrl: 'assets/videos/motion-02.mp4',
    role: 'UI Animation · Kinetic Graphics',
    software: 'DaVinci Resolve · After Effects',
    description:
      'Clean UI & app-screen motion graphics showcase transforming audio narration into interactive mobile animations.'
  },

  /* ── PODCAST (New Volume E:\ — pod 1 & pod 2) ── */
  {
    id: 'pod-01',
    index: '03',
    title: 'Podcast Edit 01 — Winning Mindset',
    tier: 'premium',
    tierLabel: 'PODCAST',
    price: '₹3,000',
    category: 'podcast',
    categoryLabel: 'Podcast Episode',
    duration: '01:41',
    resolution: '1920×1080',
    ratio: '16:9',
    thumb: 'assets/thumbs/pod-01.jpg',
    videoUrl: '/videos-e/pod%201.mp4',
    liveVideoUrl: 'assets/videos/pod-01.mp4',
    driveId: '1V47KTI2bQg8qW1Zv5IiHxRaF44_gpFzZ',
    role: 'Multi-Layer Type · Motion · Mix',
    software: 'DaVinci Resolve · After Effects',
    description:
      'Dynamic widescreen podcast highlight featuring bold editorial grid typography, punchy pacing, and clean audio mastering.'
  },
  {
    id: 'pod-02',
    index: '04',
    title: 'Podcast Edit 02 — Studio Conversation',
    tier: 'premium',
    tierLabel: 'PODCAST',
    price: '₹3,000',
    category: 'podcast',
    categoryLabel: 'Podcast Episode',
    duration: '01:16',
    resolution: '1920×1080',
    ratio: '16:9',
    thumb: 'assets/thumbs/pod-02.jpg',
    videoUrl: '/videos-e/pod%202.mp4',
    liveVideoUrl: 'assets/videos/pod-02.mp4',
    driveId: '1R3Xaz4PUXXaIxzL8_-DPhRbvpvEaikWN',
    role: 'Story Edit · Color Grade · Audio',
    software: 'DaVinci Resolve',
    description:
      'Warm studio sit-down podcast edit crafted with natural color grading, clean dialogue balance, and smooth narrative cuts.'
  },

  /* ── BASIC TIER (Basic Shared folder — 4 videos) ── */
  {
    id: 'vid-01',
    index: '05',
    title: 'Alcohol Awareness Reel',
    tier: 'basic',
    tierLabel: 'BASIC',
    price: '₹600',
    category: 'reels',
    categoryLabel: 'Awareness Reel',
    duration: '00:56',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-01.jpg',
    videoUrl: '/videos/600/Alcohol.mp4',
    driveId: '1eO1zh810NbroruwEtBiLNIxjRYNom0pl',
    role: 'Clean Cuts · Split Reference',
    software: 'DaVinci Resolve',
    description:
      'Educational healthcare reel pairing clear doctor narration with a top-half movie reference clip, clean statutory overlay, and tight speech pacing.'
  },
  {
    id: 'vid-p04',
    index: '06',
    title: 'Studio Talking Reel — Project 04',
    tier: 'basic',
    tierLabel: 'BASIC',
    price: '₹600',
    category: 'reels',
    categoryLabel: 'Creator Talk',
    duration: '01:22',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-00-p04.jpg',
    videoUrl: '',
    driveId: '1ATRy2ctOebjC44POeLrecTCL1KRcUS47',
    role: 'Clean Cuts · Lighting Grade',
    software: 'DaVinci Resolve',
    description:
      'Warm studio talking-head reel edited with crisp pacing, clean audio balance, and natural portrait framing.'
  },
  {
    id: 'vid-02',
    index: '07',
    title: 'This or That — Dental Q&A',
    tier: 'basic',
    tierLabel: 'BASIC',
    price: '₹600',
    category: 'reels',
    categoryLabel: 'Creator Q&A',
    duration: '00:31',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-02.jpg',
    videoUrl: '/videos/600/this%20or%20that%2002.mp4',
    driveId: '13CS7fu2MdsWApVcTzRUVYtmly2YKI7Xg',
    role: 'Trimming · Center Captions',
    software: 'DaVinci Resolve',
    description:
      'Fast-paced rapid-fire Q&A reel edited for medical clinic branding with clean center captions and natural conversational rhythm.'
  },
  {
    id: 'vid-03',
    index: '08',
    title: 'Tooth Pain Explained',
    tier: 'basic',
    tierLabel: 'BASIC',
    price: '₹600',
    category: 'editing',
    categoryLabel: 'Healthcare Edit',
    duration: '00:36',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-03.jpg',
    videoUrl: '/videos/600/TOOTH%20PAIN%20FILE(NEW).mp4',
    driveId: '1pVZSCJ4BEdfoViImUrGMo-dGg2vRUrDB',
    role: 'Clean Edit · Audio Sync',
    software: 'DaVinci Resolve',
    description:
      'Crisp short-form dental awareness edit cutting straight to expressive hooks, clear audio leveling, and easy mobile readability.'
  },

  /* ── GOLD TIER (Gold Shared folder — 8 videos) ── */
  {
    id: 'vid-04',
    index: '09',
    title: 'Studio Podcast Story (4K)',
    tier: 'gold',
    tierLabel: 'GOLD',
    price: '₹900',
    category: 'reels',
    categoryLabel: '4K Vertical',
    duration: '00:43',
    resolution: '2160×3840',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-04.jpg',
    videoUrl: '/videos/700/BROWN%20FILE.mp4',
    driveId: '1x-UIQLa7URsxMrbb-9ka4oeFrnoyO_Dq',
    role: '4K Edit · Color Balance · SFX',
    software: 'DaVinci Resolve',
    description:
      'Crisp 4K vertical storytelling cut graded with warm studio skin tones, clean framing, and retention-driven pacing.'
  },
  {
    id: 'vid-05',
    index: '10',
    title: 'Clinic Revenue Breakdown',
    tier: 'gold',
    tierLabel: 'GOLD',
    price: '₹900',
    category: 'reels',
    categoryLabel: 'Business Explainer',
    duration: '00:50',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-05.jpg',
    videoUrl: '/videos/700/clinic-file.mp4',
    driveId: '1ZRl6-JW2mrxAr6ZZpyOzsasoEaOpcLlI',
    role: 'Graphic Stack · Captions · SFX',
    software: 'After Effects · Resolve',
    description:
      'Clinic finance reel visualizing Collection, Revenue, and Profit with stacked graphic cards, punchy pops, and clear visual hierarchy.'
  },
  {
    id: 'vid-06',
    index: '11',
    title: 'Building an Authentic Burger Shop',
    tier: 'gold',
    tierLabel: 'GOLD',
    price: '₹900',
    category: 'reels',
    categoryLabel: 'Food Brand Story',
    duration: '00:48',
    resolution: '2880×2160',
    ratio: '4:3',
    thumb: 'assets/thumbs/vid-06.jpg',
    videoUrl: '/videos/700/file.mp4',
    driveId: '1cQ22LLoW9gjIKvDK203wXqryB2W157QG',
    role: 'Story Edit · UI Search Cards',
    software: 'After Effects · Resolve',
    description:
      'Food-brand storytelling piece featuring custom search-bar motion graphics, split poster cards, and crisp rhythmic sound cues.'
  },
  {
    id: 'vid-07',
    index: '12',
    title: 'AI Jobs Takeover — IIT Patna',
    tier: 'gold',
    tierLabel: 'GOLD',
    price: '₹900',
    category: 'reels',
    categoryLabel: 'Tech Explainer',
    duration: '01:16',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-07.jpg',
    videoUrl: '/videos/700/IIT%20PATNA.mp4',
    driveId: '1NCcWoWGi-SBbD8lfcAJCYH_JLf93x8zq',
    role: 'Kinetic Type · Icons · SFX',
    software: 'After Effects · Resolve',
    description:
      'Tech career reel mixing animated line graphs, custom AI chip iconography, bold highlighted typography, and crisp SFX timing.'
  },
  {
    id: 'vid-08',
    index: '13',
    title: '4 Things Breakdown Reel',
    tier: 'gold',
    tierLabel: 'GOLD',
    price: '₹900',
    category: 'reels',
    categoryLabel: 'Creator Breakdown',
    duration: '01:05',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-08.jpg',
    videoUrl: '/videos/700/LORRY.mp4',
    driveId: '1BBtclTQ1UsM-Jjfz3ManHN7ea5wGZpzA',
    role: 'Motion Callouts · Sound · Grade',
    software: 'After Effects · Resolve',
    description:
      'Dark-studio talking-head reel enhanced with glowing numbered arc animations, punchy sound hits, and sharp editorial pacing.'
  },
  {
    id: 'vid-09',
    index: '14',
    title: 'Ramraj Dhoti Campaign',
    tier: 'gold',
    tierLabel: 'GOLD',
    price: '₹900',
    category: 'editing',
    categoryLabel: 'Lifestyle Campaign',
    duration: '01:28',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-09.jpg',
    videoUrl: '/videos/700/RAMRAJ.mp4',
    driveId: '1i91U_S6rABkXDfyTmd1aTDqiecPlJoQF',
    role: 'Commercial Edit · Natural Grade',
    software: 'DaVinci Resolve',
    description:
      'Outdoor lifestyle apparel reel featuring clean minimal title placement, smooth pacing, and balanced daylight color polish.'
  },
  {
    id: 'vid-10',
    index: '15',
    title: '5 Years of FX120 — Hype Edit',
    tier: 'gold',
    tierLabel: 'GOLD',
    price: '₹900',
    category: 'editing',
    categoryLabel: 'Milestone Montage',
    duration: '00:18',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-10.jpg',
    videoUrl: '/videos/700/THARUN%20BRO%20001.mp4',
    driveId: '1exNeAsoGPephVoN9JNxJxfgZimj8bw_M',
    role: 'Montage · Glow FX · Beat Sync',
    software: 'After Effects · Resolve',
    description:
      'High-energy 18-second anniversary hype reel built from layered archive collages, glowing title reveals, and fast beat-locked transitions.'
  },
  {
    id: 'vid-11',
    index: '16',
    title: 'YourDentalCEO — NMC Guidelines',
    tier: 'gold',
    tierLabel: 'GOLD',
    price: '₹900',
    category: 'reels',
    categoryLabel: 'UI Card Edit',
    duration: '00:35',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-11.jpg',
    videoUrl: '/videos/700/YDC_NMC_V04.mp4',
    driveId: '1krKAJfoAKz_fXo9Nyptvds2IRKSWW7DB',
    role: 'UI Framing · Search Hook',
    software: 'After Effects · Photoshop',
    description:
      'Clean branded Instagram post frame with an animated search-bar hook designed to boost saves and authority for healthcare leadership.'
  },

  /* ── PREMIUM TIER (Premium Shared folder — 7 videos) ── */
  {
    id: 'vid-12',
    index: '17',
    title: 'Let Me Explain — Recipe Cut',
    tier: 'premium',
    tierLabel: 'PREMIUM',
    price: '₹1,500',
    category: 'editing',
    categoryLabel: 'Creator Feature',
    duration: '01:25',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-12.jpg',
    videoUrl: '/videos/900/banana%20file%20new%20updated.mp4',
    driveId: '1fGAFx5cCyXec9ueHU-XCVIJFd9w7Svse',
    role: 'Full Story Edit · Foley · Grade',
    software: 'DaVinci Resolve · After Effects',
    description:
      'High-retention food storytelling edit blending comedic jump timing, crisp kitchen sound design, custom overlays, and vivid color polish.'
  },
  {
    id: 'vid-13',
    index: '18',
    title: 'Brototype — Matplotlib Python',
    tier: 'premium',
    tierLabel: 'PREMIUM',
    price: '₹1,500',
    category: 'reels',
    categoryLabel: 'EdTech Reel',
    duration: '01:45',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-13.jpg',
    videoUrl: '/videos/900/BROTO%20FILE.mp4',
    driveId: '1zZQc8rh-J5e-ln4r9BeDVRcd6H_KAPgW',
    role: 'Custom Motion · Masking · SFX',
    software: 'After Effects · Resolve',
    description:
      'Premium EdTech explainer with subject text masking, custom animated chart elements, crisp subtitles, and immersive audio pacing.'
  },
  {
    id: 'vid-14',
    index: '19',
    title: 'Camera & Creator Breakdown',
    tier: 'premium',
    tierLabel: 'PREMIUM',
    price: '₹1,500',
    category: 'reels',
    categoryLabel: 'Creator Story',
    duration: '01:22',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-14.jpg',
    videoUrl: '/videos/900/GANESH.mp4',
    driveId: '1UY6KWIS6Bo7dlTZLE70oB3j5CP8ATNtF',
    role: 'Custom UI · Grading · Mix',
    software: 'After Effects · Resolve · PS',
    description:
      'Creator storytelling reel anchored by custom interactive toolbar motion graphics, smooth gradient masks, and studio-grade audio polish.'
  },
  {
    id: 'vid-15',
    index: '20',
    title: 'Decoding Pattassu List — Ep 1',
    tier: 'premium',
    tierLabel: 'PREMIUM',
    price: '₹1,500',
    category: 'editing',
    categoryLabel: 'Series Premiere',
    duration: '01:22',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-15.jpg',
    videoUrl: '/videos/900/INVESTMENT.mp4',
    driveId: '1eTgy-BSmON9suNDamY503hLAvDuJk2Zf',
    role: 'Episode Design · Sound · Grade',
    software: 'DaVinci Resolve · After Effects',
    description:
      'Cinematic series premiere edit featuring stylized episode titling, dramatic studio contrast, layered risers, and binge-worthy pacing.'
  },
  {
    id: 'vid-16',
    index: '21',
    title: 'Zinema Music — Experiment Cut',
    tier: 'premium',
    tierLabel: 'PREMIUM',
    price: '₹1,500',
    category: 'editing',
    categoryLabel: 'Music Commentary',
    duration: '00:50',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-16.jpg',
    videoUrl: '/videos/900/MUSIC.mp4',
    driveId: '1k0WQ7ptjCfnZu0KcjSAxzPU7hyuJj_hw',
    role: 'Depth Type · Sound · Grade',
    software: 'DaVinci Resolve · After Effects',
    description:
      'Atmospheric music commentary reel pairing warm theatrical lighting, multi-depth title typography, and expressive audio transitions.'
  },
  {
    id: 'vid-17',
    index: '22',
    title: 'Claude AI — Brand Launch Ad',
    tier: 'premium',
    tierLabel: 'PREMIUM',
    price: '₹1,500',
    category: 'editing',
    categoryLabel: 'SaaS Motion Ad',
    duration: '00:29',
    resolution: '1080×1920',
    ratio: '9:16',
    thumb: 'assets/thumbs/vid-17.jpg',
    videoUrl: '/videos/900/RICO%20OUT.mp4',
    driveId: '1VvJqjOg-8bXjyG3QoIyjwigO-biKkkUM',
    role: 'Pure Motion Graphics · SFX',
    software: 'Adobe After Effects',
    description:
      'Clean vector brand-ad showcase built around smooth kinetic typing, iconic radial shapes, and crisp micro-interaction sound design.'
  },
  {
    id: 'vid-18',
    index: '23',
    title: 'Cinema Breakdown — 16:9 Feature',
    tier: 'premium',
    tierLabel: 'PREMIUM',
    price: '₹1,500',
    category: 'editing',
    categoryLabel: 'Widescreen Edit',
    duration: '01:05',
    resolution: '1920×1080',
    ratio: '16:9',
    thumb: 'assets/thumbs/vid-18.jpg',
    videoUrl: '/videos/900/STB%2003.mp4',
    driveId: '17Z6u2hHYiGEVkKeV87TqJrp7jIe8vGxF',
    role: 'Long-Form Edit · Graphic Badges',
    software: 'DaVinci Resolve · After Effects',
    description:
      'Widescreen YouTube/cinema commentary cut blending poster-wall set aesthetics with framed kinetic callout badges and tight narrative flow.'
  }
];

/* Real Project Frames for Before & After Editing Lab */
const LAB_FRAMES = {
  podcast: {
    src: 'assets/thumbs/vid-04.jpg',
    project: 'Studio Podcast Story (4K)',
    range: 'DaVinci Resolve Pipeline',
    res: '2160 × 3840 · 9:16',
    tier: 'Gold Package (₹800)'
  },
  ramraj: {
    src: 'assets/thumbs/vid-09.jpg',
    project: 'Ramraj Dhoti Campaign',
    range: 'Daylight Contrast Balance',
    res: '1080 × 1920 · 9:16',
    tier: 'Gold Package (₹800)'
  },
  pattassu: {
    src: 'assets/thumbs/vid-15.jpg',
    project: 'Decoding Pattassu List — Ep 1',
    range: 'Cinematic Studio Grade',
    res: '1080 × 1920 · 9:16',
    tier: 'Premium Package (₹1,200)'
  },
  music: {
    src: 'assets/thumbs/vid-16.jpg',
    project: 'Zinema Music — Experiment Cut',
    range: 'Moody Theatrical Print',
    res: '1080 × 1920 · 9:16',
    tier: 'Premium Package (₹1,200)'
  }
};

/* Interactive 5-Step Creative Process */
const PROCESS_ORDER = ['discover', 'conceptualize', 'create', 'refine', 'deliver'];

const PROCESS_PHASES = {
  discover: {
    step: 1,
    index: '01 / DISCOVER',
    title: 'Understanding your brand, audience, goals, and creative vision.',
    desc:
      'Every project begins with clarity — aligning on what story you want to tell, who needs to watch it, and the exact outcome you are aiming for.',
    tags: ['Brand Alignment', 'Audience Clarity', 'Creative Goals'],
    visual: `
      <div class="pv-scene">
        <div class="pv-discover__canvas">
          <span class="pv-radar-ring pv-radar-ring--1"></span>
          <span class="pv-radar-ring pv-radar-ring--2"></span>
          <span class="pv-radar-ring pv-radar-ring--3"></span>
          <span class="pv-radar-pulse"></span>
          <span class="pv-radar-core">BRIEF</span>
          <span class="pv-pill pv-pill--1">Audience</span>
          <span class="pv-pill pv-pill--2">Brand Voice</span>
          <span class="pv-pill pv-pill--3">Goal &amp; KPI</span>
        </div>
        <div class="pv-caption"><span>INPUT SCAN</span><span>STAGE 01 / 05</span></div>
      </div>
    `
  },
  conceptualize: {
    step: 2,
    index: '02 / CONCEPTUALIZE',
    title: 'Developing ideas, visual concepts, and storytelling approaches.',
    desc:
      'Shaping hooks, pacing references, visual direction, and structural flow before a single timeline cut is locked.',
    tags: ['Visual Concepts', 'Story Structure', 'Reference Direction'],
    visual: `
      <div class="pv-scene">
        <div class="pv-concept__row">
          <div class="pv-frame pv-frame--1">
            <span class="pv-frame__tag">HOOK</span>
            <div class="pv-frame__wire"><span></span><span></span><span></span></div>
            <span class="pv-frame__time">00–03s</span>
          </div>
          <span class="pv-flow-arrow">&rarr;</span>
          <div class="pv-frame pv-frame--2">
            <span class="pv-frame__tag">STORY</span>
            <div class="pv-frame__wire"><span></span><span></span><span></span></div>
            <span class="pv-frame__time">03–45s</span>
          </div>
          <span class="pv-flow-arrow">&rarr;</span>
          <div class="pv-frame pv-frame--3">
            <span class="pv-frame__tag">CTA</span>
            <div class="pv-frame__wire"><span></span><span></span><span></span></div>
            <span class="pv-frame__time">45–60s</span>
          </div>
        </div>
        <div class="pv-caption"><span>STORYBOARD MAP</span><span>STAGE 02 / 05</span></div>
      </div>
    `
  },
  create: {
    step: 3,
    index: '03 / CREATE',
    title: 'Bringing the concept to life through editing, animation, and sound design.',
    desc:
      'Combining sharp video editing, kinetic motion graphics, layered sound effects, and balanced music inside DaVinci Resolve and After Effects.',
    tags: ['Video Editing', 'Motion Graphics', 'Sound Design'],
    visual: `
      <div class="pv-scene">
        <div class="pv-create__board">
          <span class="pv-playhead"></span>
          <div class="pv-track">
            <span class="pv-track__id">V2</span>
            <div class="pv-track__lane">
              <span class="pv-clip pv-clip--solid" style="left:8%;width:28%;">TITLE_FX</span>
              <span class="pv-clip" style="left:48%;width:32%;">MOTION_UI</span>
              <span class="pv-kf" style="left:64%;"></span>
            </div>
          </div>
          <div class="pv-track">
            <span class="pv-track__id">V1</span>
            <div class="pv-track__lane">
              <span class="pv-clip" style="left:0%;width:38%;">A_CAM_CUT</span>
              <span class="pv-clip pv-clip--solid" style="left:40%;width:34%;">B_ROLL_SEQ</span>
              <span class="pv-clip" style="left:76%;width:24%;">OUTRO</span>
            </div>
          </div>
          <div class="pv-track">
            <span class="pv-track__id">A1</span>
            <div class="pv-track__lane">
              <span class="pv-clip" style="left:0%;width:100%;">MUSIC_BED + WHOOSH_SFX</span>
            </div>
          </div>
        </div>
        <div class="pv-caption"><span>MULTI-TRACK BUILD</span><span>STAGE 03 / 05</span></div>
      </div>
    `
  },
  refine: {
    step: 4,
    index: '04 / REFINE',
    title: 'Perfecting every detail to ensure quality, consistency, and visual impact.',
    desc:
      'Dialing in timing trims, typography alignment, platform safe zones, color contrast, and audio transitions frame by frame.',
    tags: ['Color Polish', 'Safe-Zone Check', 'Frame-Level Detail'],
    visual: `
      <div class="pv-scene">
        <div class="pv-refine__grid">
          <div class="pv-wheel">
            <span class="pv-wheel__ring"></span>
            <span class="pv-wheel__dot pv-wheel__dot--1"></span>
            <span class="pv-wheel__dot pv-wheel__dot--2"></span>
            <span class="pv-wheel__dot pv-wheel__dot--3"></span>
          </div>
          <div class="pv-faders">
            <div class="pv-fader pv-fader--1">
              <div class="pv-fader__head"><span>CONTRAST</span><span>LOG &rarr; 709</span></div>
              <div class="pv-fader__bar"><span class="pv-fader__fill"></span></div>
            </div>
            <div class="pv-fader pv-fader--2">
              <div class="pv-fader__head"><span>AUDIO MIX</span><span>-14 LUFS</span></div>
              <div class="pv-fader__bar"><span class="pv-fader__fill"></span></div>
            </div>
            <div class="pv-fader pv-fader--3">
              <div class="pv-fader__head"><span>SAFE ZONE</span><span>9:16 OK</span></div>
              <div class="pv-fader__bar"><span class="pv-fader__fill"></span></div>
            </div>
          </div>
        </div>
        <div class="pv-caption"><span>RESOLVE FINISHING</span><span>STAGE 04 / 05</span></div>
      </div>
    `
  },
  deliver: {
    step: 5,
    index: '05 / DELIVER',
    title: 'Delivering polished, professional, and platform-ready content.',
    desc:
      'Exported specifically for Instagram Reels, YouTube Shorts, ads, or web showcases so your visual story looks crisp everywhere it lands.',
    tags: ['Platform Ready', 'Crisp Exports', 'Consistent Quality'],
    visual: `
      <div class="pv-scene">
        <div class="pv-deliver__grid">
          <div class="pv-export-card">
            <div class="pv-export-card__box pv-export-card__box--916">9:16</div>
            <span class="pv-export-card__label">REELS</span>
            <span class="pv-export-card__check">&check;</span>
          </div>
          <div class="pv-export-card">
            <div class="pv-export-card__box pv-export-card__box--169">16:9</div>
            <span class="pv-export-card__label">PODCAST</span>
            <span class="pv-export-card__check">&check;</span>
          </div>
          <div class="pv-export-card">
            <div class="pv-export-card__box pv-export-card__box--4k">4K</div>
            <span class="pv-export-card__label">MASTER</span>
            <span class="pv-export-card__check">&check;</span>
          </div>
        </div>
        <div class="pv-render-bar"><div class="pv-render-bar__fill"></div></div>
        <div class="pv-caption"><span>RENDER COMPLETE</span><span>STAGE 05 / 05</span></div>
      </div>
    `
  }
};

/* --------------------------------------------------------------------------
   2. Render All 18 Real Video Cards
   -------------------------------------------------------------------------- */
const reelsGrid = document.getElementById('reels-grid');

function renderReels() {
  reelsGrid.innerHTML = '';

  REELS.forEach((reel, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'reel-card reveal';
    card.style.setProperty('--stagger', `${(idx % 4) * 65}ms`);
    card.dataset.tier = reel.tier;
    card.dataset.category = reel.category;
    card.dataset.reelId = reel.id;
    card.dataset.cursor = 'PLAY';
    card.setAttribute('aria-label', `Play ${reel.title} (${reel.tierLabel}, ${reel.duration})`);

    const isWide = reel.ratio === '16:9';
    card.innerHTML = `
      <div class="reel-card__frame${isWide ? ' is-wide' : ''}">
        <img
          src="${reel.thumb}"
          alt="${reel.title}"
          class="reel-card__poster${isWide ? ' reel-card__poster--contain' : ''}"
          loading="lazy"
          decoding="async"
        />
        <div class="reel-card__scrim" aria-hidden="true"></div>
        <div class="reel-card__top">
          <span class="reel-card__tier">${reel.tierLabel}</span>
          <span class="reel-card__dur">${reel.duration}</span>
        </div>
        <div class="reel-card__center" aria-hidden="true">
          <span class="play-ring">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.14v14l11-7-11-7z" />
            </svg>
          </span>
        </div>
        <div class="reel-card__overlay-bottom">
          <span class="reel-card__metric">${reel.categoryLabel} &middot; ${reel.price}</span>
          <span class="reel-card__title">${reel.title}</span>
        </div>
      </div>
      <div class="reel-card__meta-row">
        <span>${reel.resolution}</span>
        <span>${reel.ratio}</span>
      </div>
    `;

    card.addEventListener('click', () => openModal(reel.id));
    reelsGrid.appendChild(card);
  });
}

/* --------------------------------------------------------------------------
   3. Sliding Pill Filter (Tier & Category) + View Toggle
   -------------------------------------------------------------------------- */
const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
const filterIndicator = document.getElementById('filter-indicator');

function moveFilterIndicator(activeBtn) {
  if (!activeBtn || !filterIndicator) return;
  filterIndicator.style.width = `${activeBtn.offsetWidth}px`;
  filterIndicator.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
}

function applyFilter(filterKey) {
  const targetBtn = filterTabs.find((t) => t.dataset.filter === filterKey) || filterTabs[0];
  filterTabs.forEach((t) => {
    const isMatch = t === targetBtn;
    t.classList.toggle('is-active', isMatch);
    t.setAttribute('aria-selected', String(isMatch));
  });
  moveFilterIndicator(targetBtn);

  document.querySelectorAll('.reel-card').forEach((card) => {
    const show =
      filterKey === 'all' ||
      card.dataset.tier === filterKey ||
      card.dataset.category === filterKey;
    card.classList.toggle('is-hidden', !show);
    if (show) card.classList.add('is-visible');
  });
}

filterTabs.forEach((btn) => {
  btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
});

window.addEventListener('resize', () => {
  moveFilterIndicator(document.querySelector('.filter-tab.is-active'));
});

const viewButtons = document.querySelectorAll('.view-btn');
viewButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.view;
    viewButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    reelsGrid.classList.toggle('is-strip', mode === 'strip');
  });
});

/* Pricing "View Samples" jump links */
document.querySelectorAll('[data-jump-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    applyFilter(btn.dataset.jumpFilter);
    document.getElementById('works').scrollIntoView({ behavior: 'smooth' });
  });
});

/* --------------------------------------------------------------------------
   4. Pricing Billing Toggle (Per Reel vs Monthly Pack) & Direct Booking
   -------------------------------------------------------------------------- */
const billingButtons = document.querySelectorAll('.billing-btn');
billingButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.billing;
    billingButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });

    document.querySelectorAll('.price-amount, .price-unit, .price-range').forEach((el) => {
      const val = el.dataset[mode];
      if (val) el.textContent = val;
    });
  });
});

function openWhatsAppForTier(label) {
  const msg = `Hi Logesh S M,\n\nI'm interested in the ${label}. Let's discuss my video project!`;
  window.open(`https://wa.me/918643834577?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  showToast('WHATSAPP READY');
}

document.querySelectorAll('[data-book-tier]').forEach((btn) => {
  btn.addEventListener('click', () => openWhatsAppForTier(btn.dataset.bookTier));
});

/* --------------------------------------------------------------------------
   5. Live Studio Timecode (60 FPS) & Scroll Progress Header
   -------------------------------------------------------------------------- */
const liveTcEl = document.getElementById('live-timecode');
const headerEl = document.getElementById('site-header');
const scrollProgressEl = document.getElementById('scroll-progress');

function pad(n) {
  return String(n).padStart(2, '0');
}

function updateLiveTimecode() {
  if (!liveTcEl) return;
  const now = new Date();
  liveTcEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}:${pad(Math.floor((now.getMilliseconds() / 1000) * 60))}`;
}

setInterval(updateLiveTimecode, 42);
updateLiveTimecode();

function updateHeaderOnScroll() {
  const y = window.scrollY;
  headerEl.classList.toggle('is-scrolled', y > 24);
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0;
  if (scrollProgressEl) scrollProgressEl.style.width = `${pct}%`;
}

window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
updateHeaderOnScroll();

/* Mobile Menu */
const menuToggle = document.getElementById('menu-toggle');
const siteNav = document.getElementById('site-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open');
  menuToggle.classList.toggle('is-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('is-open');
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

/* --------------------------------------------------------------------------
   6. Subtle 3D Tilt on Featured 9:16 Hero Stage & Custom Video Cursor
   -------------------------------------------------------------------------- */
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const heroTilt = document.getElementById('hero-tilt');
if (heroTilt && window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reducedMotion) {
  heroTilt.addEventListener('mousemove', (e) => {
    const r = heroTilt.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    heroTilt.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
  });
  heroTilt.addEventListener('mouseleave', () => {
    heroTilt.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
  });
}

const reelCursor = document.getElementById('reel-cursor');
const reelCursorLabel = document.getElementById('reel-cursor-label');
if (reelCursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let cx = 0;
  let cy = 0;
  let tx = 0;
  let ty = 0;

  document.addEventListener('mousemove', (e) => {
    tx = e.clientX;
    ty = e.clientY;
    const target = e.target.closest('[data-cursor]');
    if (target) {
      reelCursorLabel.textContent = target.dataset.cursor || 'PLAY';
      reelCursor.classList.add('is-visible');
    } else {
      reelCursor.classList.remove('is-visible');
    }
  });

  const followCursor = () => {
    cx += (tx - cx) * 0.22;
    cy += (ty - cy) * 0.22;
    reelCursor.style.left = `${cx}px`;
    reelCursor.style.top = `${cy}px`;
    requestAnimationFrame(followCursor);
  };
  followCursor();
}

/* --------------------------------------------------------------------------
   7. Before & After Editing Lab (Real Project Frames)
   -------------------------------------------------------------------------- */
const compareReel = document.getElementById('compare-reel');
const compareBefore = document.getElementById('compare-before');
const compareHandle = document.getElementById('compare-handle');
const safeOverlay = document.getElementById('ig-safe-overlay');
const safeToggleBtn = document.getElementById('safe-zone-toggle');
const labImgAfter = document.getElementById('lab-img-after');
const labImgBefore = document.getElementById('lab-img-before');

let wipePct = 50;
let isDraggingWipe = false;

function setWipe(pct) {
  wipePct = Math.max(0, Math.min(100, pct));
  compareBefore.style.clipPath = `inset(0 ${100 - wipePct}% 0 0)`;
  compareHandle.style.left = `${wipePct}%`;
  compareReel.setAttribute('aria-valuenow', String(Math.round(wipePct)));
}

function updateWipeFromPointer(clientX) {
  const rect = compareReel.getBoundingClientRect();
  setWipe(((clientX - rect.left) / rect.width) * 100);
}

compareReel.addEventListener('pointerdown', (e) => {
  isDraggingWipe = true;
  compareReel.setPointerCapture(e.pointerId);
  updateWipeFromPointer(e.clientX);
});

compareReel.addEventListener('pointermove', (e) => {
  if (!isDraggingWipe) return;
  updateWipeFromPointer(e.clientX);
});

compareReel.addEventListener('pointerup', () => {
  isDraggingWipe = false;
});

compareReel.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    setWipe(wipePct - 5);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    setWipe(wipePct + 5);
  }
});

safeToggleBtn.addEventListener('click', () => {
  const next = safeToggleBtn.getAttribute('aria-pressed') !== 'true';
  safeToggleBtn.setAttribute('aria-pressed', String(next));
  safeOverlay.classList.toggle('is-visible', next);
});

const lookButtons = document.querySelectorAll('.look-btn');
lookButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const frame = LAB_FRAMES[btn.dataset.look];
    if (!frame) return;
    lookButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    labImgAfter.src = frame.src;
    labImgBefore.src = frame.src;
    document.getElementById('spec-project').textContent = frame.project;
    document.getElementById('spec-range').textContent = frame.range;
    document.getElementById('spec-res').textContent = frame.res;
    document.getElementById('spec-tier').textContent = frame.tier;
  });
});

/* --------------------------------------------------------------------------
   8. Interactive 5-Step Graphical Creative Process Pipeline
   -------------------------------------------------------------------------- */
const segments = Array.from(document.querySelectorAll('.segment'));
const processFlowFill = document.getElementById('process-flow-fill');
const processVisual = document.getElementById('process-visual');
const processPrevBtn = document.getElementById('process-prev');
const processNextBtn = document.getElementById('process-next');
let activePhaseKey = 'discover';

function renderProcessPhase(key) {
  const phase = PROCESS_PHASES[key];
  if (!phase) return;
  activePhaseKey = key;

  segments.forEach((s) => {
    const stepNum = Number(s.dataset.step) || 0;
    const active = s.dataset.phase === key;
    s.classList.toggle('is-active', active);
    s.classList.toggle('is-done', stepNum <= phase.step);
    s.setAttribute('aria-selected', String(active));
  });

  if (processFlowFill) {
    const fillMap = { 1: '6%', 2: '25%', 3: '50%', 4: '75%', 5: '100%' };
    processFlowFill.style.width = fillMap[phase.step] || '20%';
  }

  document.getElementById('phase-index').textContent = phase.index;
  document.getElementById('phase-title').textContent = phase.title;
  document.getElementById('phase-desc').textContent = phase.desc;
  document.getElementById('phase-tags').innerHTML = phase.tags
    .map((t) => `<span>${t}</span>`)
    .join('');

  if (processVisual) {
    processVisual.innerHTML = phase.visual;
  }
}

segments.forEach((seg) => {
  seg.addEventListener('click', () => renderProcessPhase(seg.dataset.phase));
});

if (processPrevBtn) {
  processPrevBtn.addEventListener('click', () => {
    const idx = PROCESS_ORDER.indexOf(activePhaseKey);
    const nextIdx = (idx - 1 + PROCESS_ORDER.length) % PROCESS_ORDER.length;
    renderProcessPhase(PROCESS_ORDER[nextIdx]);
  });
}

if (processNextBtn) {
  processNextBtn.addEventListener('click', () => {
    const idx = PROCESS_ORDER.indexOf(activePhaseKey);
    const nextIdx = (idx + 1) % PROCESS_ORDER.length;
    renderProcessPhase(PROCESS_ORDER[nextIdx]);
  });
}

/* --------------------------------------------------------------------------
   9. Real Video Screening Room Modal
   -------------------------------------------------------------------------- */
const modal = document.getElementById('reel-modal');
const modalVideo = document.getElementById('modal-video');
const modalDriveFrame = document.getElementById('modal-drive-frame');
const modalFallback = document.getElementById('modal-fallback');
const modalFallbackThumb = document.getElementById('modal-fallback-thumb');
const modalFallbackDrive = document.getElementById('modal-fallback-drive');
const modalDriveBtn = document.getElementById('modal-drive-btn');
const modalDriveBtnLabel = document.getElementById('modal-drive-btn-label');
const modalPlayerDrive = document.getElementById('modal-player-drive');
const modalPlayerDriveLabel = document.getElementById('modal-player-drive-label');
const modalStage = document.getElementById('modal-stage');
const modalSafeBtn = document.getElementById('modal-safe-btn');
const modalSafeOverlay = document.getElementById('modal-safe-overlay');
const modalBookBtn = document.getElementById('modal-book-btn');

let currentIdx = 0;
let currentItem = REELS[0];
let lastFocused = null;

function getDirectDriveUrl(item) {
  if (item.driveId) {
    return `https://drive.google.com/file/d/${item.driveId}/view?usp=sharing`;
  }
  return item.driveUrl || DRIVE_FOLDER_URL;
}

function getLocalFileFallbackUrl(videoUrl) {
  if (!videoUrl) return '';
  if (videoUrl.startsWith('/videos-e/')) {
    const rel = decodeURIComponent(videoUrl.replace('/videos-e/', ''));
    return encodeURI(`file:///E:/${rel}`);
  }
  if (videoUrl.startsWith('/videos/')) {
    const rel = decodeURIComponent(videoUrl.replace('/videos/', ''));
    return encodeURI(`file:///D:/FINAL DV EXPORT/MY WORKS/${rel}`);
  }
  return '';
}

function showDriveEmbedOrFallback(item) {
  modalVideo.pause();
  modalVideo.removeAttribute('src');
  modalVideo.load();
  modalVideo.hidden = true;
  if (item.driveId) {
    modalFallback.hidden = true;
    modalDriveFrame.hidden = false;
    modalDriveFrame.src = `https://drive.google.com/file/d/${item.driveId}/preview`;
  } else {
    modalDriveFrame.hidden = true;
    modalDriveFrame.removeAttribute('src');
    modalFallbackThumb.src = item.thumb;
    modalFallbackDrive.href = getDirectDriveUrl(item);
    modalFallback.hidden = false;
  }
}

function playVideoWithMobileFallback() {
  modalVideo.muted = false;
  const p = modalVideo.play();
  if (p && typeof p.catch === 'function') {
    p.catch(() => {
      modalVideo.muted = true;
      modalVideo.play().then(() => {
        showToast('TAP VIDEO FOR SOUND');
      }).catch(() => {});
    });
  }
}

modalVideo.addEventListener('error', () => {
  if (!modal.hidden && currentItem) {
    const fallbackSrc = `assets/videos/${currentItem.id}.mp4`;
    if (!modalVideo.src.endsWith(fallbackSrc)) {
      modalVideo.src = fallbackSrc;
      playVideoWithMobileFallback();
      return;
    }
    showDriveEmbedOrFallback(currentItem);
  }
});

function loadReelIntoModal(item) {
  currentItem = item;
  modalFallback.hidden = true;
  modalDriveFrame.hidden = true;
  modalDriveFrame.removeAttribute('src');

  const driveLink = getDirectDriveUrl(item);
  modalDriveBtn.href = driveLink;
  modalFallbackDrive.href = driveLink;
  if (modalPlayerDrive) modalPlayerDrive.href = driveLink;
  if (modalDriveBtnLabel) {
    modalDriveBtnLabel.textContent = item.driveId
      ? `Click Here — Video Link ↗`
      : `Click Here — Drive Folder ↗`;
  }
  if (modalPlayerDriveLabel) {
    modalPlayerDriveLabel.textContent = item.driveId
      ? `Click Here — Video Link (${item.title})`
      : 'Click Here — Open Drive Folder';
  }

  modalStage.classList.toggle('is-landscape', item.ratio === '16:9' || item.ratio === '4:3');

  document.getElementById('modal-index').textContent =
    `WORK ${item.index} / ${pad(REELS.length)}`;
  document.getElementById('modal-category').textContent =
    `${item.tierLabel} · ${item.categoryLabel.toUpperCase()}`;
  document.getElementById('modal-title').textContent = item.title;
  document.getElementById('modal-desc').textContent = item.description;

  document.getElementById('modal-specs').innerHTML = `
    <div><dt>PACKAGE TIER</dt><dd>${item.tierLabel} (${item.price} / reel)</dd></div>
    <div><dt>DURATION</dt><dd>${item.duration}</dd></div>
    <div><dt>RESOLUTION</dt><dd>${item.resolution} (${item.ratio})</dd></div>
    <div><dt>EDIT INPUTS</dt><dd>${item.role}</dd></div>
    <div><dt>TOOLS</dt><dd>${item.software}</dd></div>
    <div><dt>CREATOR</dt><dd>Logesh S M</dd></div>
  `;

  const isLocalhost =
    window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';
  const compressedUrl = item.liveVideoUrl || `assets/videos/${item.id}.mp4`;

  // Priority:
  // 1) Localhost range server -> original full-res local MP4 stream (or compressed fallback)
  // 2) Live hosted site (GitHub Pages) & file:// -> compressed mobile-optimized H.264 MP4
  //    (native HTML5 <video> streams smoothly on iOS Safari, Android Chrome & desktop)
  modalVideo.hidden = false;
  modalVideo.pause();
  modalVideo.poster = item.thumb;
  modalVideo.src = isLocalhost && item.videoUrl ? item.videoUrl : compressedUrl;
  playVideoWithMobileFallback();
}

function openModal(id) {
  lastFocused = document.activeElement;
  currentIdx = Math.max(
    0,
    REELS.findIndex((i) => i.id === id)
  );
  modal.hidden = false;
  document.body.classList.add('modal-open');
  loadReelIntoModal(REELS[currentIdx]);
}

function closeModal() {
  modalVideo.pause();
  modalVideo.removeAttribute('src');
  modalVideo.load();
  modalDriveFrame.removeAttribute('src');
  modalDriveFrame.hidden = true;
  modalFallback.hidden = true;
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocused && typeof lastFocused.focus === 'function') {
    lastFocused.focus();
  }
}

document.querySelectorAll('[data-open-reel]').forEach((btn) => {
  btn.addEventListener('click', () => openModal(btn.dataset.openReel));
});

document.querySelectorAll('[data-close-modal]').forEach((el) => {
  el.addEventListener('click', closeModal);
});

document.getElementById('modal-prev').addEventListener('click', () => {
  currentIdx = (currentIdx - 1 + REELS.length) % REELS.length;
  loadReelIntoModal(REELS[currentIdx]);
});

document.getElementById('modal-next').addEventListener('click', () => {
  currentIdx = (currentIdx + 1) % REELS.length;
  loadReelIntoModal(REELS[currentIdx]);
});

modalSafeBtn.addEventListener('click', () => {
  const next = modalSafeBtn.getAttribute('aria-pressed') !== 'true';
  modalSafeBtn.setAttribute('aria-pressed', String(next));
  modalSafeOverlay.classList.toggle('is-visible', next);
});

modalBookBtn.addEventListener('click', () => {
  openWhatsAppForTier(`${currentItem.tierLabel} Package (${currentItem.price}/reel) — inspired by "${currentItem.title}"`);
});

document.addEventListener('keydown', (e) => {
  if (modal.hidden) return;
  const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
  const isFormField = tag === 'input' || tag === 'textarea' || tag === 'select';
  if (e.key === 'Escape' || (e.key === 'Backspace' && !isFormField)) {
    e.preventDefault();
    closeModal();
  } else if (e.key === ' ' && document.activeElement !== modalVideo) {
    e.preventDefault();
    if (modalVideo.paused) modalVideo.play().catch(() => {});
    else modalVideo.pause();
  } else if (e.key === 'ArrowRight') {
    currentIdx = (currentIdx + 1) % REELS.length;
    loadReelIntoModal(REELS[currentIdx]);
  } else if (e.key === 'ArrowLeft') {
    currentIdx = (currentIdx - 1 + REELS.length) % REELS.length;
    loadReelIntoModal(REELS[currentIdx]);
  }
});

/* --------------------------------------------------------------------------
   10. Contact Form (WhatsApp + Email Briefs), Copy Buttons & Toast
   -------------------------------------------------------------------------- */
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
}

document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const val = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(val);
      showToast('COPIED TO CLIPBOARD');
    } catch {
      showToast(val);
    }
  });
});

const inquiryForm = document.getElementById('inquiry-form');
const formStatus = document.getElementById('form-status');
const emailBriefBtn = document.getElementById('email-brief-btn');
const submitBriefBtn = document.getElementById('submit-brief-btn');
const alsoWhatsappCheck = document.getElementById('also-whatsapp');

function getBriefData() {
  const name = document.getElementById('form-name').value.trim();
  const email = document.getElementById('form-email').value.trim();
  const phone = (document.getElementById('form-phone')?.value || '').trim();
  const brief = document.getElementById('form-brief').value.trim();
  const service =
    inquiryForm.querySelector('input[name="service"]:checked')?.value || 'Gold Package (₹900/reel)';
  return { name, email, phone, brief, service };
}

function validateBrief(data) {
  if (!data.name || !data.email || !data.email.includes('@') || !data.brief) {
    formStatus.textContent = 'Please add your name, valid email, and a quick project idea.';
    return false;
  }
  return true;
}

function buildWhatsAppUrl(data) {
  const phoneLine = data.phone ? `\nPhone: ${data.phone}` : '';
  const text = `Hi Logesh S M,\n\nName: ${data.name}\nEmail: ${data.email}${phoneLine}\nPackage: ${data.service}\n\nBrief:\n${data.brief}`;
  return `https://wa.me/918643834577?text=${encodeURIComponent(text)}`;
}

inquiryForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = getBriefData();
  if (!validateBrief(data)) return;

  const shouldOpenWa = alsoWhatsappCheck ? alsoWhatsappCheck.checked : true;
  if (submitBriefBtn) submitBriefBtn.disabled = true;
  formStatus.textContent = 'Sending directly to smlogesh01@gmail.com...';

  let emailSent = false;
  try {
    const res = await fetch('https://formsubmit.co/ajax/smlogesh01@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        _subject: `New Portfolio Inquiry: ${data.service} — ${data.name}`,
        _template: 'table',
        _replyto: data.email,
        Name: data.name,
        Email: data.email,
        Phone: data.phone || 'Not provided',
        Package: data.service,
        Message: data.brief
      })
    });
    if (res.ok) {
      emailSent = true;
    }
  } catch {
    emailSent = false;
  } finally {
    if (submitBriefBtn) submitBriefBtn.disabled = false;
  }

  if (shouldOpenWa) {
    window.open(buildWhatsAppUrl(data), '_blank', 'noopener,noreferrer');
  }

  if (emailSent) {
    formStatus.textContent = shouldOpenWa
      ? 'Sent directly to smlogesh01@gmail.com & WhatsApp opened!'
      : 'Sent directly to smlogesh01@gmail.com!';
    showToast('MESSAGE SENT TO EMAIL');
    inquiryForm.reset();
    if (alsoWhatsappCheck) alsoWhatsappCheck.checked = true;
  } else if (shouldOpenWa) {
    formStatus.textContent = 'WhatsApp opened! (If testing offline, email needs internet or Email App button.)';
    showToast('WHATSAPP READY');
  } else {
    const subject = `Project Inquiry — ${data.service} (${data.name})`;
    const body = `Hi Logesh S M,\n\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nPackage: ${data.service}\n\nBrief:\n${data.brief}`;
    window.location.href = `mailto:smlogesh01@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formStatus.textContent = 'Opening your email app to send to smlogesh01@gmail.com.';
  }
});

emailBriefBtn.addEventListener('click', () => {
  const data = getBriefData();
  if (!validateBrief(data)) return;

  const subject = `Project Inquiry — ${data.service} (${data.name})`;
  const body = `Hi Logesh S M,\n\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || 'Not provided'}\nPackage: ${data.service}\n\nBrief:\n${data.brief}`;
  window.location.href = `mailto:smlogesh01@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  formStatus.textContent = 'Opening your email app with the project brief.';
  showToast('EMAIL DRAFT OPENED');
});

/* --------------------------------------------------------------------------
   11. DaVinci Resolve Animated Edit Timeline
   -------------------------------------------------------------------------- */
function initNleTimeline() {
  const playhead = document.getElementById('nle-playhead');
  const tcEl = document.getElementById('nle-tc');
  const toggleBtn = document.getElementById('nle-play-toggle');
  const clips = Array.from(document.querySelectorAll('.nle-clip'));
  if (!playhead || !tcEl || !toggleBtn) return;

  let running = !reducedMotion;
  let pct = 0;
  let lastTs = performance.now();

  const updateToggleLabel = () => {
    toggleBtn.setAttribute('aria-pressed', String(running));
    toggleBtn.textContent = running ? 'PAUSE TIMELINE' : 'PLAY TIMELINE';
  };
  updateToggleLabel();

  toggleBtn.addEventListener('click', () => {
    running = !running;
    lastTs = performance.now();
    updateToggleLabel();
  });

  function step(now) {
    const dt = (now - lastTs) / 1000;
    lastTs = now;
    if (running) {
      pct = (pct + dt * 5.2) % 100; // ~19s full loop
    }
    const isNarrow = window.innerWidth <= 600;
    const leftPad = isNarrow ? '2.75rem' : '4rem';
    const rightPad = isNarrow ? '3.5rem' : '5.25rem';
    playhead.style.left = `calc(${leftPad} + (100% - ${rightPad}) * ${pct / 100})`;

    const totalSec = (pct / 100) * 30;
    const sec = Math.floor(totalSec);
    const frames = Math.floor((totalSec - sec) * 60);
    tcEl.textContent = `00:00:${pad(sec)}:${pad(frames)}`;

    clips.forEach((clip) => {
      const s = parseFloat(clip.dataset.start);
      const e = parseFloat(clip.dataset.end);
      clip.classList.toggle('is-hit', pct >= s && pct <= e);
    });

    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

/* --------------------------------------------------------------------------
   12. Scroll Reveals & Initialization
   -------------------------------------------------------------------------- */
function initReveals() {
  // Stagger individual items inside grids/lists so elements animate in one by one
  const staggerGroups = [
    { selector: '.hero__copy > .reveal', step: 85, max: 420 },
    { selector: '.pricing-grid .price-card', step: 110, max: 330 },
    { selector: '.specialty-strip .specialty-card', step: 120, max: 240 },
    { selector: '.addons-strip .addon-item', step: 75, max: 300 },
    { selector: '.services-workflow .wf-card', step: 90, max: 540 },
    { selector: '.anatomy-segments .segment', step: 75, max: 375 },
    { selector: '.why-grid li', step: 65, max: 455 },
    { selector: '.contact-rows .contact-row', step: 90, max: 270 },
    { selector: '.tool-list span', step: 80, max: 240 }
  ];

  staggerGroups.forEach(({ selector, step, max }) => {
    const items = document.querySelectorAll(selector);
    if (!items.length) return;
    // Remove container-level .reveal so children reveal one by one instead of all together
    const parent = items[0].closest('.pricing-grid, .specialty-strip, .addons-strip, .services-workflow, .why-grid');
    if (parent && parent.classList.contains('reveal')) {
      parent.classList.remove('reveal');
      parent.classList.add('is-visible');
    }
    items.forEach((item, i) => {
      item.classList.add('reveal');
      item.style.setProperty('--stagger', `${Math.min(i * step, max)}ms`);
    });
  });

  // Also ensure why-block wrapper doesn't hide staggered li items
  document.querySelectorAll('.why-block.reveal').forEach((el) => {
    el.classList.remove('reveal');
  });

  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom, .reveal-clip');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;
          target.classList.add('is-visible');
          io.unobserve(target);
          // Clear stagger delay after entrance so hover interactions feel instant
          const delayMs = parseFloat(target.style.getPropertyValue('--stagger')) || 0;
          setTimeout(() => {
            target.style.removeProperty('--stagger');
            target.dataset.revealed = '1';
          }, delayMs + 920);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
  );
  els.forEach((el) => io.observe(el));
}

function initScrollParallax() {
  if (reducedMotion) return;
  const heroStage = document.querySelector('.hero__stage');
  const heroCopy = document.querySelector('.hero__copy');
  const nleDeck = document.querySelector('.nle-deck');
  const labFrame = document.querySelector('.lab-frame-col');
  const labCopy = document.querySelector('.lab-copy');
  const workflowRail = document.querySelector('.workflow-rail');
  const processBoard = document.querySelector('.process-board');
  const slateCard = document.querySelector('.slate-card');
  const addonsStrip = document.querySelector('.addons-strip');
  const closingBanner = document.querySelector('.closing-banner__line');
  const ambientTools = Array.from(document.querySelectorAll('.ambient-tool'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const trackedSections = navLinks
    .map((link) => ({
      link,
      section: document.querySelector(link.getAttribute('href'))
    }))
    .filter((entry) => entry.section);

  let ticking = false;

  const isSettled = (el) =>
    el &&
    (el.dataset.revealed === '1' ||
      (!el.classList.contains('reveal') &&
        !el.classList.contains('reveal-left') &&
        !el.classList.contains('reveal-right') &&
        !el.classList.contains('reveal-zoom') &&
        !el.classList.contains('reveal-clip')));

  const getOffset = (el) => {
    const rect = el.getBoundingClientRect();
    const raw = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
    return Math.max(-1.2, Math.min(1.2, raw));
  };

  const update = () => {
    ticking = false;
    const y = window.scrollY;
    const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    // 1. Ambient editing-tool icons drift & slowly rotate smoothly on every scroll pixel
    for (let i = 0; i < ambientTools.length; i += 1) {
      const tool = ambientTools[i];
      const rot = parseFloat(tool.dataset.rot) || 0.015;
      const dy = Math.sin(y * 0.0018 + i * 1.37) * 58;
      const dx = Math.cos(y * 0.0013 + i * 0.92) * 24;
      const deg = Math.sin(y * 0.001 + i * 0.7) * 18 + y * rot * 0.45;
      tool.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${deg.toFixed(2)}deg)`;
    }

    // 2. Hero depth separation
    if (isSettled(heroStage) && y < 1000) {
      heroStage.style.transform = `translate3d(0, ${(y * 0.06).toFixed(1)}px, 0)`;
    }
    if (heroCopy && y < 1000) {
      heroCopy.style.transform = `translate3d(0, ${(y * -0.022).toFixed(1)}px, 0)`;
    }

    // 3. DaVinci NLE deck perspective flatten & parallax
    if (isSettled(nleDeck)) {
      const c = getOffset(nleDeck);
      const tiltX = Math.max(-6, Math.min(6, c * 4.5));
      nleDeck.style.transform = `perspective(1100px) rotateX(${tiltX.toFixed(2)}deg) translate3d(0, ${(c * -14).toFixed(1)}px, 0)`;
    }

    // 4. Pricing add-ons subtle horizontal glide
    if (isSettled(addonsStrip)) {
      const c = getOffset(addonsStrip);
      addonsStrip.style.transform = `translate3d(0, ${(c * -10).toFixed(1)}px, 0)`;
    }

    // 5. Before/After Lab opposing drift
    if (isSettled(labFrame)) {
      const c = getOffset(labFrame);
      labFrame.style.transform = `translate3d(0, ${(c * -18).toFixed(1)}px, 0)`;
    }
    if (isSettled(labCopy)) {
      const c = getOffset(labCopy);
      labCopy.style.transform = `translate3d(0, ${(c * 14).toFixed(1)}px, 0)`;
    }

    // 6. Services workflow rail shift
    if (isSettled(workflowRail)) {
      const c = getOffset(workflowRail);
      workflowRail.style.transform = `translate3d(${(c * 16).toFixed(1)}px, 0, 0)`;
    }

    // 7. Creative Process board gentle parallax
    if (isSettled(processBoard)) {
      const c = getOffset(processBoard);
      processBoard.style.transform = `translate3d(0, ${(c * -10).toFixed(1)}px, 0)`;
    }

    // 8. About cinema slate straightening micro-tilt
    if (isSettled(slateCard)) {
      const c = getOffset(slateCard);
      slateCard.style.transform = `translate3d(0, ${(c * -16).toFixed(1)}px, 0) rotate(${(c * -1.4).toFixed(2)}deg)`;
    }

    // 9. Closing banner subtle zoom as user approaches bottom
    if (closingBanner) {
      const ratio = Math.min(1, y / maxY);
      const scale = 0.94 + ratio * 0.08;
      closingBanner.style.transform = `scale(${scale.toFixed(3)})`;
    }

    // 10. Active navigation underline tracking
    let activeLink = null;
    const midY = y + window.innerHeight * 0.34;
    for (let i = 0; i < trackedSections.length; i += 1) {
      const { link, section } = trackedSections[i];
      if (section.offsetTop <= midY) {
        activeLink = link;
      }
    }
    navLinks.forEach((l) => l.classList.toggle('is-current', l === activeLink));
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );

  requestAnimationFrame(update);
}

/* --------------------------------------------------------------------------
   13. Hero Typing Animation for "Visual Stories."
   -------------------------------------------------------------------------- */
function initTypingAnimation() {
  const el = document.getElementById('typed-stories');
  if (!el || reducedMotion) return;

  const phrase = 'Visual Stories.';
  let idx = phrase.length;
  let deleting = true;

  function tick() {
    if (deleting) {
      idx -= 1;
      el.textContent = phrase.slice(0, idx);
      if (idx <= 0) {
        deleting = false;
        setTimeout(tick, 450);
        return;
      }
      setTimeout(tick, 58);
    } else {
      idx += 1;
      el.textContent = phrase.slice(0, idx);
      if (idx >= phrase.length) {
        deleting = true;
        setTimeout(tick, 2200);
        return;
      }
      setTimeout(tick, 105);
    }
  }

  setTimeout(tick, 1800);
}

document.addEventListener('DOMContentLoaded', () => {
  renderReels();
  renderProcessPhase('discover');
  initNleTimeline();
  initScrollParallax();
  initTypingAnimation();

  requestAnimationFrame(() => moveFilterIndicator(document.querySelector('.filter-tab.is-active')));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      moveFilterIndicator(document.querySelector('.filter-tab.is-active'));
    });
  }

  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  setWipe(50);
  initReveals();
});
