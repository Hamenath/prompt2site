'use client';

import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { ProjectLayout, Section } from '@/store/useEditorStore';
import { ArrowUp, ArrowDown, Trash2, Edit3, Plus } from 'lucide-react';

interface LivePreviewProps {
  layout: ProjectLayout;
  isEditable?: boolean;
  onEditSection?: (section: Section) => void;
  onDeleteSection?: (id: string) => void;
  onMoveSection?: (index: number, direction: 'up' | 'down') => void;
}

const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (LucideIcons as any)[name] || LucideIcons.HelpCircle;
  return <IconComponent className={className} />;
};

export default function LivePreview({
  layout,
  isEditable = false,
  onEditSection,
  onDeleteSection,
  onMoveSection
}: LivePreviewProps) {
  const { theme, navigation, sections } = layout;

  const resolvedBg = (theme.background === '#ffffff' || theme.background === '#f8f9fa' || theme.background === '#fff') ? '#000000' : theme.background;
  const resolvedText = (resolvedBg === '#000000' || resolvedBg === '#050505' || resolvedBg === '#0a0a0a') ? '#ffffff' : theme.text;

  // Render variables dynamically scoped to this preview window
  const customStyles = {
    '--p-primary': theme.primary,
    '--p-secondary': theme.secondary,
    '--p-accent': theme.accent || theme.secondary,
    '--p-background': resolvedBg,
    '--p-text': resolvedText,
    '--p-font': theme.fontFamily === 'Playfair Display' ? 'serif' : 'sans-serif'
  } as React.CSSProperties;

  return (
    <div
      style={customStyles}
      className="w-full min-h-screen bg-(--p-background) text-(--p-text) overflow-y-auto selection:bg-(--p-primary) selection:text-white relative font-sans"
    >
      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

      {/* Navigation Header */}
      <header className="border-b border-white/8 py-4 px-6 sm:px-12 flex items-center justify-between bg-black/60 backdrop-blur-xl sticky top-0 z-30">
        <div className="font-black text-xl tracking-tight text-white flex items-center gap-2">
          <LucideIcons.Sparkles className="h-5 w-5" style={{ color: 'var(--p-primary)' }} />
          {navigation.logo}
        </div>
        <nav className="hidden sm:flex items-center gap-6 text-sm font-semibold text-zinc-350">
          {navigation.links.map((link, idx) => (
            <a key={idx} href={link.href} className="hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
        </nav>
        <button
          className="px-5 py-2 rounded-full text-xs font-bold text-white transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
          style={{ backgroundColor: 'var(--p-primary)' }}
        >
          Get Started
        </button>
      </header>

      {/* Sections Renderer */}
      <div className="space-y-0 relative z-10">
        {sections.map((section, index) => {
          return (
            <div key={section.id} className="relative group/section">
              {/* Interactive Section Builder Overlays */}
              {isEditable && (
                <div className="absolute top-4 right-4 z-40 opacity-0 group-hover/section:opacity-100 transition-opacity flex items-center gap-1.5 p-1.5 rounded-xl bg-black/85 border border-white/10 shadow-2xl backdrop-blur-md">
                  <button
                    onClick={() => onMoveSection && onMoveSection(index, 'up')}
                    disabled={index === 0}
                    className="p-1.5 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white disabled:opacity-30 cursor-pointer"
                    title="Move Up"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onMoveSection && onMoveSection(index, 'down')}
                    disabled={index === sections.length - 1}
                    className="p-1.5 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white disabled:opacity-30 cursor-pointer"
                    title="Move Down"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onEditSection && onEditSection(section)}
                    className="p-1.5 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white cursor-pointer"
                    title="Edit Content"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDeleteSection && onDeleteSection(section.id)}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-300 cursor-pointer"
                    title="Delete Section"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              )}

              {/* Specific Component Renderer */}
              {renderSectionComponent(section)}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function renderSectionComponent(section: Section) {
  const { type, title, subtitle, layoutStyle, ctaText, content } = section;

  switch (type) {
    case 'hero':
      return (
        <section className="relative py-28 px-6 sm:px-12 md:px-20 flex flex-col md:flex-row items-center gap-12 border-b border-white/8 bg-black">
          <div className="flex-1 space-y-6 relative z-10 text-left">
            {content.heroBadge && (
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-white/5 border border-white/8 text-zinc-300"
              >
                <LucideIcons.Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--p-primary)' }} />
                {content.heroBadge}
              </span>
            )}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white shadow-text-premium" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
              {title}
            </h1>
            {subtitle && <p className="text-zinc-400 text-base sm:text-lg leading-relaxed font-semibold">{subtitle}</p>}
            {ctaText && (
              <button
                className="px-6 py-3.5 rounded-xl font-extrabold text-sm text-white hover:scale-103 active:scale-97 transition-transform cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
                style={{ backgroundColor: 'var(--p-primary)' }}
              >
                {ctaText}
              </button>
            )}
          </div>
          {content.imageSrc && (
            <div className="flex-1 w-full max-w-lg aspect-video rounded-2xl overflow-hidden border border-white/8 bg-white/5 shadow-2xl relative z-10">
              <img src={content.imageSrc} alt={title} className="w-full h-full object-cover opacity-80" />
            </div>
          )}
        </section>
      );

    case 'features':
      return (
        <section className="py-24 px-6 sm:px-12 md:px-20 border-b border-white/8 bg-bg-dark relative">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-black text-white">{title}</h2>
            {subtitle && <p className="text-zinc-405 font-medium">{subtitle}</p>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
            {content.items?.map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-white/8 bg-white/2 backdrop-blur-md space-y-4 hover:border-white/15 transition-all">
                {item.icon && (
                  <div
                    className="h-10 w-10 rounded-lg flex items-center justify-center border"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', borderColor: 'var(--p-primary)', color: 'var(--p-primary)' }}
                  >
                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                  </div>
                )}
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed font-semibold">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      );

    case 'testimonials':
      return (
        <section className="py-24 px-6 sm:px-12 md:px-20 border-b border-white/8 bg-black relative">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-black text-white">{title}</h2>
            {subtitle && <p className="text-zinc-405 font-medium">{subtitle}</p>}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            {content.testimonials?.map((t, idx) => (
              <div key={idx} className="p-8 rounded-2xl border border-white/8 bg-white/2 backdrop-blur-md flex flex-col justify-between hover:border-white/15 transition-all">
                <p className="text-zinc-300 italic mb-6 font-medium">&ldquo;{t.comment}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center font-black text-xs uppercase" style={{ color: 'var(--p-primary)' }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{t.name}</h4>
                    <p className="text-xs text-zinc-500 font-semibold">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      );

    case 'pricing':
      return (
        <section className="py-24 px-6 sm:px-12 md:px-20 border-b border-white/8 bg-bg-dark relative">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-black text-white">{title}</h2>
            {subtitle && <p className="text-zinc-405 font-medium">{subtitle}</p>}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto relative z-10">
            {content.plans?.map((p, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl border flex flex-col justify-between bg-white/2 backdrop-blur-md hover:border-white/15 transition-all"
                style={{ borderColor: p.isPopular ? 'var(--p-primary)' : 'rgba(255,255,255,0.08)' }}
              >
                <div>
                  <h3 className="text-xl font-bold text-white">{p.name}</h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-black text-white">{p.price}</span>
                  </div>
                  <ul className="mt-6 space-y-3 text-sm text-zinc-300 font-medium">
                    {p.features.map((f, fidx) => (
                      <li key={fidx} className="flex items-center gap-2">
                        <LucideIcons.Check className="h-4 w-4" style={{ color: 'var(--p-primary)' }} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  className="mt-8 w-full py-3 rounded-xl font-extrabold text-sm transition-transform hover:scale-102 active:scale-98 cursor-pointer text-white"
                  style={{ backgroundColor: p.isPopular ? 'var(--p-primary)' : 'rgba(255, 255, 255, 0.05)' }}
                >
                  Choose {p.name}
                </button>
              </div>
            ))}
          </div>
        </section>
      );

    case 'faq':
      return (
        <section className="py-24 px-6 sm:px-12 md:px-20 border-b border-white/8 bg-black relative">
          <div className="max-w-3xl mx-auto relative z-10">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-12 text-center">{title}</h2>
            <div className="space-y-4">
              {content.questions?.map((q, idx) => (
                <div key={idx} className="p-6 rounded-xl border border-white/8 bg-white/2 backdrop-blur-md">
                  <h4 className="font-bold text-white text-base mb-2">{q.question}</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed font-semibold">{q.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case 'footer':
      return (
        <footer className="py-12 px-6 sm:px-12 md:px-20 bg-black flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-500 border-t border-white/8 relative z-10">
          <div>
            <h4 className="text-sm font-black text-white mb-1">{title}</h4>
            <p className="font-semibold">{content.copyright}</p>
          </div>
          <div className="flex gap-4 font-semibold">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
          </div>
        </footer>
      );

    default:
      return null;
  }
}
