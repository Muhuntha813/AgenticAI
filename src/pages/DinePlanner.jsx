import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { UtensilsCrossed, MapPin, Star, Users, Leaf, DollarSign, Armchair, CalendarDays, MessageSquare, Loader2 } from 'lucide-react'

const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.4, ease: 'easeInOut' },
}

const inputClass =
  'w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-snow text-sm focus:outline-none focus:ring-2 focus:ring-coral/30 focus:border-coral/30 transition-all duration-300 placeholder:text-slate'

const labelClass = 'flex items-center gap-2 text-sm font-medium text-fog mb-1.5'

export default function DinePlanner() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    people: '',
    location: '',
    rating: '',
    mealType: '',
    budget: '',
    seating: '',
    date: '',
    preferences: '',
  })

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => navigate('/results'), 1800)
  }

  return (
    <motion.div {...pageTransition}>
      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="orb-1 absolute top-[10%] right-[-5%] w-[400px] h-[400px] bg-coral/[0.06] rounded-full blur-[120px]" />
        <div className="orb-2 absolute bottom-[10%] left-[-8%] w-[500px] h-[500px] bg-amber/[0.04] rounded-full blur-[140px]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-28">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-coral/15 to-amber/15 border border-coral/20 flex items-center justify-center mx-auto mb-5"
          >
            <UtensilsCrossed className="w-7 h-7 text-coral-light" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl sm:text-4xl font-bold text-snow"
          >
            Dine Planner
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-2 text-fog"
          >
            Tell us your preferences and we'll find the perfect restaurant.
          </motion.p>
        </div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          onSubmit={handleSubmit}
          className="relative rounded-3xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm p-6 sm:p-8 space-y-6 glow-border"
        >
          {/* Loading overlay */}
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-midnight/80 backdrop-blur-md rounded-3xl flex flex-col items-center justify-center z-10"
            >
              <Loader2 className="w-10 h-10 text-coral animate-spin" />
              <p className="mt-4 text-sm font-medium text-fog">Finding the best restaurants…</p>
            </motion.div>
          )}

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>
                <Users className="w-4 h-4 text-coral-light" />
                Number of People
              </label>
              <select value={form.people} onChange={update('people')} className={inputClass} required>
                <option value="">Select</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? 'person' : 'people'}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>
                <MapPin className="w-4 h-4 text-coral-light" />
                Location
              </label>
              <input type="text" placeholder="e.g. Chennai" value={form.location} onChange={update('location')} className={inputClass} required />
            </div>

            <div>
              <label className={labelClass}>
                <Star className="w-4 h-4 text-coral-light" />
                Restaurant Rating
              </label>
              <select value={form.rating} onChange={update('rating')} className={inputClass}>
                <option value="">Any</option>
                <option value="3+">3+</option>
                <option value="4+">4+</option>
                <option value="4.5+">4.5+</option>
                <option value="5">5</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>
                <Leaf className="w-4 h-4 text-coral-light" />
                Meal Type
              </label>
              <select value={form.mealType} onChange={update('mealType')} className={inputClass}>
                <option value="">Select</option>
                <option value="veg">Veg</option>
                <option value="non-veg">Non-Veg</option>
                <option value="vegan">Vegan</option>
                <option value="mixed">Mixed</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>
                <DollarSign className="w-4 h-4 text-coral-light" />
                Budget Level
              </label>
              <select value={form.budget} onChange={update('budget')} className={inputClass}>
                <option value="">Select</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="premium">Premium</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>
                <Armchair className="w-4 h-4 text-coral-light" />
                Seating Preference
              </label>
              <select value={form.seating} onChange={update('seating')} className={inputClass}>
                <option value="">Any</option>
                <option value="indoor">Indoor</option>
                <option value="outdoor">Outdoor</option>
                <option value="private">Private Dining</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>
                <CalendarDays className="w-4 h-4 text-coral-light" />
                Date & Time
              </label>
              <input type="datetime-local" value={form.date} onChange={update('date')} className={inputClass} />
            </div>
          </div>

          <div>
            <label className={labelClass}>
              <MessageSquare className="w-4 h-4 text-coral-light" />
              Additional Preferences
            </label>
            <textarea
              rows={3}
              placeholder="Couple friendly restaurant, quiet environment, rooftop dining."
              value={form.preferences}
              onChange={update('preferences')}
              className={inputClass + ' resize-none'}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-coral to-amber text-white font-semibold shadow-xl shadow-coral/20 hover:shadow-2xl hover:shadow-coral/30 hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            Find Restaurants
          </button>
        </motion.form>
      </div>
    </motion.div>
  )
}
