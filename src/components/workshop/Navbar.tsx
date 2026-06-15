'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#hero' },
  { label: 'Details', href: '#details' },
  { label: 'Outcomes', href: '#outcomes' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-black/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#hero" className="flex items-center gap-2">
              <span className="text-2xl md:text-3xl font-heading font-bold bg-gradient-to-r from-workshop-orange to-workshop-purple bg-clip-text text-transparent">
                Kidrove
              </span>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-workshop-orange ${
                    scrolled ? 'text-workshop-text' : 'text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href="#register"
              className="hidden md:inline-flex btn-gradient text-white font-semibold px-6 py-2.5 rounded-full text-sm"
            >
              Enroll Now
            </a>

            <button
              onClick={() => setMobileOpen(true)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                scrolled
                  ? 'text-workshop-text hover:bg-gray-100'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-72 bg-white z-50 shadow-2xl md:hidden"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-10">
                  <span className="text-xl font-heading font-bold bg-gradient-to-r from-workshop-orange to-workshop-purple bg-clip-text text-transparent">
                    Kidrove
                  </span>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="p-2 rounded-lg text-workshop-text-light hover:bg-gray-100"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-workshop-text font-medium py-3 px-4 rounded-xl hover:bg-workshop-orange/5 hover:text-workshop-orange transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>

                <a
                  href="#register"
                  onClick={() => setMobileOpen(false)}
                  className="mt-8 block w-full text-center btn-gradient text-white font-semibold py-3.5 rounded-full text-base"
                >
                  Enroll Now
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
