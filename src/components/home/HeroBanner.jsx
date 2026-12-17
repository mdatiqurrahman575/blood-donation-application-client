import React from 'react';
import Link from 'next/link';
import { HeartHandshake, Search, ShieldCheck, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-rose-50 via-white to-white pt-14 pb-20 lg:pt-20 lg:pb-28">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-100/70 px-4 py-1.5 text-xs font-semibold text-rose-700">
              <span className="h-2 w-2 rounded-full bg-rose-600 animate-ping" />
              24/7 Emergency Blood Network Across 64 Districts
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              One Pint of Blood Can Save{' '}
              <span className="text-rose-600">Three Precious Lives.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              PulseDrop connects verified voluntary blood donors directly with hospitals and families in urgent need. Step forward today—be someone&apos;s lifeline.
            </p>

            {/* Required CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 text-white font-semibold h-12 px-8 shadow-lg shadow-rose-200"
              >
                <Link href="/register" className="flex items-center gap-2">
                  <HeartHandshake className="h-5 w-5" />
                  Join as a donor
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-rose-200 text-rose-700 hover:bg-rose-50 font-semibold h-12 px-8"
              >
                <Link href="/search" className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Search Donors
                </Link>
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="text-2xl font-bold text-slate-900">64</p>
                <p className="text-xs text-slate-500">Districts Covered</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-rose-600">100%</p>
                <p className="text-xs text-slate-500">Free & Voluntary</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">&lt;15m</p>
                <p className="text-xs text-slate-500">Rapid Response</p>
              </div>
            </div>
          </div>

          {/* Right Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-rose-100 bg-white p-6 sm:p-8 shadow-2xl shadow-rose-100/60 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-rose-600">Live Network</p>
                  <h3 className="text-lg font-bold text-slate-900">How PulseDrop Works</h3>
                </div>
                <span className="rounded-xl bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600">
                  Verified
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 rounded-2xl bg-slate-50 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm">Register Your Profile</h4>
                    <p className="text-xs text-slate-600 mt-1">Sign up with your blood group, district, and upazila in under 60 seconds.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl bg-slate-50 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm">Find or Request Blood</h4>
                    <p className="text-xs text-slate-600 mt-1">Search nearby donors instantly or post an emergency hospital request.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl bg-slate-50 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm">Donate & Save Lives</h4>
                    <p className="text-xs text-slate-600 mt-1">Accept a request, visit the hospital, and track your lifesaving journey.</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
                <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4 text-emerald-600" /> Safe Screening</span>
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4 text-rose-600" /> Local Matching</span>
                <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-amber-600" /> Real-time Status</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
