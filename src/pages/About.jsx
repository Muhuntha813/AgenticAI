import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ClipboardList, Sparkles, Search, BarChart3, CheckCircle2, ArrowRight } from 'lucide-react'

const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.4, ease: 'easeInOut' },
}

const steps = [
  {
    icon: ClipboardList,
    title: 'Enter Your Preferences',
    description: 'Share details like group size, cuisine, budget, and ambiance to tailor the search to your needs.',
  },
  {
    icon: Sparkles,
    title: 'AI Analyzes Your Request',
    description: 'Our intelligent AI engine processes your preferences and cross-references hundreds of venues.',
  },
  {
    icon: Search,
    title: 'Search for Matching Venues',
    description: 'The system filters and ranks the best matching restaurants or event venues in your area.',
  },
  {
    icon: BarChart3,
    title: 'Best Recommendations Shown',
    description: 'You receive a curated list of top venues with ratings, pricing, and detailed descriptions.',
  },
  {
    icon: CheckCircle2,
    title: 'Select & Confirm Booking',
    description: 'Pick the venue that excites you most and confirm your reservation in just a click.',
  },
]

export default function About() {
  return (
    <motion.div {...pageTransition}>
      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="orb-2 absolute top-[5%] right-[10%] w-[350px] h-[350px] bg-amber/[0.05] rounded-full blur-[120px]" />
        <div className="orb-1 absolute bottom-[15%] left-[5%] w-[400px] h-[400px] bg-coral/[0.04] rounded-full blur-[130px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-28">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-snow"
          >
            How Planora Works
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-fog text-lg max-w-xl mx-auto"
          >
            Five simple steps from preferences to celebration.
          </motion.p>
        </div>

        {/* Timeline steps */}
        <div className="space-y-4">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="group relative flex gap-5 sm:gap-7 p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-coral/20 transition-all duration-500"
            >
              {/* Step number + icon */}
              <div className="relative flex-shrink-0">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-coral/10 to-amber/10 border border-white/[0.08] flex items-center justify-center group-hover:from-coral/20 group-hover:to-amber/20 transition-all duration-500">
                  <step.icon className="w-6 h-6 text-coral-light" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-coral to-amber text-white text-xs font-bold flex items-center justify-center shadow-lg shadow-coral/20">
                  {i + 1}
                </div>
              </div>

              {/* Content */}
              <div className="pt-1">
                <h3 className="text-base font-semibold text-snow">{step.title}</h3>
                <p className="mt-1.5 text-sm text-fog leading-relaxed max-w-lg">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="p-8 sm:p-10 rounded-3xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm glow-border">
            <h2 className="text-2xl font-bold text-snow">Ready to plan your next event?</h2>
            <p className="mt-2 text-fog">Let Planora's AI find the perfect venue for you.</p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/dine-planner"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-coral to-amber text-white font-semibold shadow-xl shadow-coral/20 hover:shadow-coral/30 hover:scale-[1.03] transition-all duration-300"
              >
                Try Dine Planner
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/event-planner"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.05] border border-white/[0.1] text-snow font-semibold hover:bg-white/[0.1] hover:border-coral/30 transition-all duration-300"
              >
                Try Event Planner
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-slate">
            Have questions? Reach out at{' '}
            <a href="mailto:hello@planora.ai" className="text-coral-light font-medium hover:text-coral transition-colors">
              hello@planora.ai
            </a>
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}
