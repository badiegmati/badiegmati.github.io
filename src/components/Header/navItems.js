import { Briefcase, Code, Home, Mail, User } from 'lucide-react'

export const NAV_ITEMS = [
  { icon: Home,      label: 'Accueil',     href: '#home',     color: 'text-blue-400',    glow: 'from-blue-500/20 to-blue-600/10'     },
  { icon: User,      label: 'À propos',    href: '#about',    color: 'text-purple-400',  glow: 'from-purple-500/20 to-purple-600/10' },
  { icon: Code,      label: 'Compétences', href: '#skills',   color: 'text-cyan-400',    glow: 'from-cyan-500/20 to-cyan-600/10'     },
  { icon: Briefcase, label: 'Projets',     href: '#projects', color: 'text-emerald-400', glow: 'from-emerald-500/20 to-emerald-600/10'},
  { icon: Mail,      label: 'Contact',     href: '#contact',  color: 'text-pink-400',    glow: 'from-pink-500/20 to-pink-600/10'     },
]
