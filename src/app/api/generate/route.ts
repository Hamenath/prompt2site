import { NextResponse } from 'next/server';
import { genAI, SYSTEM_INSTRUCTION } from '@/lib/gemini';

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();

    if (!genAI) {
      console.warn("GEMINI_API_KEY is not defined. Returning pre-configured mock website structure based on prompt.");
      const mockResult = generateMockWebsite(prompt || 'Create a premium SaaS landing page.');
      return NextResponse.json({ success: true, data: mockResult });
    }

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      generationConfig: {
        responseMimeType: 'application/json',
      },
    });

    const userPrompt = `
Generate a website layout and content structure from the following natural language description:
"${prompt}"

Determine appropriate color palettes, theme structure, brand name/logo, layouts, sections (such as Hero, Features, Testimonials, Pricing, FAQ, Footer), and typography based entirely on the description.
Return ONLY valid JSON output.
`;

    const chatResult = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      systemInstruction: SYSTEM_INSTRUCTION,
    });

    const text = chatResult.response.text();
    const parsedData = JSON.parse(text);

    return NextResponse.json({ success: true, data: parsedData });
  } catch (error: any) {
    console.error("Gemini Generation Error: ", error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to generate website.' },
      { status: 500 }
    );
  }
}

function generateMockWebsite(prompt: string) {
  let name = 'Aether Flow';
  let type = 'SaaS Platform';
  let industry = 'Technology';
  let style = 'modern';
  let primary = '#a855f7'; // Purple
  let secondary = '#3b82f6'; // Blue
  let bg = '#030303';
  let text = '#f5f5f7';

  const lowerPrompt = prompt.toLowerCase();
  
  // Try to find custom name
  const nameMatch = prompt.match(/called\s+["']?([^"'\s,.]+)/i) || prompt.match(/name\s+["']?([^"'\s,.]+)/i);
  if (nameMatch && nameMatch[1]) {
    name = nameMatch[1];
  }

  if (lowerPrompt.includes('green') || lowerPrompt.includes('emerald') || lowerPrompt.includes('teal')) {
    primary = '#10b981';
    secondary = '#06b6d4';
  } else if (lowerPrompt.includes('red') || lowerPrompt.includes('crimson') || lowerPrompt.includes('orange')) {
    primary = '#ef4444';
    secondary = '#f97316';
  } else if (lowerPrompt.includes('blue') || lowerPrompt.includes('indigo') || lowerPrompt.includes('sky')) {
    primary = '#3b82f6';
    secondary = '#6366f1';
  }

  if (lowerPrompt.includes('portfolio') || lowerPrompt.includes('agency') || lowerPrompt.includes('personal')) {
    type = 'Creative Portfolio';
    industry = 'Design & Art';
    style = 'minimal';
  }

  return {
    theme: {
      primary,
      secondary,
      accent: secondary,
      background: bg,
      text,
      fontFamily: style === 'minimal' ? 'Inter' : 'Outfit'
    },
    navigation: {
      logo: name,
      links: [
        { label: 'Features', href: '#features' },
        { label: 'Showcase', href: '#showcase' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'FAQ', href: '#faq' }
      ]
    },
    sections: [
      {
        id: 'hero-sec',
        type: 'hero',
        title: `Next Generation ${type} for ${name}`,
        subtitle: `Streamlining ${industry} operations using AI-driven tools. Built for scalability and design excellence.`,
        layoutStyle: 'split',
        ctaText: 'Start Free Trial',
        ctaLink: '#pricing',
        content: {
          heroBadge: 'AI Generated Template',
          imageSrc: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
        }
      },
      {
        id: 'features-sec',
        type: 'features',
        title: 'Core Features',
        subtitle: 'Engineered for performance and modern web workflows.',
        layoutStyle: 'grid',
        content: {
          items: [
            { title: 'Lightning Fast', description: 'Optimized server-rendered components loaded in milliseconds.', icon: 'Zap' },
            { title: 'Clean Architecture', description: 'Fully scalable Next.js and TypeScript project layout.', icon: 'Layers' },
            { title: 'Type Safe', description: 'Comprehensive interfaces ensuring build-time protection.', icon: 'Shield' }
          ]
        }
      },
      {
        id: 'testimonials-sec',
        type: 'testimonials',
        title: 'Loved by Teams Everywhere',
        subtitle: 'Here is what industry leaders say about our platform.',
        layoutStyle: 'card',
        content: {
          testimonials: [
            { name: 'Sarah Connor', role: 'CTO, TechCorp', comment: 'This template drastically cut down our launching timeline. Code exports were modular and instantly readable.', rating: 5 },
            { name: 'John Doe', role: 'Lead Architect, DevGroup', comment: 'The design quality is top notch. Apple-grade glassmorphism transitions out-of-the-box.', rating: 5 }
          ]
        }
      },
      {
        id: 'pricing-sec',
        type: 'pricing',
        title: 'Flexible Pricing Plans',
        subtitle: 'Start building with a subscription that suits your pace.',
        layoutStyle: 'grid',
        content: {
          plans: [
            { name: 'Starter', price: '$9', features: ['Core components', 'Cloud sync', 'Email support'], isPopular: false },
            { name: 'Enterprise', price: '$29', features: ['All components', 'Next.js export', 'Priority support'], isPopular: true }
          ]
        }
      },
      {
        id: 'faq-sec',
        type: 'faq',
        title: 'Frequently Asked Questions',
        layoutStyle: 'stack',
        content: {
          questions: [
            { question: 'Is the exported code fully responsive?', answer: 'Yes, all sections are designed with responsive Tailwind classes, from phone layouts to wide screens.' },
            { question: 'Can I change theme colors later?', answer: 'Yes, you can edit primary colors globally or customize specific sections using the interactive builder.' }
          ]
        }
      },
      {
        id: 'footer-sec',
        type: 'footer',
        title: name,
        layoutStyle: 'grid',
        content: {
          copyright: `© ${new Date().getFullYear()} ${name}. Powered by Prompt2Site.`
        }
      }
    ]
  };
}
