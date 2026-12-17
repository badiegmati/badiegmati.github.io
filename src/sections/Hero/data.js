import { Code2, Cpu, Github, Layers, Linkedin, Mail, MapPin, Phone, Terminal } from 'lucide-react'

/* ═══════════════════════════════════════════════
   CV URL — Vite public/ folder
═══════════════════════════════════════════════ */
export const CV_URL = `${import.meta.env.BASE_URL}pdf/CV_Badie_Gmati_FR.pdf`

export const FLOATING_BADGES = [
  {
    icon: Code2, label: 'Full-Stack',
    cls: 'h-badge-a',
    style: { top: '16%', left: '3%' },
    border: 'rgba(59,130,246,.28)', bg: 'rgba(59,130,246,.1)', color: '#60a5fa',
  },
  {
    icon: Cpu, label: 'IA & ML',
    cls: 'h-badge-b',
    style: { top: '58%', left: '2%' },
    border: 'rgba(139,92,246,.28)', bg: 'rgba(139,92,246,.1)', color: '#a78bfa',
  },
  {
    icon: Terminal, label: 'DevOps',
    cls: 'h-badge-c',
    style: { top: '16%', right: '3%' },
    border: 'rgba(6,182,212,.28)', bg: 'rgba(6,182,212,.1)', color: '#22d3ee',
  },
  {
    icon: Layers, label: 'Microservices',
    cls: 'h-badge-d',
    style: { top: '58%', right: '2%' },
    border: 'rgba(16,185,129,.28)', bg: 'rgba(16,185,129,.1)', color: '#34d399',
  },
]

export const SOCIAL_LINKS = [
  { href: 'https://github.com/badiegmati',                      icon: Github,   label: 'GitHub',   hoverColor: 'var(--n-f1f5f9)' },
  { href: 'https://www.linkedin.com/in/badie-gmati/', icon: Linkedin, label: 'LinkedIn', hoverColor: '#60a5fa' },
  { href: 'mailto:badiegmati11@gmail.com',                      icon: Mail,     label: 'Email',    hoverColor: '#34d399' },
]

export const ROLES = [
  'Développeur Full-Stack',
  'Développeur IA & Machine Learning',
  'Architecte Microservices',
  'IA, ML & Vision par ordinateur',
]

export const INFO_PILLS = [
  { icon: MapPin, text: 'Bouargoub, Nabeul, Tunisie', color: '#f87171' },
  { icon: Mail,   text: 'badiegmati11@gmail.com',     color: '#60a5fa' },
  { icon: Phone,  text: '+216 58 294 838',            color: '#4ade80' },
]
