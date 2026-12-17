import { BookOpen, Brain, Cpu, Database, Globe, GraduationCap, Wifi } from 'lucide-react'

export const LANGUAGES = [
  { name: 'Arabe',   flag: '🇹🇳', level: 'Langue maternelle', pct: 100,
    color: 'from-emerald-500 to-teal-500',  badge: 'Natif', badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
  { name: 'Français',flag: '🇫🇷', level: 'Intermédiaire',     pct: 55,
    color: 'from-blue-500 to-indigo-500',   badge: 'B1',    badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30'         },
  { name: 'Anglais', flag: '🇬🇧', level: 'Intermédiaire',     pct: 55,
    color: 'from-purple-500 to-pink-500',   badge: 'B1',    badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30'   },
]

export const EDUCATION = [
  { degree: 'Licence en Informatique',            school: 'ISIGK — Kairouan', period: 'Sept. 2023 – Juin 2026', mention: 'Mention Très Bien · 17/20',  color: 'from-blue-500 to-purple-600',  icon: GraduationCap, active: false  },
  { degree: 'Baccalauréat Sciences Informatiques', school: 'Lycée Bouargoub', period: 'Juin 2023',              mention: "Sciences de l'Informatique", color: 'from-purple-500 to-pink-500',  icon: BookOpen,      active: false },
]

export const INTERESTS = [
  { icon: Globe,    title: 'Développement Web & Mobile',      desc: 'Applications modernes Full-Stack avec Next.js, React, Flutter', color: 'from-blue-500/10 to-cyan-500/10',    accent: 'text-blue-400',   tags: ['Next.js','React','Flutter']       },
  { icon: Cpu,      title: 'IA Embarquée & Edge AI',          desc: 'Vision par ordinateur temps réel sur Raspberry Pi',            color: 'from-purple-500/10 to-pink-500/10',  accent: 'text-purple-400', tags: ['YOLOv8','TFLite','OpenCV']        },
  { icon: Brain,    title: 'IA & Machine Learning',           desc: 'Modèles prédictifs, vision par ordinateur, LLM et agents IA',                   color: 'from-pink-500/10 to-rose-500/10',    accent: 'text-pink-400',   tags: ['Python','NumPy','TensorFlow']     },
  { icon: Database, title: 'Architecture & Bases de Données', desc: 'Conception microservices, optimisation SQL/NoSQL',             color: 'from-amber-500/10 to-orange-500/10', accent: 'text-amber-400',  tags: ['PostgreSQL','MongoDB','Supabase'] },
  { icon: Wifi,     title: 'Internet des Objets (IoT)',       desc: 'Systèmes connectés, GPIO, capteurs et automatisation',         color: 'from-cyan-500/10 to-teal-500/10',    accent: 'text-cyan-400',   tags: ['RPi.GPIO','IoT','C++']            },
]

export const SOFT_SKILLS = [
  { label: 'Résolution de problèmes', icon: '🎯', desc: 'Analyse critique & solutions créatives',        color: 'from-yellow-500 to-orange-500', textColor: 'text-yellow-400',  borderColor: 'border-yellow-500/25' },
  { label: 'Autonomie & Rigueur',     icon: '⚡', desc: 'Travail indépendant avec précision technique', color: 'from-blue-500 to-cyan-500',     textColor: 'text-blue-400',    borderColor: 'border-blue-500/25'   },
  { label: 'Travail en équipe',       icon: '🤝', desc: 'Collaboration Agile & communication fluide',   color: 'from-emerald-500 to-teal-500',  textColor: 'text-emerald-400', borderColor: 'border-emerald-500/25'},
  { label: 'Communication',           icon: '💬', desc: 'Expression claire & présentations techniques', color: 'from-purple-500 to-pink-500',   textColor: 'text-purple-400',  borderColor: 'border-purple-500/25' },
]
