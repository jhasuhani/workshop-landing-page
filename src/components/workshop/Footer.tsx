'use client';

import { Globe, Mail, ExternalLink } from 'lucide-react';

const socialLinks = [
  { icon: Globe, href: '#', label: 'Website' },
  { icon: Mail, href: '#', label: 'Email' },
  { icon: ExternalLink, href: '#', label: 'More' },
];

export default function Footer() {
  return (
    <footer className="bg-workshop-text text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <div>
            <span className="text-2xl font-heading font-bold bg-gradient-to-r from-workshop-orange to-workshop-yellow bg-clip-text text-transparent">
              Kidrove
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>

          {/* Tagline */}
          <p className="text-white/60 text-sm">
            Made with ❤️ for young innovators
          </p>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-8 pt-6 text-center">
          <p className="text-white/40 text-sm">
            © 2026 Kidrove. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
