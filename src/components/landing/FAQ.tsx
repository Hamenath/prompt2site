'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQS = [
  {
    question: 'How does the AI website generation work?',
    answer: 'Prompt2Site uses state-of-the-art Gemini LLM models combined with advanced prompt templates. When you describe your brand, the AI structures layout, sections, typography configurations, color palettes, and copy content. Our renderer instantly interprets this metadata to generate a live, editable preview.'
  },
  {
    question: 'Can I edit the websites after they are generated?',
    answer: 'Absolutely! Every single element of the generated site is fully editable. You can reorder sections via drag-and-drop, edit text directly inline, modify layout variations (e.g. grid vs. stack), pick new color palettes, or change typography settings.'
  },
  {
    question: 'What formats can I export the code in?',
    answer: 'Prompt2Site supports multiple professional export options. You can copy raw React component code, download static HTML/CSS files, obtain JSON structures, or download a full, production-ready Next.js application complete with Tailwind CSS v4 configurations.'
  },
  {
    question: 'Do I need to hook up Firebase myself to use this?',
    answer: 'No! The application features a robust local fallback simulator. If Firebase is not configured, we automatically activate a simulated workspace using your browser\'s LocalStorage so you can experience full login, workspace saving, and template editing without writing any credentials.'
  },
  {
    question: 'Is hosting included with Prompt2Site?',
    answer: 'We provide full source code exports that you can deploy to Vercel, Netlify, or any static provider in seconds. Direct hosting integration is coming soon in our enterprise tier.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-bg-dark border-t border-white/5 relative overflow-hidden">
      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-wider text-accent-cyan uppercase">Got questions?</h2>
          <p className="mt-3 text-4xl font-black text-white tracking-tight leading-tight">
            Frequently Asked Questions
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-xl border border-white/8 bg-white/2 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-white/15"
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between p-6 text-left font-bold text-white text-base sm:text-lg focus:outline-none cursor-pointer"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <Minus className="h-5 w-5 text-accent-cyan shrink-0" />
                  ) : (
                    <Plus className="h-5 w-5 text-zinc-500 shrink-0" />
                  )}
                </button>
                
                <div
                  className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-75 border-t border-white/5 p-6 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}
                >
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-medium">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
