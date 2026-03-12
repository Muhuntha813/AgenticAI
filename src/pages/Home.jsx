import { motion } from 'framer-motion'
import { UtensilsCrossed, PartyPopper, Sparkles, ArrowRight, Zap, Globe, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'
import PlannerCard from '../components/PlannerCard'

const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.4, ease: 'easeInOut' },
}

const marqueeItems = [
  'AI-Powered Matching',
  '500+ Venues',
  'Instant Results',
  'Smart Filters',
  'Custom Preferences',
  'Real-Time Availability',
  'Top Rated Venues',
  'Personalized Picks',
]

export default function Home() {
  return (
    <motion.div {...pageTransition} className="grain">
      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="orb-1 absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-coral/[0.07] rounded-full blur-[120px]" />
        <div className="orb-2 absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] bg-amber/[0.05] rounded-full blur-[140px]" />
        <div className="orb-1 absolute top-[40%] left-[50%] w-[300px] h-[300px] bg-purple-500/[0.04] rounded-full blur-[100px]" />
      </div>

      {/* Hero — Asymmetric layout */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left — text */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-coral/10 border border-coral/20 mb-7"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-coral animate-pulse" />
                <span className="text-xs font-semibold tracking-wide uppercase text-coral-light">AI-Powered Planning</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight"
              >
                <span className="text-snow">Your events,</span>
                <br />
                <span className="bg-gradient-to-r from-coral via-amber to-coral-light bg-clip-text text-transparent">
                  perfectly planned.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="mt-6 text-lg text-fog max-w-md leading-relaxed"
              >
                Tell us what you're celebrating. Our AI finds the ideal restaurant or venue — curated to your taste, budget, and vibe.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="mt-9 flex flex-wrap gap-3"
              >
                <Link
                  to="/dine-planner"
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-coral to-amber text-white font-semibold shadow-xl shadow-coral/20 hover:shadow-2xl hover:shadow-coral/30 hover:scale-[1.03] transition-all duration-300"
                >
                  <UtensilsCrossed className="w-5 h-5" />
                  Dine Planner
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
                <Link
                  to="/event-planner"
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white/[0.05] border border-white/[0.1] text-snow font-semibold hover:bg-white/[0.1] hover:border-coral/30 transition-all duration-300"
                >
                  <PartyPopper className="w-5 h-5 text-amber" />
                  Event Planner
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </motion.div>
            </div>

            {/* Right — abstract visual (bento grid) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="hidden lg:grid grid-cols-2 gap-3"
            >
              {/* Large card */}
              <div className="col-span-2 p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-coral/20 to-amber/20 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-coral-light" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-snow">Smart Matching</p>
                    <p className="text-xs text-slate">Powered by AI</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {['Ambiance', 'Cuisine', 'Budget', 'Rating'].map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full text-xs bg-white/[0.05] text-fog border border-white/[0.06]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stat cards */}
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm">
                <p className="text-3xl font-bold bg-gradient-to-r from-coral to-amber bg-clip-text text-transparent">500+</p>
                <p className="text-xs text-slate mt-1">Curated Venues</p>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm">
                <p className="text-3xl font-bold bg-gradient-to-r from-amber to-coral-light bg-clip-text text-transparent">4.8★</p>
                <p className="text-xs text-slate mt-1">Average Rating</p>
              </div>

              {/* Rating bar */}
              <div className="col-span-2 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm">
                <p className="text-xs text-slate mb-2">Match accuracy</p>
                <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '94%' }}
                    transition={{ delay: 0.8, duration: 1.2, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-coral to-amber"
                  />
                </div>
                <p className="text-right text-xs text-fog mt-1.5">94%</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Marquee strip */}
      <section className="py-6 border-y border-white/[0.04] bg-white/[0.01] overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="mx-8 text-sm font-medium text-slate flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-coral/50" />
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Planner Selection */}
      <section className="py-20 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-snow">
              Choose your planner
            </h2>
            <p className="mt-3 text-fog max-w-lg mx-auto">
              Whether it's a dinner for two or a grand celebration, we've got the perfect venue waiting.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
            <PlannerCard
              icon={UtensilsCrossed}
              title="Dine Planner"
              description="Discover restaurants matched to your cuisine, group size, ambiance, and budget preferences."
              to="/dine-planner"
            />
            <PlannerCard
              icon={PartyPopper}
              title="Event Planner"
              description="Find the ideal venue for birthdays, weddings, corporate events, and special celebrations."
              to="/event-planner"
            />
          </div>
        </div>
      </section>

      {/* Features bento */}
      <section className="py-20 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-snow">Why Planora?</h2>
            <p className="mt-3 text-fog">Built different. Here's what sets us apart.</p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              { icon: Zap, title: 'Instant Results', desc: 'AI matches in under 2 seconds. No endless scrolling.' },
              { icon: Globe, title: 'Local Intelligence', desc: 'Hyper-local venue data across 50+ cities.' },
              { icon: Shield, title: 'Verified Venues', desc: 'Every listing is curated and quality-checked.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] group hover:border-coral/20 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-coral/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-coral/15 to-amber/15 flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5 text-coral-light" />
                  </div>
                  <h3 className="text-base font-semibold text-snow mb-1.5">{item.title}</h3>
                  <p className="text-sm text-fog leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  )
}
