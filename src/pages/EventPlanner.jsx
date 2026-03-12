import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  PartyPopper, MapPin, Star, Users, DollarSign, CalendarDays, MessageSquare,
  Loader2, Music, Camera, Tent, Mic2, Palette, Building
} from 'lucide-react'

const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.4, ease: 'easeInOut' },
}

const inputClass =
  'w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-snow text-sm focus:outline-none focus:ring-2 focus:ring-coral/30 focus:border-coral/30 transition-all duration-300 placeholder:text-slate'

const labelClass = 'flex items-center gap-2 text-sm font-medium text-fog mb-1.5'

const amenities = [
  { id: 'decoration', label: 'Decoration', icon: Palette },
  { id: 'music', label: 'Music / DJ', icon: Music },
  { id: 'privateHall', label: 'Private Hall', icon: Building },
  { id: 'outdoor', label: 'Outdoor Venue', icon: Tent },
  { id: 'stage', label: 'Stage Setup', icon: Mic2 },
  { id: 'photography', label: 'Photography', icon: Camera },
]

export default function EventPlanner() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    eventType: '',
    guests: '',
    location: '',
    venueRating: '',
    budget: '',
    date: '',
    preferences: '',
    amenities: [],
  })

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const toggleAmenity = (id) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(id)
        ? prev.amenities.filter((a) => a !== id)
        : [...prev.amenities, id],
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => navigate('/results'), 1800)
  }

  return (
    <motion.div {...pageTransition}>
      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="orb-2 absolute top-[5%] left-[-5%] w-[400px] h-[400px] bg-amber/[0.06] rounded-full blur-[120px]" />
        <div className="orb-1 absolute bottom-[5%] right-[-8%] w-[500px] h-[500px] bg-coral/[0.04] rounded-full blur-[140px]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-28">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber/15 to-coral/15 border border-amber/20 flex items-center justify-center mx-auto mb-5"
          >
            <PartyPopper className="w-7 h-7 text-amber-light" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl sm:text-4xl font-bold text-snow"
          >
            Event Planner
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-2 text-fog"
          >
            Tell us about your event and we'll find ideal venues.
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
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-midnight/80 backdrop-blur-md rounded-3xl flex flex-col items-center justify-center z-10"
            >
              <Loader2 className="w-10 h-10 text-amber animate-spin" />
              <p className="mt-4 text-sm font-medium text-fog">Finding the best event venues…</p>
            </motion.div>
          )}

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>
                <PartyPopper className="w-4 h-4 text-amber-light" />
                Event Type
              </label>
              <select value={form.eventType} onChange={update('eventType')} className={inputClass} required>
                <option value="">Select</option>
                <option value="birthday">Birthday</option>
                <option value="anniversary">Anniversary</option>
                <option value="corporate">Corporate</option>
                <option value="party">Party</option>
                <option value="wedding">Wedding</option>
                <option value="custom">Custom</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>
                <Users className="w-4 h-4 text-amber-light" />
                Number of Guests
              </label>
              <input type="number" placeholder="e.g. 50" min="1" value={form.guests} onChange={update('guests')} className={inputClass} required />
            </div>

            <div>
              <label className={labelClass}>
                <MapPin className="w-4 h-4 text-amber-light" />
                Location
              </label>
              <input type="text" placeholder="e.g. Chennai" value={form.location} onChange={update('location')} className={inputClass} required />
            </div>

            <div>
              <label className={labelClass}>
                <Star className="w-4 h-4 text-amber-light" />
                Venue Rating
              </label>
              <select value={form.venueRating} onChange={update('venueRating')} className={inputClass}>
                <option value="">Any</option>
                <option value="3+">3+</option>
                <option value="4+">4+</option>
                <option value="4.5+">4.5+</option>
                <option value="5">5</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>
                <DollarSign className="w-4 h-4 text-amber-light" />
                Budget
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
                <CalendarDays className="w-4 h-4 text-amber-light" />
                Event Date
              </label>
              <input type="date" value={form.date} onChange={update('date')} className={inputClass} />
            </div>
          </div>

          {/* Amenities */}
          <div>
            <label className={labelClass + ' mb-3'}>Amenities Required</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {amenities.map(({ id, label, icon: Icon }) => {
                const active = form.amenities.includes(id)
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleAmenity(id)}
                    className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-300 cursor-pointer ${
                      active
                        ? 'border-coral/40 bg-coral/10 text-coral-light'
                        : 'border-white/[0.08] bg-white/[0.02] text-slate hover:border-white/[0.15] hover:text-fog'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <label className={labelClass}>
              <MessageSquare className="w-4 h-4 text-amber-light" />
              Additional Preferences
            </label>
            <textarea
              rows={3}
              placeholder="Need romantic decoration and live music."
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
            Find Event Venues
          </button>
        </motion.form>
      </div>
    </motion.div>
  )
}
