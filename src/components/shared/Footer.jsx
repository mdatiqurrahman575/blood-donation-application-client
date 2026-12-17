import React from 'react';
import Link from 'next/link';
import { Droplet, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 mt-auto">
      <div className="container mx-auto px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-600 text-white">
                <Droplet className="h-6 w-6 fill-current" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Pulse<span className="text-rose-500">Drop</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Bridging the gap between voluntary blood donors and patients in critical need across all 64 districts of Bangladesh. Every drop counts.
            </p>
            {/* Social Links (with updated X logo) */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-slate-400 transition hover:bg-rose-600 hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X (formerly Twitter)"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-slate-400 transition hover:bg-rose-600 hover:text-white"
              >
                {/* Updated X Brand SVG */}
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-slate-400 transition hover:bg-rose-600 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-slate-400 transition hover:bg-rose-600 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-rose-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/donation-requests" className="hover:text-rose-400 transition-colors">
                  Pending Blood Requests
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-rose-400 transition-colors">
                  Search Blood Donors
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-rose-400 transition-colors">
                  Join as a Donor
                </Link>
              </li>
            </ul>
          </div>

          {/* Donor Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Donor Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/funding" className="hover:text-rose-400 transition-colors">
                  Support Organization (Funding)
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-rose-400 transition-colors">
                  Donor Dashboard
                </Link>
              </li>
              <li>
                <Link href="/dashboard/create-donation-request" className="hover:text-rose-400 transition-colors">
                  Request Emergency Blood
                </Link>
              </li>
            </ul>
          </div>

          {/* Emergency Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Emergency Helpline
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                <span>House 24, Road 7, Dhanmondi, Dhaka-1205, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-rose-500 shrink-0" />
                <span>+880 1700-998877 (24/7 Hotline)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-rose-500 shrink-0" />
                <span>support@pulsedrop.org</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} PulseDrop Blood Donation Foundation. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Built with care to save lives across Bangladesh.</p>
        </div>
      </div>
    </footer>
  );
}
