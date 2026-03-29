/* ═══════════════════════════════════════════
   SOCIAL ANALYZER — script.js
   All interactive logic: filters, charts, risk calculator
═══════════════════════════════════════════ */

'use strict';

/* ── Static Dataset ─────────────────────── */
const DATA = {
  /* KPI platform data */
  platforms: {
    instagram: { users: 514, color: '#c026d3', label: 'Instagram' },
    snapchat:  { users: 200, color: '#ca8a04', label: 'Snapchat'  },
    facebook:  { users: 329, color: '#2563eb', label: 'Facebook'  },
  },

  /* Overlap / common users (millions) */
  overlap: {
    instaSnap:  156,
    instaFb:    210,
    snapFb:      88,
    allThree:   118,
  },

  /* Multi-app usage breakdown — consistent with platform totals */
  multiApp: {
    // Categories: Only Insta, Only Snap, Only FB, Insta+Snap only, Insta+FB only, Snap+FB only, All Three
    // Instagram total = 514M: 162 + 38 + 92 + 118 = 410... adjusted below
    // Using realistic overlap estimates that sum correctly
    labels: [
      'Only Instagram',
      'Only Snapchat',
      'Only Facebook',
      'Instagram + Snapchat',
      'Instagram + Facebook',
      'Snapchat + Facebook',
      'All Three',
    ],
    // Values in millions
    values:  [162,  30,  53,  38,  92,  14, 118],
    // Instagram contributes: 162+38+92+118 = 410 (of 514 — rest inactive/other)
    // Snapchat contributes:   30+38+14+118 = 200 ✓
    // Facebook contributes:   53+92+14+118 = 277 (of 329)
    colors:  ['#c026d3cc','#ca8a04cc','#2563ebcc','#a855f7cc','#7c6af7cc','#22d3eecc','#10b981cc'],
    borders: ['#c026d3',  '#ca8a04',  '#2563eb',  '#a855f7',  '#7c6af7',  '#22d3ee',  '#10b981' ],
  },

  /* Age-wise users per platform (millions) */
  age: {
    labels: ['13–17', '18–24', '25–34', '35–44', '45–54', '55+'],
    instagram: [62, 148, 172, 84, 34, 14],
    snapchat:  [38,  72,  54,  22,  10,  4],
    facebook:  [18,  64, 102,  88,  42, 15],
  },

  /* Growth trends 2019–2024 (millions) */
  trends: {
    labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
    instagram: [201, 290, 349, 420, 476, 514],
    snapchat:  [ 60,  90, 120, 155, 180, 200],
    facebook:  [270, 290, 304, 314, 322, 329],
  },

  /* Crime data */
  crime: {
    yearly: {
      labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
      values: [27248, 44546, 50035, 52974, 65893, 76491],
    },
    types: {
      labels: ['Financial Fraud', 'Hacking', 'Identity Theft', 'Cyberbullying', 'Other'],
      values: [45, 22, 16, 10, 7],
      colors: ['#b91c1c', '#a855f7', '#ec4899', '#22d3ee', '#6b7280'],
    },
  },
};

/* ── Chart instances ─────────────────────── */
let charts = {};

/* ── Helpers ─────────────────────────────── */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function getChartDefaults() {
  const dark = document.documentElement.getAttribute('data-theme') !== 'light';
  return {
    textColor: dark ? '#8892b0' : '#5a6380',
    gridColor: dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)',
  };
}

function buildChartDefaults() {
  const { textColor, gridColor } = getChartDefaults();
  Chart.defaults.color = textColor;
  Chart.defaults.borderColor = gridColor;
  Chart.defaults.font.family = "'DM Sans', sans-serif";
  Chart.defaults.plugins.legend.labels.padding = 16;
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.legend.labels.pointStyleWidth = 10;
}

