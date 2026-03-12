import { Link } from 'react-router-dom'
import { Sparkles, HelpCircle, Info, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] bg-midnight-light/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-coral to-amber flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-base font-bold text-snow">
              Plan<span className="bg-gradient-to-r from-coral to-amber bg-clip-text text-transparent">ora</span>
            </span>
          </Link>

          {/* Links */}
          <div className="flex items-center gap-6">
            <Link
              to="/about"
              className="flex items-center gap-1.5 text-sm text-slate hover:text-fog transition-colors duration-300"
            >
              <HelpCircle className="w-4 h-4" />
              Help
            </Link>
            <Link
              to="/about"
              className="flex items-center gap-1.5 text-sm text-slate hover:text-fog transition-colors duration-300"
            >
              <Info className="w-4 h-4" />
              About
            </Link>
            <a
              href="mailto:hello@planora.ai"
              className="flex items-center gap-1.5 text-sm text-slate hover:text-fog transition-colors duration-300"
            >
              <Mail className="w-4 h-4" />
              Contact
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-slate/50">
            © {new Date().getFullYear()} Planora. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
