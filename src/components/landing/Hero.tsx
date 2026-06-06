'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Sparkles, Wand2 } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Entrance animations and floating preview
  useGSAP(() => {
    if (!mounted) return;

    const tl = gsap.timeline({ 
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        // Force final opacity to 1 and remove any lingering low opacity styles
        gsap.set([badgeRef.current, titleRef.current, descRef.current, ctaRef.current, previewRef.current], { 
          clearProps: 'opacity' 
        });
      }
    });
    
    tl.fromTo(badgeRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 })
      .fromTo(titleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.4')
      .fromTo(descRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.5')
      .fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4')
      .fromTo(previewRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, '-=0.4');

    // Float preview element slightly
    gsap.to(previewRef.current, {
      y: -12,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Particle floating animation
    const particles = containerRef.current?.querySelectorAll('.floating-particle');
    if (particles) {
      particles.forEach((p) => {
        gsap.to(p, {
          y: 'random(-30, 30)',
          x: 'random(-30, 30)',
          duration: 'random(5, 10)',
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      });
    }
  }, { scope: containerRef, dependencies: [mounted] });

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-[95vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 py-24 overflow-hidden bg-black"
    >
      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 grid-bg opacity-35 pointer-events-none" />

      {/* Low-opacity ambient glows strictly behind text (reduced by 60%) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-87.5 rounded-full bg-accent-purple/4 blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-1/3 w-112.5 h-112.5 rounded-full bg-accent-cyan/3 blur-[160px] pointer-events-none z-0" />

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {mounted && [...Array(12)].map((_, i) => (
          <div
            key={i}
            className="floating-particle absolute w-1.5 h-1.5 rounded-full bg-white/10"
            style={{
              top: `${Math.random() * 80 + 10}%`,
              left: `${Math.random() * 80 + 10}%`,
              opacity: Math.random() * 0.4 + 0.1,
            }}
          />
        ))}
      </div>

      {/* Badge */}
      <div 
        ref={badgeRef} 
        className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/8 text-xs font-semibold tracking-wide text-zinc-300 mb-8 backdrop-blur-md"
      >
        <Sparkles className="h-4 w-4 text-accent-cyan animate-pulse" />
        Introducing Prompt2Site 1.0
      </div>

      {/* Main Heading & Gradient Highlight */}
      <h1 
        ref={titleRef} 
        className="relative z-10 max-w-4xl text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight shadow-text-premium select-none"
        style={{ textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}
      >
        Describe a website. <br />
        <span className="bg-linear-to-r from-accent-purple via-accent-violet to-accent-cyan bg-clip-text text-transparent">
          AI builds it instantly.
        </span>
      </h1>

      {/* Description */}
      <p 
        ref={descRef} 
        className="relative z-10 max-w-2xl mt-6 text-base sm:text-lg text-zinc-400 font-semibold leading-relaxed"
      >
        The ultimate zero-code design partner. Type your prompt, customize typography and palette, customize components, and export clean React or Next.js code instantly.
      </p>

      {/* CTA Buttons */}
      <div ref={ctaRef} className="relative z-10 mt-10 flex flex-col sm:flex-row items-center gap-4">
        <Link
          href="/login"
          className="group relative flex items-center justify-center gap-2.5 shiny-cta text-white font-extrabold hover:scale-105 active:scale-95 transition-all duration-300"
        >
          <Wand2 className="h-5 w-5" />
          <span>Generate Website</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Link>
        
        <Link
          href="#features"
          className="px-10 py-[1.25rem] rounded-full border border-white/8 hover:border-white/15 bg-white/3 text-[1.125rem] font-bold text-white transition-all hover:bg-white/8 hover:scale-105 active:scale-95 duration-300 flex items-center justify-center"
        >
          See Features
        </Link>
      </div>

      {/* Interactive App Preview */}
      <div 
        ref={previewRef} 
        className="relative mt-20 w-full max-w-5xl rounded-2xl border border-white/8 bg-bg-card/45 p-2 shadow-[0_0_60px_rgba(0,0,0,0.9)] z-10 backdrop-blur-md"
      >
        <div className="rounded-xl border border-white/5 overflow-hidden aspect-16/10 bg-black">
          <div className="flex items-center justify-between px-4 py-3 bg-[#08080a] border-b border-white/5">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <div className="text-xs text-zinc-500 select-none">app.prompt2site.com/editor</div>
            <div className="w-16" />
          </div>
          {/* Dashboard Preview Image/Mock */}
          <div className="relative w-full h-full bg-[#030303] p-8 flex flex-col justify-center items-center text-center">
            <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]" />
            <div className="relative p-6 rounded-2xl glass-panel-glow max-w-lg space-y-4">
              <Sparkles className="h-10 w-10 text-accent-cyan mx-auto animate-spin" style={{ animationDuration: '4s' }} />
              <h3 className="text-lg font-black text-white">Create your SaaS in 10 seconds</h3>
              <p className="text-xs text-zinc-400">
                &ldquo;A clean portfolio site for a designer with dark futuristic palette, smooth scroll animations, and interactive testimonials.&rdquo;
              </p>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-linear-to-r from-accent-purple to-accent-cyan rounded-full animate-[shimmer_1.5s_infinite]" style={{ width: '70%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
