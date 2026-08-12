'use client';

import React from 'react';
import { TEAMS } from '@/data/mockDb';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative rounded-2xl overflow-hidden glass-card p-8 md:p-16 flex flex-col md:flex-row items-center gap-8 border border-white/10 bg-gradient-to-r from-pl-purple/80 to-black/20">
      <div className="flex-1 space-y-6">
        <span className="text-xs uppercase tracking-widest font-black text-pl-green bg-pl-green/10 border border-pl-green/20 px-3 py-1 rounded-full">
          Season 2026/2027 Live
        </span>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
          THE BEAUTIFUL <span className="text-pl-green">GAME</span>, ELEVATED.
        </h1>
        <p className="text-gray-300 text-sm md:text-base max-w-lg leading-relaxed">
          Get official Premier League club jerseys, reserve premium match ticket seats, and check live league statistics all in one modern football destination.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            href="/shop"
            className="bg-pl-green text-pl-purple font-black text-sm px-6 py-3 rounded-full hover:bg-white hover:scale-105 transition-all"
          >
            Shop Jerseys
          </Link>
          <Link
            href="/tickets"
            className="bg-white/10 border border-white/20 text-white font-black text-sm px-6 py-3 rounded-full hover:bg-white/20 hover:scale-105 transition-all"
          >
            Book Tickets
          </Link>
        </div>
      </div>
      <div className="flex-1 text-[180px] md:text-[220px] select-none text-center filter drop-shadow-[0_20px_20px_rgba(0,255,135,0.25)] animate-bounce duration-1000">
        ⚽
      </div>
    </section>
  );
}
