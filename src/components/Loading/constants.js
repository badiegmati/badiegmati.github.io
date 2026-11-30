import { Code2, Cpu, Sparkles, Zap } from 'lucide-react'

export const STEPS = [
  { label: 'System initialization…', icon: Cpu,      color: '#3b82f6', pct: 22  },
  { label: 'Loading stack…',         icon: Code2,    color: '#8b5cf6', pct: 48  },
  { label: 'AI optimization…',       icon: Sparkles, color: '#06b6d4', pct: 76  },
  { label: 'System ready!',          icon: Zap,      color: '#10b981', pct: 100 },
]

export const TECH_PILLS = [
  { label: 'React',         color: '#60a5fa' },
  { label: 'Next.js',       color: '#a78bfa' },
  { label: 'Python',        color: '#fbbf24' },
  { label: 'Edge AI',       color: '#34d399' },
  { label: 'Flutter',       color: '#22d3ee' },
  { label: 'Framer Motion', color: '#f472b6' },
]
