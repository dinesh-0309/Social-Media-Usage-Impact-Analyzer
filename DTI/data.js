/* ═══════════════════════════════════════════
   SOCIAL ANALYZER — data.js
   Mock Dataset · India Social Media 2024
═══════════════════════════════════════════ */

const MOCK_DATA = {

  /* ──────────────────────────────
     PLATFORM KPIs
  ────────────────────────────── */
  platforms: {
    instagram: { users: 514, growth: 8.2,  color: '#c026d3', label: 'Instagram' },
    snapchat:  { users: 200, growth: 5.1,  color: '#ca8a04', label: 'Snapchat'  },
    facebook:  { users: 329, growth: 1.4,  color: '#2563eb', label: 'Facebook'  },
    common:    { users: 118, growth: null, color: '#10b981', label: 'All Three'  },
  },

  /* ──────────────────────────────
     CROSS-PLATFORM OVERLAP (M)
  ────────────────────────────── */
  overlap: {
    instaSnap: 156,   // Instagram ∩ Snapchat
    instaFb:   210,   // Instagram ∩ Facebook
    snapFb:     88,   // Snapchat  ∩ Facebook
    allThree:  118,   // All three platforms
  },

  /* ──────────────────────────────
     MULTI-APP USER SEGMENTS (M)
     Only = exclusive users
  ────────────────────────────── */
  multiApp: {
    labels: [
      'Only Instagram',
      'Only Snapchat',
      'Only Facebook',
      'Instagram + Snapchat',
      'Instagram + Facebook',
      'Snapchat + Facebook',
      'All Three',
    ],
    values:  [162, 30, 53, 38, 92, 14, 118],
    colors:  ['#c026d3', '#ca8a04', '#2563eb', '#a855f7', '#7c6af7', '#22d3ee', '#10b981'],
  },

  /* ──────────────────────────────
     AGE-WISE USERS (M)
  ────────────────────────────── */
  age: {
    labels:    ['13–17', '18–24', '25–34', '35–44', '45–54', '55+'],
    instagram: [62, 148, 172, 84, 34, 14],
    snapchat:  [38,  72,  54, 22, 10,  4],
    facebook:  [18,  64, 102, 88, 42, 15],
  },

  /* ──────────────────────────────
     GROWTH TRENDS 2019–2024 (M)
  ────────────────────────────── */
  trends: {
    labels:    ['2019', '2020', '2021', '2022', '2023', '2024'],
    instagram: [201, 290, 349, 420, 476, 514],
    snapchat:  [ 60,  90, 120, 155, 180, 200],
    facebook:  [270, 290, 304, 314, 322, 329],
  },

  /* ──────────────────────────────
     DAILY USAGE (hours/day avg)
  ────────────────────────────── */
  dailyUsage: {
    labels:    ['13–17', '18–24', '25–34', '35–44', '45–54', '55+'],
    instagram: [3.8, 3.2, 2.4, 1.8, 1.2, 0.7],
    snapchat:  [2.6, 2.0, 1.4, 0.9, 0.5, 0.3],
    facebook:  [1.2, 1.8, 2.2, 2.6, 2.0, 1.5],
  },

  /* ──────────────────────────────
     DEVICE USAGE SPLIT (%)
  ────────────────────────────── */
  deviceSplit: {
    labels: ['Mobile', 'Desktop', 'Tablet'],
    values: [82, 12, 6],
    colors: ['#a855f7', '#06d6f5', '#ff9f43'],
  },

  /* ──────────────────────────────
     GENDER SPLIT (%)
  ────────────────────────────── */
  genderSplit: {
    instagram: { male: 44, female: 54, other: 2 },
    snapchat:  { male: 38, female: 60, other: 2 },
    facebook:  { male: 56, female: 42, other: 2 },
  },

  /* ──────────────────────────────
     BRAIN IMPACT STATS
  ────────────────────────────── */
  brainImpact: [
    {
      id: 'focus',
      icon: '🎯',
      color: '#f97316',
      title: 'Reduced Focus',
      stat: '40% attention reduction',
      detail: 'Social media reduces attention span by an average of 40%. Constant context-switching degrades deep work capabilities.',
    },
    {
      id: 'sleep',
      icon: '🌙',
      color: '#6366f1',
      title: 'Sleep Disturbance',
      stat: '1.5h sleep debt avg',
      detail: 'Blue light exposure before bed suppresses melatonin, delaying sleep onset and reducing REM cycle quality.',
    },
    {
      id: 'memory',
      icon: '🧠',
      color: '#ef4444',
      title: 'Memory Issues',
      stat: '32% recall decrease',
      detail: 'Digital amnesia occurs when we rely on devices to store information, correlating with poorer working memory.',
    },
    {
      id: 'anxiety',
      icon: '😟',
      color: '#ec4899',
      title: 'Anxiety & Depression',
      stat: '2.6× depression risk',
      detail: 'Constant comparison on social platforms triggers anxiety loops and dopamine-driven scrolling cycles.',
    },
    {
      id: 'dopamine',
      icon: '⚡',
      color: '#eab308',
      title: 'Dopamine Hijacking',
      stat: '80+ checks/day avg',
      detail: 'Notification systems exploit reward pathways, creating compulsive checking that depletes willpower.',
    },
    {
      id: 'privacy',
      icon: '🔒',
      color: '#a855f7',
      title: 'Privacy Anxiety',
      stat: '67% report FOMO',
      detail: 'Constant awareness of data tracking and public exposure creates background stress and FOMO.',
    },
  ],

  /* ──────────────────────────────
     CYBERCRIME DATA
  ────────────────────────────── */
  crime: {
    /* Yearly reported cases */
    yearly: {
      labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
      values: [27248, 44546, 50035, 52974, 65893, 76491],
    },
    /* Crime type breakdown (%) */
    types: {
      labels: ['Financial Fraud', 'Hacking', 'Identity Theft', 'Cyberbullying', 'Other'],
      values: [45, 22, 16, 10, 7],
      colors: ['#b91c1c', '#a855f7', '#ec4899', '#22d3ee', '#6b7280'],
    },
    /* KPI summary */
    kpis: {
      totalCases2023:   76491,
      yoyGrowth:        16,       // %
      mostCommonCrime:  'Financial Fraud',
      fraudShare:       45,       // %
      resolutionRate:   32,       // %
    },
    /* State-wise top 5 (cases in 2023) */
    stateWise: {
      labels: ['Uttar Pradesh', 'Maharashtra', 'Karnataka', 'Telangana', 'Rajasthan'],
      values: [10117, 9622, 8136, 7128, 5058],
    },
  },

  /* ──────────────────────────────
     RISK CALCULATOR WEIGHTS
  ────────────────────────────── */
  riskWeights: {
    screenTimeMax:  40,   // max score contribution
    sleepDeficit:    4,   // points per hour below 8h
    appUsageMax:    30,   // max score contribution
    appUsagePer:     3,   // points per hour of app use
    mood: {
      great:   -10,
      good:     -5,
      neutral:   0,
      bad:      10,
      terrible: 18,
    },
  },

  /* ──────────────────────────────
     CONTENT TYPE PREFERENCES (%)
  ────────────────────────────── */
  contentPrefs: {
    labels: ['Reels / Short Video', 'Stories', 'Photos', 'Live Streams', 'Text Posts', 'Other'],
    instagram: [48, 22, 18,  6,  4, 2],
    snapchat:  [30, 52,  8,  4,  3, 3],
    facebook:  [28, 10, 14, 12, 30, 6],
  },

  /* ──────────────────────────────
     PEAK USAGE HOURS (% of daily sessions)
  ────────────────────────────── */
  peakHours: {
    labels: ['6am','8am','10am','12pm','2pm','4pm','6pm','8pm','10pm','12am'],
    instagram: [4, 8, 10, 12, 10, 11, 14, 18, 10, 3],
    snapchat:  [3, 6,  8, 10,  9, 12, 16, 20, 12, 4],
    facebook:  [5, 9, 11, 13, 11, 10, 13, 16,  9, 3],
  },

};

/* Freeze to prevent accidental mutation */
Object.freeze(MOCK_DATA);
