import { motion } from 'framer-motion'
import { Star, MapPin } from 'lucide-react'

export default function VenueCard({ venue, index = 0 }) {
  const { image, name, rating, location, description, priceLevel } = venue

  const priceTags = {
    low: { label: 'Budget', color: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20' },
    medium: { label: 'Mid Range', color: 'bg-amber/15 text-amber-light border-amber/20' },
    premium: { label: 'Premium', color: 'bg-coral/15 text-coral-light border-coral/20' },
  }

  const price = priceTags[priceLevel] || priceTags.medium

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -5 }}
      className="group relative rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden backdrop-blur-sm cursor-pointer glow-border hover:border-coral/20 transition-all duration-500"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />
        <div className="absolute top-3 right-3">
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium border backdrop-blur-md ${price.color}`}>
            {price.label}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-base font-semibold text-snow">{name}</h3>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-amber text-amber" />
            <span className="text-sm font-medium text-amber-light">{rating}</span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-slate mb-3">
          <MapPin className="w-3.5 h-3.5" />
          <span className="text-xs">{location}</span>
        </div>

        <p className="text-sm text-fog/70 leading-relaxed mb-4 line-clamp-2">{description}</p>

        <div className="flex gap-2">
          <button className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-fog text-sm font-medium hover:bg-white/[0.1] hover:text-snow transition-all duration-300 cursor-pointer">
            View Details
          </button>
          <button className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-coral to-amber text-white text-sm font-medium shadow-lg shadow-coral/15 hover:shadow-coral/30 transition-all duration-300 cursor-pointer">
            Select Venue
          </button>
        </div>
      </div>
    </motion.div>
  )
}
