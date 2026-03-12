import { useState } from 'react'
import { motion } from 'framer-motion'
import { SlidersHorizontal, Star, DollarSign, MapPin } from 'lucide-react'
import VenueCard from '../components/VenueCard'

const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.4, ease: 'easeInOut' },
}

const mockVenues = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
    name: 'The Golden Terrace',
    rating: 4.8,
    location: 'Anna Nagar, Chennai',
    description: 'Elegant rooftop dining with panoramic city views and a curated multi-cuisine menu.',
    priceLevel: 'premium',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop',
    name: 'Spice Garden',
    rating: 4.5,
    location: 'T. Nagar, Chennai',
    description: 'Traditional South Indian flavors in a modern setting with private dining options.',
    priceLevel: 'medium',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop',
    name: 'Olive & Oak',
    rating: 4.7,
    location: 'Adyar, Chennai',
    description: 'Farm-to-table European cuisine with a warm, intimate ambiance perfect for couples.',
    priceLevel: 'premium',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop',
    name: 'Bamboo Bay',
    rating: 4.2,
    location: 'ECR, Chennai',
    description: 'Beachside casual dining with live music on weekends and a seafood-focused menu.',
    priceLevel: 'low',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=600&h=400&fit=crop',
    name: 'The Silk Pavilion',
    rating: 4.9,
    location: 'Nungambakkam, Chennai',
    description: 'Luxurious banquet hall with state-of-the-art facilities for grand celebrations.',
    priceLevel: 'premium',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&h=400&fit=crop',
    name: 'Cloud Nine Cafe',
    rating: 4.3,
    location: 'Velachery, Chennai',
    description: 'Cozy cafe with artisan coffee, pastries, and a charming courtyard garden.',
    priceLevel: 'low',
  },
]

const selectClass =
  'px-3 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] text-sm text-fog focus:outline-none focus:ring-2 focus:ring-coral/30'

export default function Results() {
  const [ratingFilter, setRatingFilter] = useState('')
  const [budgetFilter, setBudgetFilter] = useState('')

  const filtered = mockVenues.filter((v) => {
    if (ratingFilter && v.rating < parseFloat(ratingFilter)) return false
    if (budgetFilter && v.priceLevel !== budgetFilter) return false
    return true
  })

  return (
    <motion.div {...pageTransition}>
      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="orb-1 absolute top-[20%] left-[-5%] w-[350px] h-[350px] bg-coral/[0.05] rounded-full blur-[120px]" />
        <div className="orb-2 absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] bg-amber/[0.04] rounded-full blur-[130px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-28">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl font-bold text-snow"
          >
            Recommended Venues
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-fog"
          >
            AI-curated venues matching your preferences.
          </motion.p>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap items-center gap-3 mb-8 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm"
        >
          <SlidersHorizontal className="w-4 h-4 text-slate" />
          <span className="text-sm font-medium text-fog mr-2">Filters:</span>

          <div className="flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-amber" />
            <select value={ratingFilter} onChange={(e) => setRatingFilter(e.target.value)} className={selectClass}>
              <option value="">All Ratings</option>
              <option value="4">4+ Stars</option>
              <option value="4.5">4.5+ Stars</option>
              <option value="4.8">4.8+ Stars</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-coral-light" />
            <select value={budgetFilter} onChange={(e) => setBudgetFilter(e.target.value)} className={selectClass}>
              <option value="">All Budgets</option>
              <option value="low">Budget Friendly</option>
              <option value="medium">Mid Range</option>
              <option value="premium">Premium</option>
            </select>
          </div>

          {(ratingFilter || budgetFilter) && (
            <button
              onClick={() => { setRatingFilter(''); setBudgetFilter('') }}
              className="px-3 py-1.5 rounded-lg text-sm text-slate hover:text-fog bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] transition-all duration-300 cursor-pointer"
            >
              Reset
            </button>
          )}
        </motion.div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((venue, i) => (
              <VenueCard key={venue.id} venue={venue} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <MapPin className="w-12 h-12 text-slate/30 mx-auto mb-4" />
            <p className="text-lg font-medium text-snow">No venues match your filters</p>
            <p className="text-sm text-fog mt-1">Try adjusting your filters to see more results.</p>
          </div>
        )}
      </div>
    </motion.div>
  )
}
