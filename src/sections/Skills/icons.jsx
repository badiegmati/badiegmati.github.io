import { SiOpencv, SiRaspberrypi } from 'react-icons/si'
import cppImg from '../../assets/icons/cpp.png'
import flutterImg from '../../assets/icons/flutter.png'
import javaImg from '../../assets/icons/java.png'
import linuxImg from '../../assets/icons/linux.png'
import pythonImg from '../../assets/icons/python.png'
import vscodeImg from '../../assets/icons/vscode.png'

/* ═══════════════════════════════════════════════════════════
   SVG ICONS
═══════════════════════════════════════════════════════════ */
export const YOLOv8Icon = ({ className = "" }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none">
    <rect width="48" height="48" rx="10" fill="#FF6B35" fillOpacity=".15"/>
    <rect x="6" y="10" width="36" height="28" rx="3" stroke="#FF6B35" strokeWidth="2" fill="none"/>
    <path d="M6 18V10H14M34 10H42V18M6 30V38H14M34 38H42V30"
      stroke="#FF6B35" strokeWidth="2.5" strokeLinecap="round"/>
    <text x="24" y="22" textAnchor="middle" fontSize="7" fontWeight="800"
      fill="#FF6B35" fontFamily="monospace">YOLO</text>
    <text x="24" y="33" textAnchor="middle" fontSize="8" fontWeight="900"
      fill="#FF8C55" fontFamily="monospace">v8</text>
  </svg>
)

export const TFLiteIcon = ({ className = "" }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none">
    <rect width="48" height="48" rx="10" fill="#FF6F00" fillOpacity=".15"/>
    <polygon points="24,5 40,14 40,32 24,41 8,32 8,14"
      stroke="#FF6F00" strokeWidth="2" fill="#FF6F00" fillOpacity=".07"/>
    <path d="M26 11L18 26H23L20 38L30 21H25Z" fill="#FF6F00"/>
    <text x="14" y="46" fontSize="6" fontWeight="800"
      fill="#FF6F00" fontFamily="monospace">TFLite</text>
  </svg>
)

export const IoTIcon = ({ className = "" }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none">
    <rect width="48" height="48" rx="10" fill="#00BCD4" fillOpacity=".12"/>
    <rect x="10" y="15" width="28" height="18" rx="3"
      stroke="#00BCD4" strokeWidth="1.8" fill="#00BCD4" fillOpacity=".07"/>
    <rect x="18" y="21" width="12" height="7" rx="2"
      stroke="#00BCD4" strokeWidth="1.4" fill="#00BCD4" fillOpacity=".18"/>
    {[14,19,24,29,34].map(x => (
      <g key={x}>
        <line x1={x} y1="15" x2={x} y2="9"  stroke="#00BCD4" strokeWidth="1.8" strokeLinecap="round"/>
        <line x1={x} y1="33" x2={x} y2="39" stroke="#00BCD4" strokeWidth="1.8" strokeLinecap="round"/>
      </g>
    ))}
  </svg>
)

export const MediaPipeIcon = ({ className = "" }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none">
    <rect width="48" height="48" rx="10" fill="#00BFA5" fillOpacity=".15"/>
    <circle cx="24" cy="24" r="10" stroke="#00BFA5" strokeWidth="1.8" fill="none"/>
    {[[24,14],[24,34],[14,24],[34,24],[17,17],[31,17],[17,31],[31,31]].map(([cx,cy],i) => (
      <circle key={i} cx={cx} cy={cy} r={i<4?2.5:2}
        fill="#00BFA5" opacity={i<4?1:.7}/>
    ))}
    <circle cx="24" cy="24" r="3" fill="#00BFA5" opacity=".4"/>
  </svg>
)

