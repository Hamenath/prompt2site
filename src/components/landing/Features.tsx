'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Palette, Zap, Code, ShieldCheck, Layers } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FEATURES_DATA = [
  {
    icon: Sparkles,
    title: 'AI Generation',
    desc: 'Describe your website goals in simple English, and our Gemini agent generates high-fidelity copywriting, layout design, and styling automatically.'
  },
  {
    icon: Palette,
    title: 'Tailored Styling',
    desc: 'Instantly customize themes, color palettes, and Google Fonts. Watch styling updates apply globally in real-time across all components.'
  },
  {
    icon: Zap,
    title: 'Interactive Editor',
    desc: 'Refine section layouts, edit text content inline, select stock images or generate descriptions, and adjust alignment in a simple editor panel.'
  },
  {
    icon: Layers,
    title: 'Drag & Drop Reordering',
    desc: 'Reorganize website blocks by simply clicking and dragging sections. Build custom page flows in a few seconds.'
  },
  {
    icon: Code,
    title: 'Multi-Framework Export',
    desc: 'Download clean HTML/CSS files, standalone React component files, or complete Next.js projects bundled with Tailwind setup in a single click.'
  },
  {
    icon: ShieldCheck,
    title: 'Secure Cloud Sync',
    desc: 'Integrate with Firebase Firestore. Save generation history, build archives, export statistics, and configurations automatically.'
  }
];

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    gsap.fromTo(cardsRef.current, 
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section id="features" ref={containerRef} className="py-24 bg-black relative overflow-hidden">
      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      {/* Reduced glow */}
      <div className="absolute top-1/2 left-0 w-100 h-100 rounded-full bg-accent-purple/3 blur-[140px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-sm font-bold tracking-wider text-accent-cyan uppercase">Engineered for speed</h2>
          <p className="mt-3 text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Design and build websites at the speed of thought.
          </p>
          <p className="mt-4 text-base text-zinc-400 font-medium">
            Prompt2Site is loaded with professional designer utilities allowing anyone to generate ready-to-publish sites in seconds.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES_DATA.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                ref={(el) => { if (el) cardsRef.current[index] = el; }}
                className="group relative flex flex-col p-8 rounded-2xl glass-panel cursor-default"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-purple/10 border border-accent-purple/20 text-accent-purple mb-6 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-sm text-zinc-450 leading-relaxed font-medium">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
