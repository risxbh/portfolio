import type { IconType } from 'react-icons'
import {
  LuAudioWaveform, LuBell, LuBot, LuBrainCircuit, LuBuilding2, LuCalculator, LuCalendarClock, LuLayoutDashboard,
  LuListChecks, LuMap, LuMegaphone, LuMessagesSquare, LuPhoneCall, LuRadio, LuReceipt, LuSearch, LuSend, LuServer,
  LuShieldCheck, LuSmartphone, LuTimer, LuUserRound, LuUsers, LuWallet, LuZap, LuCode, LuDatabase, LuSparkles,
  LuLayers, LuWorkflow, LuBellRing, LuPuzzle, LuGlobe,
} from 'react-icons/lu'
import {
  SiReact, SiNodedotjs, SiMongodb, SiPostgresql, SiMysql, SiTypescript, SiJavascript, SiNextdotjs, SiNestjs,
  SiExpress, SiAngular, SiRedux, SiTailwindcss, SiMui, SiBootstrap, SiHtml5, SiCss, SiLangchain, SiPython,
  SiFastapi, SiRedis, SiCelery, SiSocketdotio, SiWhatsapp, SiGooglegemini, SiGooglemaps,
} from 'react-icons/si'
import { TbBrandOpenai } from 'react-icons/tb'

export const ui: Record<string, IconType> = {
  server: LuServer, radio: LuRadio, bot: LuBot, smartphone: LuSmartphone, messages: LuMessagesSquare,
  shield: LuShieldCheck, megaphone: LuMegaphone, map: LuMap, calendar: LuCalendarClock, phone: LuPhoneCall,
  wave: LuAudioWaveform, brain: LuBrainCircuit, timer: LuTimer, send: LuSend, list: LuListChecks, users: LuUsers,
  wallet: LuWallet, bell: LuBell, zap: LuZap, dashboard: LuLayoutDashboard, calc: LuCalculator, search: LuSearch,
  user: LuUserRound, building: LuBuilding2, receipt: LuReceipt,
}

type Tech = { icon: IconType; color: string }

const T: Record<string, Tech> = {
  'React.js': { icon: SiReact, color: '#149eca' },
  React: { icon: SiReact, color: '#149eca' },
  'React Native': { icon: SiReact, color: '#149eca' },
  'Next.js': { icon: SiNextdotjs, color: '#0f1a2e' },
  Angular: { icon: SiAngular, color: '#dd0031' },
  'Angular 15': { icon: SiAngular, color: '#dd0031' },
  Redux: { icon: SiRedux, color: '#764abc' },
  'Redux store': { icon: SiRedux, color: '#764abc' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#06b6d4' },
  'Material UI': { icon: SiMui, color: '#007fff' },
  Bootstrap: { icon: SiBootstrap, color: '#7952b3' },
  'Node.js': { icon: SiNodedotjs, color: '#5fa04e' },
  'Express.js': { icon: SiExpress, color: '#0f1a2e' },
  'Express API': { icon: SiExpress, color: '#0f1a2e' },
  NestJS: { icon: SiNestjs, color: '#e0234e' },
  FastAPI: { icon: SiFastapi, color: '#009688' },
  'Socket.IO': { icon: SiSocketdotio, color: '#0f1a2e' },
  WebSockets: { icon: LuRadio, color: '#2b44ff' },
  Celery: { icon: SiCelery, color: '#37814a' },
  'Celery queue': { icon: SiCelery, color: '#37814a' },
  'REST APIs': { icon: LuWorkflow, color: '#2b44ff' },
  MongoDB: { icon: SiMongodb, color: '#47a248' },
  PostgreSQL: { icon: SiPostgresql, color: '#4169e1' },
  MySQL: { icon: SiMysql, color: '#00758f' },
  Redis: { icon: SiRedis, color: '#dc382d' },
  Pinecone: { icon: LuDatabase, color: '#0f1a2e' },
  OpenAI: { icon: TbBrandOpenai, color: '#0f1a2e' },
  LangChain: { icon: SiLangchain, color: '#1c3c3c' },
  LangGraph: { icon: SiLangchain, color: '#1c3c3c' },
  Gemini: { icon: SiGooglegemini, color: '#8e75b2' },
  Pipecat: { icon: LuAudioWaveform, color: '#e0336f' },
  'Sarvam TTS': { icon: LuAudioWaveform, color: '#e0336f' },
  'Sarvam voice': { icon: LuAudioWaveform, color: '#e0336f' },
  TypeScript: { icon: SiTypescript, color: '#3178c6' },
  JavaScript: { icon: SiJavascript, color: '#e8c600' },
  Python: { icon: SiPython, color: '#3776ab' },
  HTML: { icon: SiHtml5, color: '#e34f26' },
  CSS: { icon: SiCss, color: '#663399' },
  'WhatsApp API': { icon: SiWhatsapp, color: '#25d366' },
  WhatsApp: { icon: SiWhatsapp, color: '#25d366' },
  'WhatsApp / app': { icon: SiWhatsapp, color: '#25d366' },
  'Google Maps': { icon: SiGooglemaps, color: '#ea4335' },
  'Push notifications': { icon: LuBellRing, color: '#f07a1a' },
  'Push + live status': { icon: LuBellRing, color: '#f07a1a' },
  'Server Actions': { icon: LuServer, color: '#0f1a2e' },
  Telephony: { icon: LuPhoneCall, color: '#e0336f' },
  Booking: { icon: LuCalendarClock, color: '#f2a516' },
  'Nearest worker': { icon: LuMap, color: '#ea4335' },
  'Worker match': { icon: LuUsers, color: '#f07a1a' },
  'Admin dashboard': { icon: LuLayoutDashboard, color: '#5b45f0' },
  'Agent inbox': { icon: LuMessagesSquare, color: '#5b45f0' },
  'WebSocket updates': { icon: LuRadio, color: '#2b44ff' },
  'Node.js + MySQL': { icon: SiNodedotjs, color: '#5fa04e' },
  Browser: { icon: LuGlobe, color: '#0f9b8e' },
  'Next.js server': { icon: SiNextdotjs, color: '#0f1a2e' },
  'Broomees API': { icon: LuServer, color: '#0f9b8e' },
  'Voice detection': { icon: LuAudioWaveform, color: '#e0336f' },
}

const fallback: Tech = { icon: LuPuzzle, color: '#56627a' }

export const tech = (name: string): Tech => T[name] ?? fallback

export { LuCode, LuSparkles, LuLayers }