export const UARTIcon = ({ className = "" }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none">
    <rect width="48" height="48" rx="10" fill="#F59E0B" fillOpacity=".12"/>
    <rect x="4"  y="20" width="9" height="8" rx="2"
      stroke="#F59E0B" strokeWidth="1.8" fill="#F59E0B" fillOpacity=".1"/>
    <rect x="35" y="20" width="9" height="8" rx="2"
      stroke="#F59E0B" strokeWidth="1.8" fill="#F59E0B" fillOpacity=".1"/>
    <path d="M13 22H20M13 26H20M28 22H35M28 26H35"
      stroke="#F59E0B" strokeWidth="1.4" strokeLinecap="round"/>
    <rect x="20" y="18" width="8" height="12" rx="2"
      stroke="#F59E0B" strokeWidth="1.4" fill="#F59E0B" fillOpacity=".07"/>
    <text x="24" y="44" textAnchor="middle" fontSize="5" fontWeight="800"
      fill="#F59E0B" fontFamily="monospace">UART</text>
  </svg>
)

export const JWTIcon = ({ className = "" }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none">
    <rect width="48" height="48" rx="10" fill="#E11D48" fillOpacity=".12"/>
    <path d="M24 5L38 13.5V31.5L24 40L10 31.5V13.5Z"
      stroke="#E11D48" strokeWidth="1.8" fill="none"/>
    <circle cx="24" cy="23" r="5"
      fill="#E11D48" fillOpacity=".2" stroke="#E11D48" strokeWidth="1.4"/>
    <text x="24" y="26" textAnchor="middle" fontSize="5" fontWeight="900"
      fill="#E11D48" fontFamily="monospace">JWT</text>
  </svg>
)

export const AgileIcon = ({ className = "" }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none">
    <rect width="48" height="48" rx="10" fill="#8B5CF6" fillOpacity=".12"/>
    <circle cx="24" cy="24" r="13"
      stroke="#8B5CF6" strokeWidth="1.5" fill="none" strokeDasharray="4 3"/>
    <path d="M24 11A13 13 0 0 1 37 24"
      stroke="#8B5CF6" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <path d="M34 21L37 24L34 27"
      stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <text x="24" y="26" textAnchor="middle" fontSize="4.5" fontWeight="800"
      fill="#8B5CF6" fontFamily="monospace">AGILE</text>
  </svg>
)

/* ═══════════════════════════════════════════════════════════
   STABLE ICONS
   ⚠ Fix : les icônes basées sur <img> acceptent désormais la prop
   className (avant : ignorée, taille figée à 20px au lieu de 18px
   comme toutes les autres icônes de la grille).
═══════════════════════════════════════════════════════════ */
export const JavaIcon    = ({ className = "w-5 h-5" }) => <img src={javaImg}    alt="Java"    className={`${className} object-contain`} loading="lazy" decoding="async"/>

export const PythonIcon  = ({ className = "w-5 h-5" }) => <img src={pythonImg}  alt="Python"  className={`${className} object-contain`} loading="lazy" decoding="async"/>

export const CppIcon     = ({ className = "w-5 h-5" }) => <img src={cppImg}     alt="C/C++"   className={`${className} object-contain`} loading="lazy" decoding="async"/>

export const FlutterIcon = ({ className = "w-5 h-5" }) => <img src={flutterImg} alt="Flutter" className={`${className} object-contain`} loading="lazy" decoding="async"/>

export const LinuxIcon   = ({ className = "w-5 h-5" }) => <img src={linuxImg}   alt="Linux"   className={`${className} rounded object-contain`} loading="lazy" decoding="async"/>

export const VscodeIcon  = ({ className = "w-5 h-5" }) => <img src={vscodeImg}  alt="VS Code" className={`${className} rounded object-contain`} loading="lazy" decoding="async"/>

export const RpiIcon     = ({ className }) => <SiRaspberrypi className={className}/>

export const UARTWrap    = ({ className }) => <UARTIcon   className={className}/>

export const IoTWrap     = ({ className }) => <IoTIcon    className={className}/>

export const YOLOWrap    = ({ className }) => <YOLOv8Icon className={className}/>

export const OpenCVWrap  = ({ className }) => <SiOpencv   className={className}/>

export const TFLiteWrap  = ({ className }) => <TFLiteIcon className={className}/>

export const MediaWrap   = ({ className }) => <MediaPipeIcon className={className}/>

export const JWTWrap     = ({ className }) => <JWTIcon    className={className}/>

export const AgileWrap   = ({ className }) => <AgileIcon  className={className}/>