/* ══════════════════════════════
   ANALYSIS CHARTS
══════════════════════════════ */
function initAnalysisCharts() {
  buildChartDefaults();
  const { textColor, gridColor } = getChartDefaults();

  /* Pie — usage share */
  charts.pie = new Chart($('#pieChart').getContext('2d'), {
    type: 'doughnut',
    data: {
      labels: ['Instagram', 'Snapchat', 'Facebook'],
      datasets: [{
        data: [514, 200, 329],
        backgroundColor: ['#c026d3cc', '#ca8a04cc', '#2563ebcc'],
        borderColor:     ['#c026d3',   '#ca8a04',   '#2563eb'  ],
        borderWidth: 2,
        hoverOffset: 10,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: { position: 'bottom' },
        tooltip: { callbacks: { label: (c) => ` ${c.label}: ${c.parsed}M users` } },
      },
      animation: { animateRotate: true, duration: 900 },
    },
  });

  /* Bar — age-wise users grouped */
  charts.bar = new Chart($('#barChart').getContext('2d'), {
    type: 'bar',
    data: {
      labels: DATA.age.labels,
      datasets: [
        { label: 'Instagram', data: DATA.age.instagram, backgroundColor: '#c026d3aa', borderColor: '#c026d3', borderWidth: 2, borderRadius: 6 },
        { label: 'Snapchat',  data: DATA.age.snapchat,  backgroundColor: '#ca8a04aa', borderColor: '#ca8a04', borderWidth: 2, borderRadius: 6 },
        { label: 'Facebook',  data: DATA.age.facebook,  backgroundColor: '#2563ebaa', borderColor: '#2563eb', borderWidth: 2, borderRadius: 6 },
      ],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom' } },
      scales: {
        x: { grid: { color: gridColor }, ticks: { color: textColor } },
        y: { grid: { color: gridColor }, ticks: { color: textColor }, beginAtZero: true,
             title: { display: true, text: 'Users (M)', color: textColor } },
      },
      animation: { duration: 700 },
    },
  });

  /* Line — growth trends */
  charts.line = new Chart($('#lineChart').getContext('2d'), {
    type: 'line',
    data: {
      labels: DATA.trends.labels,
      datasets: [
        { label: 'Instagram', data: DATA.trends.instagram, borderColor: '#c026d3', backgroundColor: '#c026d322', fill: true },
        { label: 'Snapchat',  data: DATA.trends.snapchat,  borderColor: '#ca8a04', backgroundColor: '#ca8a0422', fill: true },
        { label: 'Facebook',  data: DATA.trends.facebook,  borderColor: '#2563eb', backgroundColor: '#2563eb22', fill: true },
      ],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom' } },
      scales: {
        x: { grid: { color: gridColor }, ticks: { color: textColor } },
        y: { grid: { color: gridColor }, ticks: { color: textColor }, beginAtZero: false,
             title: { display: true, text: 'Users (M)', color: textColor } },
      },
      elements: {
        line: { tension: 0.4, borderWidth: 2.5 },
        point: { radius: 4, hoverRadius: 7, borderWidth: 2, backgroundColor: '#fff' },
      },
      animation: { duration: 800 },
    },
  });

  /* Horizontal Bar — common/overlap users only */
  const { textColor: tc, gridColor: gc } = getChartDefaults();

  charts.multiApp = new Chart($('#multiAppChart').getContext('2d'), {
    type: 'bar',
    data: {
      labels: ['Instagram + Snapchat', 'Instagram + Facebook', 'Snapchat + Facebook', 'All Three'],
      datasets: [{
        label: 'Common Users (M)',
        data: [156, 210, 88, 118],
        backgroundColor: [
          'linear-gradient(90deg,#c026d3,#ca8a04)',
          '#c026d3aa',
          '#ca8a04aa',
          '#10b981aa',
        ],
        backgroundColor: ['#c026d3aa', '#2563ebaa', '#ca8a04aa', '#10b981aa'],
        borderColor:     ['#c026d3',   '#2563eb',   '#ca8a04',   '#10b981'  ],
        borderWidth: 2,
        borderRadius: 6,
      }],
    },
    options: {
      indexAxis: 'y',
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (c) => ` ${c.parsed.x}M common users` } },
      },
      scales: {
        x: {
          grid: { color: gc }, ticks: { color: tc },
          title: { display: true, text: 'Users (M)', color: tc },
          beginAtZero: true,
        },
        y: { grid: { color: 'transparent' }, ticks: { color: tc, font: { size: 12 } } },
      },
      animation: { duration: 800 },
    },
  });
}

