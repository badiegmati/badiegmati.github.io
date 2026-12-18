import { Code, Cpu, Github, Globe, Layers, Linkedin, Mail } from 'lucide-react'

export const SOCIAL = [
  {
    icon: Github, href: 'https://github.com/badiegmati',
    label: 'GitHub', tip: 'Voir mes projets',
    color: 'hover:text-white',
    glow: 'from-gray-600/30 to-gray-800/30',
  },
  {
    icon: Linkedin, href: 'https://www.linkedin.com/in/badie-gmati/',
    label: 'LinkedIn', tip: 'Connectons-nous',
    color: 'hover:text-blue-400',
    glow: 'from-blue-600/20 to-blue-800/20',
  },
  {
    icon: Mail, href: 'mailto:badiegmati11@gmail.com',
    label: 'Email', tip: 'Envoyer un email',
    color: 'hover:text-emerald-400',
    glow: 'from-emerald-600/20 to-emerald-800/20',
  },
];

export const NAV_LINKS = [
  { label: 'Accueil',     href: '#home'     },
  { label: 'À propos',    href: '#about'    },
  { label: 'Compétences', href: '#skills'   },
  { label: 'Projets',     href: '#projects' },
  { label: 'Contact',     href: '#contact'  },
];

export const STATS = [
  {
    icon: Code,   value: '46+',     label: 'Technologies',
    color: 'text-blue-400',
    grad: 'from-blue-400 to-cyan-400',
    gradientRaw: "#60a5fa, #22d3ee, #3b82f6",
  },
  {
    icon: Globe,  value: '10+',      label: 'Projets',
    color: 'text-purple-400',
    grad: 'from-purple-400 to-pink-400',
    gradRaw: '#c084fc,#f472b6',
  },
  {
    icon: Cpu,    value: 'IA & ML', label: 'Spécialité',
    color: 'text-violet-400',
    grad: 'from-violet-400 to-indigo-400',
    gradRaw: '#a78bfa,#818cf8',
  },
  {
    icon: Layers, value: 'Full-Stack', label: 'Expertise',
    color: 'text-emerald-400',
    grad: 'from-emerald-400 to-cyan-400',
    gradRaw: '#34d399,#22d3ee',
  },
];
