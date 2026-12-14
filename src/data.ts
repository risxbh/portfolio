export const profile = {
  name: 'Risabh Kumar Singh',
  role: 'Full-stack developer',
  location: 'New Delhi, India',
  hometown: 'Raniganj, West Bengal',
  email: 'rsrisabhsingh212@gmail.com',
  linkedin: 'https://linkedin.com/in/risabh-kumar-singh-088096264',
  github: 'https://github.com/risxbh',
  resume: './Risabh-Kumar-Singh-Resume.pdf',
}

export const about = {
  stats: [
    { value: 3, suffix: '+', label: 'years shipping' },
    { value: 6, suffix: '', label: 'products at Broomees' },
    { value: 50, suffix: '+', label: 'modules in a govt. system' },
    { value: 15, suffix: ' min', label: 'Broomit promise' },
  ],
  traits: [
    { icon: 'server', title: 'Backend first', text: 'APIs, sockets and queues in Node, Nest and FastAPI.' },
    { icon: 'radio', title: 'Real-time by default', text: 'Live chat, live status, live dashboards.' },
    { icon: 'bot', title: 'AI that does real work', text: 'Chatbots, predictions and a voice agent.' },
    { icon: 'smartphone', title: 'Web and mobile', text: 'React, Next.js and React Native in production.' },
  ],
}

export type Layer = 'Interface' | 'Services' | 'Intelligence'

export type Role = {
  title: string
  company: string
  place: string
  start: string
  end: string
  layers: Layer[]
  summary: string
  stack: string[]
  points: string[]
}

