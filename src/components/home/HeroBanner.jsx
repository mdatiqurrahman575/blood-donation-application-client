

import React from "react";
import Link from "next/link";
import {
  HeartHandshake,
  Search,
  ShieldCheck,
  Clock,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroBanner() {
  return (
    <section
      className="relative overflow-hidden py-24 lg:py-32 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/bood.jpeg')",
      }}
    >
      {/* Clean Cinematic Gradient Overlay (Left dark for crisp text, Right clear to show image) */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/20" />

      <div className="container relative z-10 mx-auto px-4 md:px-8">
        <div className="max-w-2xl space-y-6 text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 bg-rose-500/20 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-rose-200">
            <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping" />
            24/7 Emergency Blood Network Across 64 Districts
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
            One Pint of Blood Can Save{" "}
            <span className="text-rose-500">Three Precious Lives.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
            PulseDrop connects verified voluntary blood donors directly with
            hospitals and families in urgent need. Step forward today—be
            someone&apos;s lifeline.
          </p>

          {/* Required CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 text-white font-semibold h-12 px-8 shadow-lg shadow-rose-950/50"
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
              className="w-full sm:w-auto border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:text-white font-semibold h-12 px-8"
            >
              <Link href="/search" className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                Search Donors
              </Link>
            </Button>
          </div>

          {/* Minimal Glass Trust Strip */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/15 max-w-md">
            <div>
              <p className="text-2xl font-bold text-white">64</p>
              <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
                <MapPin className="h-3.5 w-3.5 text-rose-400" /> Districts
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-rose-400">100%</p>
              <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />{" "}
                Verified
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">&lt;15m</p>
              <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
                <Clock className="h-3.5 w-3.5 text-amber-400" /> Response
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
