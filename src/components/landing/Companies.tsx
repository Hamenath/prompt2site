'use client';

import React from 'react';

export default function Companies() {
  const companies = ['Linear', 'Stripe', 'Apple', 'Framer', 'Vercel', 'Supabase'];
  
  return (
    <section className="py-12 border-y border-white/5 bg-bg-darker/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
          Built with cutting edge tools & design philosophies
        </p>
        <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-6 lg:mt-10 items-center justify-items-center opacity-60">
          {companies.map((company, index) => (
            <div key={index} className="text-lg font-bold text-white tracking-widest hover:opacity-100 transition-opacity cursor-default">
              {company.toUpperCase()}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