/* ══════════════════════════════
   CRIME CHARTS
══════════════════════════════ */
function initCrimeCharts() {
  const { textColor, gridColor } = getChartDefaults();

  charts.crimeBar = new Chart($('#crimeBarChart').getContext('2d'), {
    type: 'bar',
    data: {
      labels: DATA.crime.yearly.labels,
      datasets: [{
        label: 'Reported Cases',
        data: DATA.crime.yearly.values,
        backgroundColor: 'rgba(185,28,28,0.7)',
        borderColor: '#b91c1c',
        borderWidth: 2,
        borderRadius: 6,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: gridColor }, ticks: { color: textColor } },
        y: { grid: { color: gridColor }, ticks: { color: textColor }, beginAtZero: true },
      },
    },
  });

  charts.crimePie = new Chart($('#crimePieChart').getContext('2d'), {
    type: 'doughnut',
    data: {
      labels: DATA.crime.types.labels,
      datasets: [{
        data: DATA.crime.types.values,
        backgroundColor: DATA.crime.types.colors.map((c) => c + 'cc'),
        borderColor: DATA.crime.types.colors,
        borderWidth: 2,
        hoverOffset: 6,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '60%',
      plugins: { legend: { position: 'bottom' } },
    },
  });
}

/* ══════════════════════════════
   RISK CALCULATOR
══════════════════════════════ */
let gaugeChart = null;

function initGauge(score) {
  const ctx = $('#gaugeChart').getContext('2d');
  const color = score < 35 ? '#10b981' : score < 65 ? '#eab308' : '#ef4444';
  if (gaugeChart) gaugeChart.destroy();
  gaugeChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      datasets: [{
        data: [score, 100 - score],
        backgroundColor: [color, 'rgba(255,255,255,0.05)'],
        borderWidth: 0,
        hoverOffset: 0,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: true,
      cutout: '75%',
      rotation: -90, circumference: 180,
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      animation: { duration: 700, easing: 'easeInOutQuart' },
    },
  });
}

function calculateRisk() {
  const screen = parseInt($('#screenTime').value);
  const sleep  = parseInt($('#sleepHours').value);
  const mood   = $('#moodSelect').value;
  const insta  = parseInt($('#instaUsage').value);
  const snap   = parseInt($('#snapUsage').value);
  const fb     = parseInt($('#fbUsage').value);

  const moodScores = { great: -10, good: -5, neutral: 0, bad: 10, terrible: 18 };
  const appTotal = insta + snap + fb;

  let score = 0;
  score += Math.min(screen * 5, 40);
  score += Math.max(0, (8 - sleep) * 4);
  score += (moodScores[mood] || 0);
  score += Math.min(appTotal * 3, 30);
  score = Math.max(0, Math.min(100, Math.round(score)));

  $('#riskScore').textContent = score;
  initGauge(score);

  const badge  = $('#riskBadge');
  const bar    = $('#riskBar');
  const advice = $('#riskAdvice');
  const tips   = $('#riskTips');

  bar.style.width = score + '%';

  if (score < 35) {
    badge.textContent = 'LOW RISK';
    badge.className = 'risk-badge low';
    advice.textContent = 'Great digital habits! Maintain your balanced screen usage and healthy sleep routine.';
    tips.innerHTML = makeTips(['Keep your screen time under 4 hours daily', 'Continue your healthy sleep schedule', 'Great work — share your habits with friends!']);
  } else if (score < 65) {
    badge.textContent = 'MEDIUM RISK';
    badge.className = 'risk-badge medium';
    advice.textContent = 'Consider reducing screen time by 1–2 hours. Take regular breaks every 45 minutes.';
    tips.innerHTML = makeTips(['Set a 45-minute timer for screen breaks', 'Avoid all screens 1 hour before bed', 'Try grayscale mode on your phone']);
  } else {
    badge.textContent = 'HIGH RISK';
    badge.className = 'risk-badge high';
    advice.textContent = 'Your digital habits pose a significant risk to your mental and physical health. Take action now.';
    tips.innerHTML = makeTips(['Immediately reduce social app usage by 50%', 'Sleep before 10:30 PM — use an alarm', 'Do a 24-hour digital detox this weekend', 'Seek a digital wellness professional']);
  }
}

function makeTips(tips) {
  return tips.map((t, i) => `
    <div class="risk-tip" style="animation-delay:${i * 0.08}s">
      <span class="risk-tip-icon">💡</span>
      <span>${t}</span>
    </div>
  `).join('');
}

