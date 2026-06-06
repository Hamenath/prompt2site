'use client';

import React from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';

const PLANS = [
  {
    name: 'Hobby',
    price: '$0',
    description: 'Perfect for exploring Prompt2Site and creating simple landing pages.',
    features: [
      'Generate 3 websites per month',
      'Standard template generation',
      'Preview generated code',
      'Download JSON file structure',
      'Standard community support'
    ],
    cta: 'Get Started',
    href: '/login',
    popular: false
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/month',
    description: 'For professional developers, freelancers, and growing creators.',
    features: [
      'Unlimited website generations',
      'Access to premium layouts & typography',
      'Export full Next.js project & Tailwind config',
      'Export clean static HTML/CSS project files',
      'Unlimited Cloud storage & history syncing',
      'Priority email support'
    ],
    cta: 'Upgrade to Pro',
    href: '/login',
    popular: true
  },
  {
    name: 'Agency',
    price: '$49',
    period: '/month',
    description: 'Engineered for design firms, agencies, and enterprise clients.',
    features: [
      'Everything in Pro tier',
      'Custom domains integration support',
      'Collaboration workspace (up to 5 team members)',
      'Advanced Cloudinary asset optimization',
      'Dedicated support channel & SLAs',
      'Unrestricted white-label source code'
    ],
    cta: 'Contact Sales',
    href: '/login',
    popular: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-black relative overflow-hidden">
      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

      {/* Reduced accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-100 h-100 rounded-full bg-accent-purple/3 blur-[140px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-sm font-bold tracking-wider text-accent-cyan uppercase">Simple transparent plans</h2>
          <p className="mt-3 text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Flexible pricing built for creators.
          </p>
          <p className="mt-4 text-base text-zinc-400 font-medium">
            Generate unlimited layouts, edit text inline, and export clean components. Choose the ideal subscription plan.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          {PLANS.map((plan, index) => (
            <div
              key={index}
              className={`relative flex flex-col p-8 rounded-2xl transition-all duration-300 ${plan.popular ? 'border border-accent-purple/40 bg-white/4 shadow-[0_0_40px_rgba(139,92,246,0.15)] scale-102 z-10' : 'glass-panel'} justify-between backdrop-blur-md`}
            >
              {plan.popular && (
                <span className="absolute top-0 right-6 -translate-y-1/2 px-3.5 py-1 rounded-full text-xs font-bold bg-linear-to-r from-accent-purple to-accent-cyan text-white shadow-md">
                  MOST POPULAR
                </span>
              )}

              <div>
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="mt-2 text-sm text-zinc-455 font-medium">{plan.description}</p>
                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-5xl font-black text-white">{plan.price}</span>
                  {plan.period && <span className="text-sm font-bold text-zinc-500">{plan.period}</span>}
                </div>

                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3 text-sm text-zinc-300 font-medium">
                      <Check className="h-4 w-4 text-accent-cyan shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10">
                <Link
                  href={plan.href}
                  className={`w-full block py-3.5 rounded-xl text-center font-extrabold text-sm transition-all hover:scale-102 active:scale-98 ${plan.popular ? 'bg-linear-to-r from-accent-purple to-accent-cyan text-white shadow-lg shadow-purple-950/20' : 'bg-white/5 border border-white/8 hover:bg-white/10 text-white'}`}
                >
                  {plan.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
