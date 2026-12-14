// Everything the site says lives here — update this file to keep the portfolio current.

export const profile = {
  name: 'Omkar Gharge',
  role: 'Flutter & GenAI Engineer',
  location: 'Pune, India',
  email: 'omkarghargeog@gmail.com',
  phone: '+91 85303 23286',
  phoneHref: 'tel:+918530323286',
  linkedin: 'https://www.linkedin.com/in/omkargharge/',
  github: 'https://github.com/theomkargharge',
  resume: 'https://drive.google.com/file/d/1Nefl8UEMuC9PYHIPI2z4QUsDS782VKPP/view?usp=sharing',
};

export const stats = [
  { value: '3.5', suffix: '+', label: 'Years shipping Flutter' },
  { value: '1M', suffix: '+', label: 'Downloads on one app' },
  { value: '4', suffix: '', label: 'Apps live on the stores' },
  { value: '2', suffix: '', label: 'Platforms — iOS & Android' },
];

export type Link = { label: string; href: string };

export type Project = {
  id: 'akbar' | 'tryware' | 'buggy' | 'appinspect' | 'oneclick' | 'cosmic';
  index: string;
  name: string;
  tagline: string;
  org: string;
  period: string;
  category: string;
  summary: string;
  highlights: string[];
  metrics: { value: string; label: string }[];
  stack: string[];
  links: Link[];
};