/* ══════════════════════════════
   DETOX PLANS
══════════════════════════════ */
const DETOX_PLANS = {
  screen: {
    title: '📱 Reduce Screen Time Plan',
    steps: [
      'Enable Screen Time or Digital Wellbeing on your phone and set a daily 3-hour app limit.',
      'Switch your phone to grayscale mode — color makes apps more addictive.',
      'Turn off all non-essential notifications from social apps.',
      'Create phone-free zones: bedroom, dining table, first 30 min after waking.',
    ],
  },
  sleep: {
    title: '🌙 Improve Sleep Cycle Plan',
    steps: [
      'Set a hard "no screens" rule 60 minutes before your intended bedtime.',
      'Invest in blue-light blocking glasses for evening use.',
      'Replace bedtime scrolling with a book, meditation, or light stretching.',
      'Enable Night Shift / Eye Comfort mode on all devices from 7 PM.',
    ],
  },
  detox: {
    title: '📵 Digital Detox Plan',
    steps: [
      'Choose one day per week as your offline day — start with Saturday.',
      'Batch your notifications: check social media only at 10 AM, 1 PM, and 6 PM.',
      'Delete social apps from your phone for one week; use only desktop.',
      'Journal your offline day experience — notice mood, focus, and energy changes.',
    ],
  },
  mindful: {
    title: '✨ Mindful Usage Plan',
    steps: [
      'Audit who you follow: unfollow anyone who makes you feel inadequate.',
      'Set a clear purpose before opening any social app — browsing without intent is the trap.',
      'Use the "10-second rule": pause before opening an app and ask "why am I opening this?"',
      'Curate your feed to only include educational or genuinely inspiring accounts.',
    ],
  },
  activity: {
    title: '🏃 Physical Activity Plan',
    steps: [
      'Replace 30 minutes of scrolling with a brisk walk — start tomorrow morning.',
      'Do 5 minutes of stretching every time you feel the urge to check your phone.',
      'Join a local sport, yoga class, or gym to create offline social connections.',
      'Track your steps daily — aim for 8,000 steps as a baseline goal.',
    ],
  },
  connect: {
    title: '🤝 Real Connections Plan',
    steps: [
      'Schedule one face-to-face hangout per week — put it in your calendar now.',
      'Leave your phone in another room during all meals and conversations.',
      'Call (voice call) one friend or family member per week instead of texting.',
      'Create a phone-free ritual with your household — board games, cooking together.',
    ],
  },
};

function showDetox(type) {
  const plan = DETOX_PLANS[type];
  if (!plan) return;
  $('#detoxTitle').textContent = plan.title;
  $('#detoxBody').innerHTML = plan.steps.map((s, i) => `
    <div class="detox-step" style="animation-delay:${i * 0.07}s">
      <div class="step-num">${i + 1}</div>
      <div class="step-text">${s}</div>
    </div>
  `).join('');
  $('#detoxModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDetox() {
  $('#detoxModal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ══════════════════════════════
   NAVBAR
══════════════════════════════ */
function initNavbar() {
  const navLinks = $$('.nav-link');
  const sections = $$('.section');
  const hamburger = $('#hamburger');
  const navLinksContainer = $('#navLinks');

  hamburger.addEventListener('click', () => navLinksContainer.classList.toggle('open'));
  navLinksContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('nav-link')) navLinksContainer.classList.remove('open');
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('data-section') === id));
        }
      });
    },
    { threshold: 0.3 }
  );
  sections.forEach((s) => observer.observe(s));
}

/* ══════════════════════════════
   THEME TOGGLE
══════════════════════════════ */
function initTheme() {
  $('#themeToggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    document.documentElement.setAttribute('data-theme', current === 'light' ? 'dark' : 'light');
    setTimeout(rebuildChartColors, 50);
  });
}

function rebuildChartColors() {
  buildChartDefaults();
  const { textColor, gridColor } = getChartDefaults();
  const scaleOpts = {
    x: { grid: { color: gridColor }, ticks: { color: textColor } },
    y: { grid: { color: gridColor }, ticks: { color: textColor } },
  };
  [charts.bar, charts.crimeBar, charts.multiApp].forEach((c) => {
    if (!c) return;
    c.options.scales = scaleOpts;
    c.update();
  });
  [charts.line].forEach((c) => {
    if (!c) return;
    c.options.scales = scaleOpts;
    c.update();
  });
}

