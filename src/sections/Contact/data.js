import { Mail, MapPin, Phone } from 'lucide-react'

export const CONTACT_INFO = [
  {
    id: 'email', icon: Mail, title: 'Email',
    value: 'badiegmati11@gmail.com', href: 'mailto:badiegmati11@gmail.com',
    gradient: 'from-blue-500 to-cyan-500', gradientRaw: '#3b82f6,#06b6d4',
    border: 'hover:border-blue-500/50', glow: 'from-blue-500/20 to-cyan-500/20',
    desc: 'Réponse sous 24h', color: 'text-blue-400',
  },
  {
    id: 'phone', icon: Phone, title: 'Téléphone',
    value: '+216 58 294 838', href: 'tel:+21658294838',
    gradient: 'from-emerald-500 to-teal-500', gradientRaw: '#10b981,#14b8a6',
    border: 'hover:border-emerald-500/50', glow: 'from-emerald-500/20 to-teal-500/20',
    desc: 'Disponible 9h – 18h', color: 'text-emerald-400',
  },
  {
    id: 'location', icon: MapPin, title: 'Localisation',
    value: 'Bouargoub, Nabeul, Tunisie', href: null,
    gradient: 'from-purple-500 to-pink-500', gradientRaw: '#a855f7,#ec4899',
    border: 'hover:border-purple-500/50', glow: 'from-purple-500/20 to-pink-500/20',
    desc: 'Ouvert au télétravail', color: 'text-purple-400',
  },
];

export const AVAILABILITY = [
  {
    day: 'Lun – Ven', time: '9h – 18h', status: 'Disponible',
    cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25', dot: 'bg-emerald-400',
  },
  {
    day: 'Samedi', time: '10h – 14h', status: 'Sur rendez-vous',
    cls: 'bg-blue-500/15 text-blue-400 border-blue-500/25', dot: 'bg-blue-400',
  },
  {
    day: 'Dimanche', time: 'Repos', status: 'Non disponible',
    cls: 'bg-gray-500/15 text-gray-400 border-gray-500/25', dot: 'bg-gray-500',
  },
];
