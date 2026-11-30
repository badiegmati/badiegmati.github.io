import { AlertCircle } from 'lucide-react'

/* ─────────────────────── FormField ─────────────────────── */
export default function FormField({ icon: Icon, label, error, children }) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]">
          {label}
        </label>
      )}
      <div className="relative group/field">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none
                        group-focus-within/field:text-blue-400 text-gray-600
                        transition-colors duration-200">
          <Icon size={17} />
        </div>
        {children}
        <div className="absolute inset-0 rounded-xl border-2 border-blue-500/0
                        group-focus-within/field:border-blue-500/45
                        pointer-events-none transition-all duration-250" />
      </div>
      {error && (
        <p className="text-red-400 text-xs flex items-center gap-1.5">
          <AlertCircle size={11} /> {error}
        </p>
      )}
    </div>
  );
}