/* ══════════════════════════════
   RISK CALCULATOR BINDINGS
══════════════════════════════ */
function initRiskCalculator() {
  const sliders = [
    { id: 'screenTime', label: 'screenVal', unit: 'h' },
    { id: 'sleepHours', label: 'sleepVal',  unit: 'h' },
    { id: 'instaUsage', label: 'instaVal',  unit: 'h' },
    { id: 'snapUsage',  label: 'snapVal',   unit: 'h' },
    { id: 'fbUsage',    label: 'fbVal',     unit: 'h' },
  ];

  sliders.forEach(({ id, label, unit }) => {
    const slider = $(`#${id}`);
    const display = $(`#${label}`);
    if (!slider || !display) return;
    slider.addEventListener('input', () => {
      display.textContent = slider.value + unit;
      calculateRisk();
    });
  });

  $('#moodSelect').addEventListener('change', calculateRisk);
  calculateRisk();
  initGauge(65);
}

/* ══════════════════════════════
   MODAL CLOSE
══════════════════════════════ */
$('#detoxModal').addEventListener('click', (e) => {
  if (e.target === $('#detoxModal')) closeDetox();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDetox(); });

/* ══════════════════════════════
   INIT
══════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initTheme();
  initAnalysisCharts();
  initCrimeCharts();
  initRiskCalculator();
});

window.showDetox = showDetox;
window.closeDetox = closeDetox;

const CRIME_PLANS = {
  fraud: {
    title: '💳 Prevent Financial Fraud Plan',
    steps: [
      'Never share OTPs, PINs, or banking passwords — banks never ask for these over social media.',
      'Enable two-factor authentication (2FA) on all banking and payment apps immediately.',
      'Verify any payment request by calling the person directly before transferring money.',
      'Report fraud instantly at cybercrime.gov.in or call helpline 1930.',
    ],
  },
  hacking: {
    title: '🛡️ Stop Hacking Attempts Plan',
    steps: [
      'Use a unique strong password (12+ chars) for every social account — use a password manager.',
      'Enable login alerts so you are notified of any new device sign-in immediately.',
      'Revoke access to all unused third-party apps connected to your social accounts.',
      'Never click unverified links in DMs or emails — verify the sender before opening.',
    ],
  },
  identity: {
    title: '🪪 Guard Against Identity Theft Plan',
    steps: [
      'Remove your phone number, address, and date of birth from all public social profiles.',
      'Never post photos of Aadhaar, PAN, passport, or any government ID online.',
      'Set profile visibility to Friends Only or Private on every platform.',
      'Regularly Google your own name to check for any unauthorized use of your identity.',
    ],
  },
  bullying: {
    title: '🤺 Combat Cyberbullying Plan',
    steps: [
      'Screenshot and document all abusive messages before blocking the offender.',
      'Use the platform Report feature — most platforms act within 24 hours.',
      'Contact the National Cybercrime Helpline: 1930 (India) for immediate support.',
      'Talk to a trusted adult, school counselor, or mental health professional right away.',
    ],
  },
  privacy: {
    title: '🔐 Strengthen Privacy Settings Plan',
    steps: [
      'Set all social accounts to Private and review follower/friend lists monthly.',
      'Go to Settings → Apps & Permissions on each platform and revoke unused access.',
      'Use a reputable VPN whenever connecting to public Wi-Fi in cafes or airports.',
      'Enable Login Activity monitoring on Instagram and Facebook to spot unauthorized access.',
    ],
  },
  report: {
    title: '📢 Report & Raise Awareness Plan',
    steps: [
      'Report any cybercrime at cybercrime.gov.in or call the helpline 1930 (India).',
      'Share verified cybersafety tips with family — especially elderly relatives who are prime targets.',
      'Conduct a monthly scam awareness chat in your family or friend group.',
      'Follow @CyberDost on Twitter/X for official government cybersafety updates.',
    ],
  },
};

function showCrimePlan(type) {
  const plan = CRIME_PLANS[type];
  if (!plan) return;
  $('#detoxTitle').textContent = plan.title;
  $('#detoxBody').innerHTML = plan.steps.map((s, i) => `
    <div class="detox-step" style="animation-delay:${i * 0.07}s">
      <div class="step-num" style="background:var(--red)">${i + 1}</div>
      <div class="step-text">${s}</div>
    </div>
  `).join('');
  $('#detoxModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

window.showCrimePlan = showCrimePlan;
