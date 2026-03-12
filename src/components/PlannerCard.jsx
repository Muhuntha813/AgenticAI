import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function PlannerCard({ icon: Icon, title, description, to }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      <Link
        to={to}
        className="group block relative p-7 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-coral/30 backdrop-blur-sm transition-all duration-500 overflow-hidden glow-border"
      >
        {/* Hover glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-coral/5 to-amber/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

        <div className="relative z-10">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-coral/15 to-amber/15 flex items-center justify-center mb-5 group-hover:from-coral/25 group-hover:to-amber/25 transition-all duration-500">
            <Icon className="w-6 h-6 text-coral-light" />
          </div>
          <h3 className="text-lg font-semibold text-snow mb-2">{title}</h3>
          <p className="text-sm text-fog leading-relaxed">{description}</p>
          <div className="mt-5 flex items-center gap-2 text-sm font-medium text-coral-light group-hover:text-amber-light group-hover:gap-3 transition-all duration-500">
            Explore
            <span className="text-base">→</span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
