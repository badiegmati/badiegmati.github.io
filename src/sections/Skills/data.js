import { Brain, Code, Cpu, Database, Layers, Server, Settings, Smartphone } from 'lucide-react'
import { SiCss3, SiDart, SiDocker, SiExpress, SiFastapi, SiFirebase, SiHtml5, SiJavascript, SiMongodb, SiMysql, SiNextdotjs, SiNumpy, SiOracle, SiPhp, SiReact, SiRender, SiScikitlearn, SiSpringboot, SiSqlite, SiSupabase, SiTailwindcss, SiTypescript, SiVercel, SiVuedotjs } from 'react-icons/si'
import { FaGitAlt, FaGithub, FaNodeJs, FaReact, FaTools } from 'react-icons/fa'
import { BiLogoPostgresql } from 'react-icons/bi'
import { TbApi } from 'react-icons/tb'
import { AgileWrap, CppIcon, FlutterIcon, IoTWrap, JWTWrap, JavaIcon, LinuxIcon, MediaWrap, OpenCVWrap, PythonIcon, RpiIcon, TFLiteWrap, UARTWrap, VscodeIcon, YOLOWrap } from './icons'

/* ═══════════════════════════════════════════════════════════
   FILTER BAR — Spring pill animation
═══════════════════════════════════════════════════════════ */
export const FILTERS = [
  { id: "all",      label: "Tout",      icon: Layers,     col: "text-white"        },
  { id: "lang",     label: "Langages",  icon: Code,       col: "text-blue-400"     },
  { id: "frontend", label: "Frontend",  icon: Smartphone, col: "text-cyan-400"     },
  { id: "backend",  label: "Backend",   icon: Server,     col: "text-emerald-400"  },
  { id: "embedded", label: "Embarqué",  icon: Cpu,        col: "text-orange-400"   },
  { id: "ai",       label: "IA / ML",   icon: Brain,      col: "text-violet-400"   },
  { id: "db",       label: "Databases", icon: Database,   col: "text-sky-400"      },
  { id: "tools",    label: "DevOps",    icon: Settings,   col: "text-yellow-400"   },
]

export const CATEGORIES = [
  {
    id: "lang", title: "Langages de Programmation",
    icon: Code, color: "text-blue-400",
    accentGradient: "from-blue-500 via-indigo-500 to-cyan-400",
    skills: [
      { icon: JavaIcon,     label: "Java",       color: "text-red-400"    },
      { icon: PythonIcon,   label: "Python",     color: "text-yellow-400" },
      { icon: SiJavascript, label: "JavaScript", color: "text-yellow-400" },
      { icon: SiTypescript, label: "TypeScript", color: "text-blue-400"   },
      { icon: SiPhp,        label: "PHP",        color: "text-purple-400" },
      { icon: SiDart,       label: "Dart",       color: "text-cyan-400"   },
      { icon: CppIcon,      label: "C / C++",    color: "text-blue-500"   },
    ],
  },
  {
    id: "frontend", title: "Frontend & Mobile",
    icon: Smartphone, color: "text-cyan-400",
    accentGradient: "from-cyan-400 via-teal-400 to-blue-500",
    skills: [
      { icon: SiReact,       label: "React",     color: "text-cyan-400"   },
      { icon: SiNextdotjs,   label: "Next.js",   color: "text-white"      },
      { icon: SiTailwindcss, label: "Tailwind",  color: "text-cyan-400"   },
      { icon: SiVuedotjs,    label: "Vue.js",    color: "text-green-400"  },
      { icon: FaReact,       label: "RN",        color: "text-blue-400"   },
      { icon: FlutterIcon,   label: "Flutter",   color: "text-blue-300"   },
      { icon: SiHtml5,       label: "HTML5",     color: "text-orange-500" },
      { icon: SiCss3,        label: "CSS3",      color: "text-blue-500"   },
    ],
  },
  {
    id: "backend", title: "Backend & API",
    icon: Server, color: "text-emerald-400",
    accentGradient: "from-emerald-400 via-green-400 to-teal-400",
    skills: [
      { icon: FaNodeJs,     label: "Node.js",  color: "text-green-500"  },
      { icon: SiExpress,    label: "Express",  color: "text-gray-300"   },
      { icon: SiSpringboot, label: "Spring",   color: "text-green-400"  },
      { icon: SiFastapi,    label: "FastAPI",  color: "text-teal-400"   },
      { icon: TbApi,        label: "REST API", color: "text-gray-300"   },
      { icon: JWTWrap,      label: "JWT",      color: "text-rose-400"   },
    ],
  },
  {
    id: "embedded", title: "Embarqué & IoT",
    icon: Cpu, color: "text-orange-400",
    accentGradient: "from-orange-400 via-amber-400 to-yellow-400",
    skills: [
      { icon: RpiIcon,  label: "Raspberry Pi", color: "text-red-400"   },
      { icon: UARTWrap, label: "UART/PPP",     color: "text-amber-400" },
      { icon: IoTWrap,  label: "GSM/GPRS",     color: "text-cyan-300"  },
    ],
  },
  {
    id: "ai", title: "Intelligence Artificielle & ML",
    icon: Brain, color: "text-violet-400",
    accentGradient: "from-violet-500 via-purple-400 to-fuchsia-500",
    skills: [
      { icon: YOLOWrap,    label: "YOLOv8",   color: "text-orange-400" },
      { icon: OpenCVWrap,  label: "OpenCV",   color: "text-green-400"  },
      { icon: TFLiteWrap,  label: "TFLite",   color: "text-amber-400"  },
      { icon: SiNumpy,     label: "NumPy",    color: "text-blue-400"   },
      { icon: SiScikitlearn, label: "scikit-learn", color: "text-orange-400" },
      { icon: Brain,      label: "XGBoost",  color: "text-emerald-400" },
      { icon: MediaWrap,   label: "MediaPipe",color: "text-teal-400"   },
    ],
  },
  {
    id: "db", title: "Bases de Données",
    icon: Database, color: "text-sky-400",
    accentGradient: "from-sky-400 via-blue-400 to-indigo-500",
    skills: [
      { icon: BiLogoPostgresql, label: "PostgreSQL", color: "text-blue-400"   },
      { icon: SiMongodb,        label: "MongoDB",    color: "text-green-500"  },
      { icon: SiMysql,          label: "MySQL",      color: "text-blue-400"   },
      { icon: SiSqlite,         label: "SQLite",     color: "text-blue-300"   },
      { icon: SiFirebase,       label: "Firebase",   color: "text-yellow-500" },
      { icon: SiSupabase,       label: "Supabase",   color: "text-green-400"  },
      { icon: SiOracle,         label: "Oracle",     color: "text-red-500"    },
    ],
  },
  {
    id: "tools", title: "DevOps & Outils",
    icon: FaTools, color: "text-yellow-400",
    accentGradient: "from-yellow-400 via-amber-400 to-orange-400",
    skills: [
      { icon: FaGitAlt,  label: "Git",       color: "text-orange-500" },
      { icon: FaGithub,  label: "GitHub",    color: "text-gray-300"   },
      { icon: SiDocker,  label: "Docker",    color: "text-blue-400"   },
      { icon: SiVercel,  label: "Vercel",    color: "text-white"      },
      { icon: SiRender,  label: "Render",    color: "text-violet-400" },
      { icon: LinuxIcon, label: "Linux",     color: "text-yellow-400" },
      { icon: VscodeIcon,label: "VS Code",   color: "text-blue-400"   },
      { icon: AgileWrap, label: "Agile",     color: "text-purple-400" },
    ],
  },
]
