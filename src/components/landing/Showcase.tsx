'use client';

import React from 'react';
import { Eye, ArrowRight, Monitor, Laptop, Phone } from 'lucide-react';

const SHOWCASE_SITES = [
  {
    name: 'Aether Flow',
    industry: 'SaaS / AI Productivity',
    theme: 'Dark Obsidian & Neon Indigo',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    primary: '#4f46e5',
    secondary: '#06b6d4'
  },
  {
    name: 'Studio Nova',
    industry: 'Creative Design Agency',
    theme: 'Minimalist Sand & Deep Onyx',
    image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80',
    primary: '#f97316',
    secondary: '#18181b'
  },
  {
    name: 'Apex Fitness',
    industry: 'Health & Workout App',
    theme: 'Vibrant Acid Green & Dark Charcoal',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    primary: '#a3e635',
    secondary: '#0f172a'
  }
];

export default function Showcase() {
  return (
    <section id="showcase" className="py-24 bg-bg-dark border-y border-white/5 relative overflow-hidden">
      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

      {/* Reduced accent glow */}
      <div className="absolute top-1/4 right-0 w-100 h-100 rounded-full bg-accent-cyan/3 blur-[140px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-wider text-accent-cyan uppercase">Interactive Previews</h2>
            <p className="mt-3 text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Stunning themes. Infinite layouts.
            </p>
            <p className="mt-4 text-base text-zinc-400 font-medium">
              Browse pre-configured layout setups that were completely generated using simple prompt combinations in Prompt2Site.
            </p>
          </div>
          <button className="mt-6 md:mt-0 flex items-center gap-2 text-sm font-bold text-accent-cyan hover:text-accent-purple hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer">
            View All Templates
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SHOWCASE_SITES.map((site, index) => (
            <div key={index} className="group relative rounded-2xl glass-panel overflow-hidden transition-all duration-300 flex flex-col">
              {/* Image Container with Hover Effect */}
              <div className="relative aspect-16/10 overflow-hidden bg-black/45">
                <img
                  src={site.image}
                  alt={site.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-75 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black to-transparent opacity-80" />
                
                {/* Responsive Toggles mock */}
                <div className="absolute top-4 right-4 flex gap-1.5 p-1.5 rounded-lg bg-black/75 border border-white/8 backdrop-blur-md">
                  <Monitor className="h-3.5 w-3.5 text-white/70" />
                  <Laptop className="h-3.5 w-3.5 text-white/40" />
                  <Phone className="h-3.5 w-3.5 text-white/40" />
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="px-5 py-2.5 rounded-full bg-white text-black font-extrabold flex items-center gap-2 shadow-xl hover:scale-105 transition-transform text-sm cursor-pointer">
                    <Eye className="h-4 w-4" />
                    Preview Design
                  </div>
                </div>
              </div>

              {/* Site Specs */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">{site.name}</h3>
                  <p className="text-xs font-bold text-accent-cyan mt-1">{site.industry}</p>
                  <p className="text-sm text-zinc-400 mt-3 font-medium">{site.theme}</p>
                </div>

                {/* Color swatches */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Palette</span>
                  <div className="flex gap-2">
                    <div className="w-5 h-5 rounded-full border border-white/10" style={{ backgroundColor: site.primary }} />
                    <div className="w-5 h-5 rounded-full border border-white/10" style={{ backgroundColor: site.secondary }} />
                    <div className="w-5 h-5 rounded-full border border-white/10 bg-black" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
