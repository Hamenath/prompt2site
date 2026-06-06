import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import LenisProvider from "@/components/LenisProvider";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Prompt2Site | Premium AI-Powered Instant Website Builder",
  description: "Describe your brand in natural language and generate premium, fully responsive, and highly interactive websites with AI instantly. Built for SaaS, startups, and creators.",
  keywords: ["AI Website Builder", "Prompt to website", "SaaS website creator", "Tailwind CSS export", "GSAP animations"],
  authors: [{ name: "Prompt2Site Team" }],
  openGraph: {
    title: "Prompt2Site - Generate Premium Websites with AI",
    description: "Instantly create, customize, and export websites using simple natural language prompts.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} dark scroll-smooth`}>
      <body className="bg-bg-darker text-foreground antialiased selection:bg-primary-500 selection:text-white relative">
        <div className="noise-overlay" />
        <AuthProvider>
          <LenisProvider>
            {children}
          </LenisProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