export const roles: Role[] = [
  {
    title: 'Full Stack Developer',
    company: 'Broomees India',
    place: 'Okhla Phase 2, New Delhi',
    start: 'Dec 2024',
    end: 'Present',
    layers: ['Interface', 'Services', 'Intelligence'],
    summary:
      'Own the backend for a multi-channel support platform, ship the customer mobile app and website, and wire AI into support, calls and bookings.',
    stack: ['React.js', 'React Native', 'Next.js', 'Node.js', 'Redux', 'MongoDB', 'WebSockets', 'OpenAI', 'LangChain', 'Python'],
    points: [
      'Designed REST APIs with Node.js, Express and MongoDB for a support platform that joins WhatsApp and in-app chat into one real-time workflow.',
      'Built the WebSocket layer for instant messaging, status tracking and live updates across the platform.',
      'Added AI automation with OpenAI, LangChain, LangGraph and Pinecone: a booking-success prediction model and a support chatbot that takes manual work off the team.',
      'Built an AI calling bot in Python that phones workers in Hindi and Hinglish, pitches jobs and logs every outcome.',
      'Architected and shipped the Broomees customer app in React Native and Redux.',
      'Built and launched Broomit, a 15-minute on-demand service platform on web and mobile.',
      'Built internal finance tools, including a Refund Calculator and a Refund Prediction System.',
      'Rebuilt the Broomees website and admin dashboard for speed, search ranking and easier operations.',
    ],
  },
  {
    title: 'Web Developer, frontend to backend',
    company: 'Cosmotech AI',
    place: 'Sector 132, Noida',
    start: 'Sep 2023',
    end: 'Dec 2024',
    layers: ['Interface', 'Services'],
    summary:
      'Led the frontend of a 50+ module government property system, then moved into NestJS and Postgres backends.',
    stack: ['Angular', 'TypeScript', 'NestJS', 'MongoDB', 'PostgreSQL', 'WebSockets', 'Node.js'],
    points: [
      'Led frontend development of a Property Management System used by the Philippine government, with a modular Angular and TypeScript architecture.',
      'Built backend services and REST APIs with NestJS, MongoDB and PostgreSQL for appointment booking and enterprise management.',
      'Added real-time features with WebSockets, plus scheduled jobs and Nodemailer notifications.',
      'Tuned MongoDB and PostgreSQL schemas for faster queries and reliable data integrity.',
      'Built React Native apps that gave mobile access to the enterprise platforms.',
    ],
  },
  {
    title: 'Frontend, App and UI/UX Developer',
    company: 'Cybernauts Technologies',
    place: 'Sector 153, U.P.',
    start: 'Apr 2021',
    end: 'Sep 2023',
    layers: ['Interface'],
    summary:
      'Built responsive web and mobile interfaces for client projects, and learned to work closely with backend teams.',
    stack: ['React.js', 'React Native', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
    points: [
      'Built responsive web apps with React, HTML, CSS and Bootstrap for several clients.',
      'Applied UI/UX principles to improve usability, accessibility and visual consistency.',
      'Built cross-platform mobile apps with React Native.',
      'Integrated REST APIs alongside backend developers.',
    ],
  },
]

export type Feature = { icon: string; title: string; text: string }

export type WorkLink = { kind: 'play' | 'apple' | 'web'; href: string; label: string; sub: string }

const PLAY = 'https://play.google.com/store/apps/details?id=app.cybernauts.broomees'
const APPLE = 'https://apps.apple.com/in/app/broomees/id1561586333'
const SITE = 'https://broomees.com'

export type Work = {
  id: 'chat' | 'calling' | 'app' | 'broomit' | 'web'
  name: string
  kind: string
  date: string
  color: string
  tint: string
  pitch: string
  role: string
  stack: string[]
  features: Feature[]
  flow: string[]
  links?: WorkLink[]
}

export const work: Work[] = [
  {
    id: 'chat',
    name: 'Broomees Chat',
    kind: 'Support platform',
    date: '2025',
    color: '#5b45f0',
    tint: '#eeebff',
    pitch:
      'One inbox for every customer and worker conversation. WhatsApp and in-app chat land in the same place, in real time, with tickets, roles, templates and an AI that drafts replies.',
    role: 'Designed the backend and real-time architecture, and built most of the dashboard.',
    stack: ['Next.js', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'WhatsApp API', 'Google Maps'],
    features: [
      { icon: 'messages', title: 'Live shared inbox', text: 'WhatsApp and app chats stream in over sockets, with typing and read status.' },
      { icon: 'shield', title: 'Roles and access control', text: 'Agents, leads and admins see only what their role allows.' },
      { icon: 'megaphone', title: 'Templates and broadcasts', text: 'Approved WhatsApp templates, bulk sends from CSV or Excel, and scheduled campaigns.' },
      { icon: 'map', title: 'Worker finder', text: 'Search nearby workers on a map and assign them to a booking from the chat.' },
      { icon: 'calendar', title: 'Scheduler and cron jobs', text: 'Reminders and follow-ups run on background jobs, not on people remembering.' },
      { icon: 'phone', title: 'Calling bot console', text: 'Queue AI calls, watch them live and read the transcripts.' },
    ],
    flow: ['WhatsApp / app', 'Express API', 'MongoDB', 'Socket.IO', 'Agent inbox'],
  },
  {
    id: 'calling',
    name: 'AI Calling Bot',
    kind: 'Voice agent',
    date: '2026',
    color: '#e0336f',
    tint: '#ffe9f0',
    pitch:
      'A voice agent that phones workers, speaks natural Hindi and Hinglish, offers them a matching job, answers their questions and records the outcome. It replaces hours of manual calling every day.',
    role: 'Built it end to end: telephony, voice pipeline, prompts, queueing and the WhatsApp follow-up.',
    stack: ['Python', 'FastAPI', 'Pipecat', 'Gemini', 'Sarvam TTS', 'Celery', 'Redis', 'MySQL', 'WebSockets'],
    features: [
      { icon: 'wave', title: 'Streaming voice pipeline', text: 'Phone audio streams over WebSockets through voice detection, speech-to-text, the LLM and text-to-speech.' },
      { icon: 'brain', title: 'Tool calls mid-conversation', text: 'The agent looks up booking and wallet details while it talks, so it never guesses.' },
      { icon: 'timer', title: 'Rate-limited call queue', text: 'Celery workers and a Redis slot reservation script keep calls within the telephony limit.' },
      { icon: 'send', title: 'WhatsApp follow-up', text: 'After the call, the worker gets the job details on WhatsApp automatically.' },
    ],
    flow: ['Celery queue', 'Telephony', 'Voice detection', 'Gemini', 'Sarvam voice', 'WhatsApp'],
  },
  {
    id: 'app',
    name: 'Broomees App',
    kind: 'iOS and Android',
    date: 'Dec 2025 – Mar 2026',
    color: '#f07a1a',
    tint: '#fff0e3',
    pitch:
      'The customer app for booking maids, cooks, babysitters, japas and elderly care. Customers book, track every step of the booking, mark attendance and pay from one app.',
    role: 'Architected the app and its APIs, and built the booking, tracking and subscription flows.',
    stack: ['React Native', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'Push notifications'],
    features: [
      { icon: 'list', title: 'Step-by-step booking tracking', text: 'Customers see their request move from created to dispatched, live.' },
      { icon: 'users', title: 'Worker allocation', text: 'Backend logic matches the right worker to each booking.' },
      { icon: 'wallet', title: 'Wallet, plans and attendance', text: 'Subscriptions, a wallet and daily attendance in one place.' },
      { icon: 'bell', title: 'Push and live status', text: 'Notifications and real-time updates keep customers in the loop.' },
    ],
    flow: ['React Native', 'Redux store', 'Express API', 'Worker match', 'Push + live status'],
    links: [
      { kind: 'play', href: PLAY, label: 'Google Play', sub: 'Get it on' },
      { kind: 'apple', href: APPLE, label: 'App Store', sub: 'Download on the' },
    ],
  },
  {
    id: 'broomit',
    name: 'Broomit',
    kind: 'On-demand in 15 minutes',
    date: 'Mar 2025',
    color: '#f2a516',
    tint: '#fff6de',
    pitch:
      'Get household work done in 15 minutes. A customer books, the nearest verified worker is assigned in real time, and both sides watch the job progress live.',
    role: 'Built the booking and allocation backend, the live updates and the admin dashboard.',
    stack: ['Node.js', 'MySQL', 'React.js', 'React Native', 'Tailwind CSS', 'WebSockets'],
    features: [
      { icon: 'zap', title: 'Instant booking', text: 'Pay as you go, no contract, with a worker on the way in minutes.' },
      { icon: 'radio', title: 'Live assignment and tracking', text: 'WebSocket updates for booking status, worker assignment and arrival.' },
      { icon: 'dashboard', title: 'Ops dashboard', text: 'The team manages bookings and watches service performance in one view.' },
    ],
    flow: ['Booking', 'Node.js + MySQL', 'Nearest worker', 'WebSocket updates', 'Admin dashboard'],
    links: [
      { kind: 'play', href: PLAY, label: 'Google Play', sub: 'Try it in the app on' },
      { kind: 'apple', href: APPLE, label: 'App Store', sub: 'Try it in the app on' },
    ],
  },
  {
    id: 'web',
    name: 'Broomees Website',
    kind: 'Next.js web app',
    date: '2026',
    color: '#0f9b8e',
    tint: '#e2f6f3',
    pitch:
      'The new Broomees website, rebuilt in Next.js. Customers can browse services, book with a map address picker and shift slots, use the 15-minute instant flow, and manage their account.',
    role: 'Built the site, the booking flows, server-side pricing and the SEO setup.',
    stack: ['Next.js', 'React', 'TypeScript', 'MySQL', 'Server Actions', 'Google Maps'],
    features: [
      { icon: 'map', title: 'Booking with map and shift slots', text: 'Pick an address on the map, choose a shift and book in a few taps.' },
      { icon: 'calc', title: 'Prices worked out on the server', text: 'Pricing runs in server actions, so the browser can never change a price.' },
      { icon: 'search', title: 'Built for search', text: 'Page metadata, canonical links, share cards, structured data and a sitemap.' },
      { icon: 'user', title: 'Full customer account', text: 'Bookings, attendance, wallet, plans and referrals, same as the app.' },
    ],
    flow: ['Browser', 'Next.js server', 'Server actions', 'Broomees API', 'MySQL'],
    links: [{ kind: 'web', href: SITE, label: 'broomees.com', sub: 'Visit the site' }],
  },
]

export const moreProjects = [
  {
    name: 'Property Management System',
    date: 'Dec 2023 – Apr 2024',
    icon: 'building',
    text: 'Led a 50+ module Angular system for the Philippine government, with role-based access and data-driven views.',
    stack: ['Angular 15', 'TypeScript'],
  },
  {
    name: 'HR Information System',
    date: 'Aug – Nov 2024',
    icon: 'users',
    text: 'Backend for employee records, payroll, attendance and leave, with automated payroll jobs.',
    stack: ['NestJS', 'PostgreSQL'],
  },
  {
    name: 'Refund Calculator and Predictor',
    date: '2025',
    icon: 'receipt',
    text: 'Internal finance tools at Broomees that calculate refunds and predict them before the team reviews them.',
    stack: ['Node.js', 'MongoDB', 'OpenAI'],
  },
]

export const stack = [
  { layer: 'Interface', note: 'What people touch', items: ['React.js', 'React Native', 'Next.js', 'Angular', 'Redux', 'Tailwind CSS', 'Material UI', 'Bootstrap'] },
  { layer: 'Services', note: 'What answers them', items: ['Node.js', 'Express.js', 'NestJS', 'FastAPI', 'Socket.IO', 'Celery', 'REST APIs'] },
  { layer: 'Data', note: 'What remembers', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Pinecone'] },
  { layer: 'Intelligence', note: 'What decides', items: ['OpenAI', 'LangChain', 'LangGraph', 'Gemini', 'Pipecat'] },
  { layer: 'Languages', note: 'What I write in', items: ['TypeScript', 'JavaScript', 'Python', 'HTML', 'CSS'] },
]

export const education = [
  { school: 'Sharda University', detail: 'B.Tech, CGPA 7.8', place: 'Greater Noida', years: '2020 – 2024' },
  { school: 'R.L.J.D.M.C. D.A.V. Public School', detail: 'Class 10 (80%) and 12 (76%)', place: 'Raniganj, W.B.', years: '2018, 2020' },
]
