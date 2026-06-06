import { ProjectLayout } from '@/store/useEditorStore';
import JSZip from 'jszip';

// Helper to sanitize classnames/styles
function getTailwindConfigString(layout: ProjectLayout) {
  const { theme } = layout;
  return `module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "${theme.primary}",
        secondary: "${theme.secondary}",
        accent: "${theme.accent || theme.secondary}",
        background: "${theme.background}",
        text: "${theme.text}",
      },
    },
  },
  plugins: [],
};`;
}

export function exportToJson(layout: ProjectLayout) {
  const dataStr = JSON.stringify(layout, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${layout.navigation.logo.toLowerCase().replace(/\s+/g, '-')}-config.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportToHtml(layout: ProjectLayout): string {
  const { theme, navigation, sections } = layout;

  const sectionsHtml = sections.map(sec => {
    const { type, title, subtitle, ctaText, content } = sec;
    
    if (type === 'hero') {
      return `
      <section class="py-24 px-6 md:px-20 flex flex-col md:flex-row items-center gap-12 border-b border-white/5">
        <div class="flex-1 space-y-6">
          ${content.heroBadge ? `<span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-(--primary)">${content.heroBadge}</span>` : ''}
          <h1 class="text-4xl sm:text-5xl font-extrabold text-white leading-tight">${title}</h1>
          ${subtitle ? `<p class="text-gray-400 text-lg">${subtitle}</p>` : ''}
          ${ctaText ? `<button class="px-6 py-3 rounded-xl font-bold text-sm bg-(--primary) text-white">${ctaText}</button>` : ''}
        </div>
        ${content.imageSrc ? `<div class="flex-1 w-full max-w-lg aspect-video rounded-2xl overflow-hidden bg-white/5"><img src="${content.imageSrc}" class="w-full h-full object-cover"></div>` : ''}
      </section>`;
    }
    
    if (type === 'features') {
      const itemsHtml = content.items?.map(item => `
        <div class="p-6 rounded-2xl border border-white/5 bg-white/2">
          <h3 class="text-lg font-bold text-white mb-2">${item.title}</h3>
          <p class="text-sm text-gray-400 leading-relaxed">${item.description}</p>
        </div>
      `).join('') || '';

      return `
      <section class="py-24 px-6 md:px-20 border-b border-white/5">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <h2 class="text-3xl font-extrabold text-white">${title}</h2>
          ${subtitle ? `<p class="text-gray-400 mt-2">${subtitle}</p>` : ''}
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">${itemsHtml}</div>
      </section>`;
    }

    if (type === 'testimonials') {
      const listHtml = content.testimonials?.map(t => `
        <div class="p-8 rounded-2xl border border-white/5 bg-white/2 flex flex-col justify-between">
          <p class="text-gray-300 italic mb-6">"${t.comment}"</p>
          <div>
            <h4 class="text-sm font-bold text-white">${t.name}</h4>
            <p class="text-xs text-gray-500">${t.role}</p>
          </div>
        </div>
      `).join('') || '';

      return `
      <section class="py-24 px-6 md:px-20 border-b border-white/5">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <h2 class="text-3xl font-extrabold text-white">${title}</h2>
          ${subtitle ? `<p class="text-gray-400 mt-2">${subtitle}</p>` : ''}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">${listHtml}</div>
      </section>`;
    }

    if (type === 'pricing') {
      const plansHtml = content.plans?.map(p => `
        <div class="p-8 rounded-2xl border flex flex-col justify-between bg-white/2 ${p.isPopular ? 'border-(--primary)' : 'border-white/5'}">
          <div>
            <h3 class="text-xl font-bold text-white">${p.name}</h3>
            <span class="text-4xl font-extrabold text-white block mt-4">${p.price}</span>
            <ul class="mt-6 space-y-3 text-sm text-gray-300">
              ${p.features.map(f => `<li>✓ ${f}</li>`).join('')}
            </ul>
          </div>
          <button class="mt-8 w-full py-2.5 rounded-xl font-bold text-sm bg-(--primary) text-white">Choose ${p.name}</button>
        </div>
      `).join('') || '';

      return `
      <section class="py-24 px-6 md:px-20 border-b border-white/5">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <h2 class="text-3xl font-extrabold text-white">${title}</h2>
          ${subtitle ? `<p class="text-gray-400 mt-2">${subtitle}</p>` : ''}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">${plansHtml}</div>
      </section>`;
    }

    if (type === 'faq') {
      const qHtml = content.questions?.map(q => `
        <div class="p-6 rounded-xl border border-white/5 bg-white/1">
          <h4 class="font-bold text-white mb-2">${q.question}</h4>
          <p class="text-sm text-gray-400">${q.answer}</p>
        </div>
      `).join('') || '';

      return `
      <section class="py-24 px-6 md:px-20 border-b border-white/5">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-3xl font-extrabold text-white mb-12 text-center">${title}</h2>
          <div class="space-y-4">${qHtml}</div>
        </div>
      </section>`;
    }

    if (type === 'footer') {
      return `
      <footer class="py-12 px-6 md:px-20 bg-black/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <div>
          <h4 class="text-sm font-extrabold text-white mb-1">${title}</h4>
          <p>${content.copyright}</p>
        </div>
        <div class="flex gap-4">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </footer>`;
    }

    return '';
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${navigation.logo}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=Inter:wght@300;400;600;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: ${theme.primary};
      --secondary: ${theme.secondary};
      --background: ${theme.background};
      --text: ${theme.text};
    }
    body {
      background-color: var(--background);
      color: var(--text);
      font-family: '${theme.fontFamily}', sans-serif;
    }
  </style>
</head>
<body class="antialiased">
  <header class="border-b border-white/5 py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 bg-black/40 backdrop-blur-md z-30">
    <div class="font-extrabold text-xl tracking-tight text-white flex items-center gap-2">
      ⚡ ${navigation.logo}
    </div>
    <nav class="hidden sm:flex items-center gap-6 text-sm font-medium text-gray-300">
      ${navigation.links.map(link => `<a href="${link.href}" class="hover:text-white transition-colors">${link.label}</a>`).join('')}
    </nav>
    <button class="px-4 py-2 rounded-full text-xs font-bold text-white bg-(--primary)">Get Started</button>
  </header>

  <main>
    ${sectionsHtml}
  </main>
</body>
</html>`;
}

export function exportToReactComponent(layout: ProjectLayout): string {
  const { theme, navigation, sections } = layout;

  return `import React from 'react';
import * as LucideIcons from 'lucide-react';

export default function GeneratedPage() {
  return (
    <div className="min-h-screen text-[#f5f5f7] bg-bg-darker antialiased" style={{ fontFamily: '${theme.fontFamily}' }}>
      {/* Header */}
      <header className="border-b border-white/5 py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 bg-black/40 backdrop-blur-md z-30">
        <div className="font-extrabold text-xl tracking-tight text-white flex items-center gap-2">
          <LucideIcons.Sparkles className="h-5 w-5 text-[${theme.primary}]" />
          ${navigation.logo}
        </div>
        <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-gray-300">
          ${navigation.links.map(l => `<a key="${l.label}" href="${l.href}" className="hover:text-white transition-colors">${l.label}</a>`).join('\n          ')}
        </nav>
        <button className="px-4 py-2 rounded-full text-xs font-bold text-white bg-[${theme.primary}]">
          Get Started
        </button>
      </header>

      {/* Main Sections */}
      <main>
        ${sections.map(s => {
          if (s.type === 'hero') {
            return `
        {/* Hero Section */}
        <section className="py-24 px-6 md:px-20 flex flex-col md:flex-row items-center gap-12 border-b border-white/5">
          <div className="flex-1 space-y-6">
            ${s.content.heroBadge ? `<span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-[${theme.primary}]">${s.content.heroBadge}</span>` : ''}
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">${s.title}</h1>
            <p className="text-gray-400 text-lg">${s.subtitle || ''}</p>
            ${s.ctaText ? `<button className="px-6 py-3 rounded-xl font-bold text-sm text-white bg-[${theme.primary}]">${s.ctaText}</button>` : ''}
          </div>
          ${s.content.imageSrc ? `<div className="flex-1 w-full max-w-lg aspect-video rounded-2xl overflow-hidden bg-white/5"><img src="${s.content.imageSrc}" className="w-full h-full object-cover" /></div>` : ''}
        </section>`;
          }

          if (s.type === 'features') {
            return `
        {/* Features Section */}
        <section className="py-24 px-6 md:px-20 border-b border-white/5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-white">${s.title}</h2>
            <p className="text-gray-400 mt-2">${s.subtitle || ''}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            ${s.content.items?.map(item => `
            <div key="${item.title}" className="p-6 rounded-2xl border border-white/5 bg-white/2">
              <h3 className="text-lg font-bold text-white mb-2">${item.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">${item.description}</p>
            </div>`).join('')}
          </div>
        </section>`;
          }

          if (s.type === 'pricing') {
            return `
        {/* Pricing Section */}
        <section className="py-24 px-6 md:px-20 border-b border-white/5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-white">${s.title}</h2>
            <p className="text-gray-400 mt-2">${s.subtitle || ''}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            ${s.content.plans?.map(p => `
            <div key="${p.name}" className="p-8 rounded-2xl border flex flex-col justify-between bg-white/2 ${p.isPopular ? 'border-(--primary)' : 'border-white/5'}">
              <div>
                <h3 className="text-xl font-bold text-white">${p.name}</h3>
                <span className="text-4xl font-extrabold text-white block mt-4">${p.price}</span>
                <ul className="mt-6 space-y-3 text-sm text-gray-300">
                  {${JSON.stringify(p.features)}.map(f => <li key={f}>✓ {f}</li>)}
                </ul>
              </div>
              <button className="mt-8 w-full py-2.5 rounded-xl font-bold text-sm text-white bg-(--primary)">Choose {p.name}</button>
            </div>`).join('')}
          </div>
        </section>`;
          }

          if (s.type === 'faq') {
            return `
        {/* FAQ Section */}
        <section className="py-24 px-6 md:px-20 border-b border-white/5">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-extrabold text-white mb-12 text-center">${s.title}</h2>
            <div className="space-y-4">
              ${s.content.questions?.map(q => `
              <div key="${q.question}" className="p-6 rounded-xl border border-white/5 bg-white/1">
                <h4 className="font-bold text-white mb-2">${q.question}</h4>
                <p className="text-sm text-gray-400">${q.answer}</p>
              </div>`).join('')}
            </div>
          </div>
        </section>`;
          }

          if (s.type === 'footer') {
            return `
        {/* Footer Section */}
        <footer className="py-12 px-6 md:px-20 bg-black/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <div>
            <h4 className="text-sm font-extrabold text-white mb-1">${s.title}</h4>
            <p>${s.content.copyright}</p>
          </div>
          <div className="flex gap-4">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </footer>`;
          }

          return '';
        }).join('\n')}
      </main>
    </div>
  );
}
`;
}

export async function exportToNextJsProject(layout: ProjectLayout) {
  const zip = new JSZip();

  // 1. package.json
  const packageJson = {
    name: "prompt2site-exported-app",
    version: "0.1.0",
    private: true,
    scripts: {
      dev: "next dev",
      build: "next build",
      start: "next start"
    },
    dependencies: {
      next: "^15.0.0",
      react: "^19.0.0",
      "react-dom": "^19.0.0",
      "lucide-react": "^0.400.0"
    },
    devDependencies: {
      typescript: "^5",
      "@types/node": "^20",
      "@types/react": "^19",
      "@types/react-dom": "^19",
      tailwindcss: "^4",
      "@tailwindcss/postcss": "^4"
    }
  };
  zip.file("package.json", JSON.stringify(packageJson, null, 2));

  // 2. postcss.config.mjs
  zip.file("postcss.config.mjs", `export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};`);

  // 3. src/app/globals.css
  const globalsCss = `@import "tailwindcss";

@theme {
  --color-primary-custom: ${layout.theme.primary};
  --color-secondary-custom: ${layout.theme.secondary};
}

body {
  background-color: ${layout.theme.background};
  color: ${layout.theme.text};
  font-family: '${layout.theme.fontFamily}', sans-serif;
}`;
  zip.file("src/app/globals.css", globalsCss);

  // 4. src/app/layout.tsx
  const layoutTsx = `import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "${layout.navigation.logo}",
  description: "Generated by Prompt2Site",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}`;
  zip.file("src/app/layout.tsx", layoutTsx);

  // 5. src/app/page.tsx
  const pageTsx = exportToReactComponent(layout);
  zip.file("src/app/page.tsx", pageTsx);

  // 6. tsconfig.json
  const tsconfig = {
    compilerOptions: {
      target: "es5",
      lib: ["dom", "dom.iterable", "esnext"],
      allowJs: true,
      skipLibCheck: true,
      strict: true,
      noEmit: true,
      esModuleInterop: true,
      module: "esnext",
      moduleResolution: "node",
      resolveJsonModule: true,
      isolatedModules: true,
      jsx: "preserve",
      incremental: true,
      plugins: [{ name: "next" }],
      paths: {
        "@/*": ["./src/*"]
      }
    },
    include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
    exclude: ["node_modules"]
  };
  zip.file("tsconfig.json", JSON.stringify(tsconfig, null, 2));

  // Generate ZIP
  const content = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(content);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${layout.navigation.logo.toLowerCase().replace(/\s+/g, '-')}-nextjs-project.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