export const projects: Project[] = [
  {
    id: 'akbar',
    index: '01',
    name: 'Akbar Travels',
    tagline: 'Flights & Hotels',
    org: 'Benzy Infotech · Akbar Travels Group',
    period: '2025 — Now',
    category: 'Travel · Production',
    summary:
      'One of India’s leading travel-booking apps. I build and maintain it in Flutter for iOS and Android — core flows for flights, hotels, visa services and holiday packages.',
    highlights: [
      'Real-time AI chatbot over WebSocket for booking, cancellation and ticket-download queries — with instant hand-off to a live agent on escalation.',
      'CleverTap push notifications, deep linking and Hive local storage for fast, reliable navigation.',
      'Razorpay, Tamara and Tabby payment gateways for secure checkout across markets.',
    ],
    metrics: [
      { value: '1M+', label: 'Downloads' },
      { value: 'iOS + Android', label: 'One codebase' },
    ],
    stack: ['Flutter', 'GetX', 'WebSocket', 'CleverTap', 'Hive', 'Razorpay', 'Tamara', 'Tabby'],
    links: [
      { label: 'Play Store', href: 'https://play.google.com/store/apps/details?id=com.akbartravel.AkbarTravels&hl=en_IN' },
      { label: 'App Store', href: 'https://apps.apple.com/in/app/akbartravels-flights-hotels/id955378983' },
    ],
  },
  {
    id: 'tryware',
    index: '02',
    name: 'TryWare AI',
    tagline: 'GenAI virtual try-on',
    org: 'Personal product · Solo build',
    period: 'Live on Google Play',
    category: 'Generative AI · Full-stack',
    summary:
      'An end-to-end Generative AI clothing try-on app I took from idea to Google Play — Flutter frontend, async Python FastAPI backend, payments and infrastructure.',
    highlights: [
      'Image pipeline on the OpenAI gpt-image API — migrated from Gemini/Imagen after evaluating face accuracy and cost per image. Standard and HD modes.',
      'Race-condition-safe credit system with row-level locking (async SQLAlchemy), Firebase Auth and Razorpay webhooks for tiered credit packs.',
      'Deployed on a Hetzner VPS with Docker Compose, Caddy auto-HTTPS and GitHub Actions CI/CD.',
    ],
    metrics: [
      { value: 'Idea → Play', label: 'Built solo' },
      { value: 'SD + HD', label: 'Generation modes' },
    ],
    stack: ['Flutter', 'GetX', 'FastAPI', 'OpenAI', 'SQLAlchemy', 'Firebase Auth', 'Razorpay', 'Docker', 'GitHub Actions'],
    links: [
      { label: 'Play Store', href: 'https://play.google.com/store/apps/details?id=com.crazzydev.tryware.dev' },
      { label: 'Website', href: 'https://trywareai.crazzyappz.in' },
    ],
  },
  {
    id: 'buggy',
    index: '03',
    name: 'Buggy & Buggy Sarathi',
    tagline: 'Ride-hailing platform',
    org: 'Movilidad Technologies',
    period: '2023 — 2024',
    category: 'Mobility · Rider + Driver',
    summary:
      'A complete ride-hailing platform — the Buggy rider app and the Buggy Sarathi driver app, which I built from scratch.',
    highlights: [
      'Live tracking with Google Maps, Places API, background location and a moving-marker feature — route accuracy and driver efficiency up 30%.',
      'WebSocket for instant ride requests, driver allocation and live updates — response times down 40%.',
      'Payments, AWS S3 document uploads, Firebase push, a floating app bubble and custom audio ride alerts — driver response rates up 25%.',
    ],
    metrics: [
      { value: '+30%', label: 'Engagement' },
      { value: '−40%', label: 'Response time' },
      { value: '+25%', label: 'Satisfaction' },
    ],
    stack: ['Flutter', 'Google Maps', 'Places API', 'WebSocket', 'Firebase', 'AWS S3', 'Background services'],
    links: [
      { label: 'Buggy', href: 'https://play.google.com/store/apps/details?id=com.buggy' },
      { label: 'Buggy Sarathi', href: 'https://play.google.com/store/apps/details?id=com.buggysarathi' },
    ],
  },
  {
    id: 'appinspect',
    index: '04',
    name: 'AppInspect',
    tagline: 'Network inspector for QC',
    org: 'Open source · Solo build',
    period: 'Live on pub.dev',
    category: 'Developer tooling · Flutter package',
    summary:
      'A QC-first network inspector for Flutter, published on pub.dev. Testers tap a floating bubble to see the current screen’s API calls — plain-language status, timing, headers and the raw response — and share them as cURL, without a cable or a developer.',
    highlights: [
      'Calls grouped by the screen that made them, with failed, slow and repeated calls flagged — and a bubble that turns red the moment one fails.',
      'Parse errors name the exact field the app couldn’t read. One-tap bug reports bundle a screenshot, cURL, logs and device info; export as cURL, JSON, Markdown, HAR or Postman.',
      'Safe to ship: tokens, cookies and passwords masked everywhere, off outside debug unless enabled with a compile-time flag, and PIN-locked for UAT builds.',
    ],
    metrics: [
      { value: '160', label: 'Pub points' },
      { value: '6', label: 'Platforms' },
      { value: '3', label: 'Packages' },
    ],
    stack: ['Flutter', 'Dart', 'Dio', 'package:http', 'NavigatorObserver', 'HAR', 'Postman'],
    links: [
      { label: 'pub.dev', href: 'https://pub.dev/packages/app_inspect' },
      { label: 'GitHub', href: 'https://github.com/theomkargharge/AppInspect' },
    ],
  },
  {
    id: 'oneclick',
    index: '05',
    name: 'One-Click Apply',
    tagline: 'Job applications in one click',
    org: 'Personal product · Solo build',
    period: '2026 · Browser extension',
    category: 'Productivity · Chrome extension',
    summary:
      'A Chromium extension (Chrome, Brave, Edge) for job hunting. Select a recruiter’s email on any page and an Apply Now button appears — one click sends your templated application, resume attached, from your own Gmail. It also autofills job application forms with your saved details.',
    highlights: [
      'Works on any site — LinkedIn posts, Naukri, career pages, PDFs, WhatsApp Web. The template personalises itself: priya.sharma@acme.com becomes “Hi Priya” and “…the role at Acme”.',
      'Pre-send checks for empty subjects, leftover placeholders and no-reply addresses, a 5-second undo, duplicate warnings and an exportable history of every application.',
      'Form autofill that learns: new questions are saved once and answered everywhere after, drop-downs and resume uploads included — Gmail send-only OAuth scope, data kept in the browser.',
    ],
    metrics: [
      { value: '1 click', label: 'Select → sent' },
      { value: '5 s', label: 'Undo window' },
      { value: 'Send-only', label: 'Gmail scope' },
    ],
    stack: ['JavaScript', 'Manifest V3', 'Gmail API', 'OAuth 2.0', 'Content scripts', 'Service worker'],
    links: [],
  },
  {
    id: 'cosmic',
    index: '06',
    name: 'Cosmic Loops',
    tagline: 'Circuit puzzle game',
    org: 'Personal product · Flutter game',
    period: 'In development · 2026',
    category: 'Game · Flutter',
    summary:
      'A calm circuit-puzzle game in Flutter: turn the tiles, close the circuit, light every lamp. Seven worlds, each with its own twist, 7,000 generated levels and a daily puzzle — wires drawn as fine lines of light with current flowing through them.',
    highlights: [
      'Seven worlds, seven rules — Circuit, Blackout, Apart, Duo, Gears, Surge and Clockwork — on square and hexagon boards cut into rings, hearts and islands.',
      'A procedural level generator with a hint planner, star ratings by fewest taps, a challenge every five levels and a daily puzzle with streaks.',
      'Teaches by playing: a guided first level per world, a finger that shows the next tile, nudges when stuck, and a lite-effects mode for older phones.',
    ],
    metrics: [
      { value: '7', label: 'Worlds' },
      { value: '7,000', label: 'Levels' },
      { value: 'Daily', label: 'Puzzle + streak' },
    ],
    stack: ['Flutter', 'Dart', 'CustomPainter', 'Firebase', 'Remote Config', 'Crashlytics', 'Haptics'],
    links: [],
  },
];

