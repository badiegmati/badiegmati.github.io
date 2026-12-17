import { motion, useReducedMotion } from 'framer-motion'

/* ── NavLink desktop ── */
export default function NavLink({ item, isActive, onClick }) {
  const reduced = useReducedMotion()
  const Icon    = item.icon

  return (
    <motion.div
      whileHover={reduced ? {} : { y: -2 }}
      whileTap={{ y: 1 }}
      className="relative"
    >
      {/* Active glow — seulement si actif */}
      {isActive && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className={`absolute -inset-1 bg-gradient-to-br ${item.glow}
                      rounded-xl blur-md pointer-events-none`}
        />
      )}

      <a
        href={item.href}
        onClick={onClick}
        className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl
                    text-sm font-medium transition-all duration-300 group
                    ${isActive
                      ? 'bg-gray-800/90 border border-gray-700/60 backdrop-blur-sm'
                      : 'hover:bg-gray-800/50 border border-transparent'
                    }`}
      >
        <Icon
          size={16}
          className={`transition-colors duration-300
                      ${isActive ? item.color : 'text-gray-400 group-hover:text-gray-200'}`}
        />
        <span className={`transition-colors duration-300
                          ${isActive ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
          {item.label}
        </span>

        {isActive && (
          <motion.div
            layoutId="nav-underline"
            className="absolute -bottom-0.5 left-3 right-3 h-px
                       bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />
        )}
      </a>
    </motion.div>
  )
}