export const experience = [
  {
    company: 'Benzy Infotech',
    detail: 'Akbar Travels Group',
    role: 'Flutter Developer',
    period: 'Jan 2025 — Present',
    location: 'Pune',
    current: true,
    points: [
      'Develop and maintain Akbar Travels: Flights & Hotels (1M+ downloads) for iOS and Android — flights, hotels, visa services and holiday packages — and ship releases to the App Store and Play Store.',
      'Integrated CleverTap push notifications, deep linking, Hive local storage and Razorpay, Tamara and Tabby payment gateways.',
      'Built a real-time AI chatbot over WebSocket for booking, cancellation and ticket-download queries, with zero-delay messaging and instant hand-off to live support agents.',
    ],
    tags: ['Flutter', 'GetX', 'WebSocket', 'CleverTap', 'Payments'],
  },
  {
    company: 'Movilidad Technologies',
    detail: 'Travel & Mobility',
    role: 'Flutter Developer',
    period: 'Jun 2023 — Dec 2024',
    location: 'Pune',
    current: false,
    points: [
      'Integrated Google Maps with real-time location tracking and battery-efficient background services — user engagement up 25%, reliability and uptime up 20%.',
      'Implemented WebSocket-based real-time communication, cutting data-sync delays by 30%.',
      'Built a fully responsive UI with custom animations and transitions — retention up 15%, design rework down 20%.',
    ],
    tags: ['Flutter', 'Google Maps', 'WebSocket', 'Firebase', 'AWS S3'],
  },
];

export const skillGroups = {
  ai: {
    title: 'Generative AI',
    blurb: 'LLM-powered features, retrieval pipelines and agents that make apps genuinely smarter.',
    items: ['LangChain', 'LangGraph', 'RAG', 'AI Agents', 'Prompt Engineering', 'OpenAI', 'Gemini', 'Embeddings', 'Vector Databases'],
  },
  mobile: {
    title: 'Mobile',
    blurb: 'Production Flutter for iOS and Android, from first commit to store release.',
    items: ['Flutter', 'Dart', 'Swift', 'Java', 'GetX', 'Riverpod', 'Provider', 'Bloc', 'Hive', 'Deep linking'],
  },
  backend: {
    title: 'Backend & Cloud',
    blurb: 'APIs, real-time and infrastructure behind the apps.',
    items: ['Python', 'FastAPI', 'Firebase', 'Firestore', 'Supabase', 'REST', 'WebSocket', 'AWS S3', 'Cloudflare', 'Docker', 'GitHub Actions'],
  },
  payments: {
    title: 'Payments',
    blurb: 'Checkout flows across India and the Gulf.',
    items: ['Razorpay', 'PhonePe', 'Checkout', 'Tamara', 'Tabby'],
  },
  integrations: {
    title: 'Integrations',
    blurb: 'Engagement, maps and monetisation.',
    items: ['CleverTap', 'Google Maps', 'Places API', 'AdMob', 'Push notifications'],
  },
  tools: {
    title: 'Tooling',
    blurb: 'AI-assisted development and the everyday kit.',
    items: ['Claude Code', 'OpenAI Codex', 'Google Antigravity', 'Xcode', 'Android Studio', 'VS Code', 'Postman', 'Git', 'GitHub', 'Bitbucket'],
  },
};

export const education = {
  school: 'Dr. Babasaheb Ambedkar Technological University',
  degree: 'B.Tech, Computer Science & Engineering',
  period: '2019 — 2023',
  grade: 'CGPA 8.47',
};

export const ticker = [
  'Flutter', 'Dart', 'LangChain', 'LangGraph', 'RAG', 'AI Agents', 'FastAPI', 'Python', 'OpenAI', 'Gemini',
  'Firebase', 'Supabase', 'WebSocket', 'Google Maps', 'Razorpay', 'CleverTap', 'Docker', 'AWS S3', 'Riverpod', 'Swift',
];
