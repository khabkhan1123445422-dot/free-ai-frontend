import dynamic from 'next/dynamic';
import { CTASection } from '@/components/home/CTASection';
import { constructMetadata } from '@/lib/seo/config';
import { ToolJsonLd, FAQJsonLd, BreadcrumbJsonLd } from '@/lib/seo/jsonLd';

export const metadata = constructMetadata({
  title: "Free Password Generator — Create Secure Passwords Instantly",
  description: "Generate strong, secure, and random passwords instantly. Customize length, symbols, and characters. No login required. 100% private and free.",
  canonical: "/tools/password-generator"
});

const PasswordGeneratorTool = dynamic(
  () => import('@/components/tools/utility/PasswordGeneratorTool').then(mod => mod.PasswordGeneratorTool),
  { loading: () => <div className="min-h-screen bg-black" />, ssr: false }
);

export default function PasswordGeneratorPage() {
  return (
    <main className="min-h-screen">
      <ToolJsonLd 
        name="Free Password Generator"
        description="Generate strong, secure, and random passwords instantly with real-time brute-force analysis."
        url="/tools/password-generator"
      />
      <BreadcrumbJsonLd 
        items={[
          { name: "Home", url: "/" },
          { name: "Tools", url: "/tools" },
          { name: "Password Generator", url: "/tools/password-generator" }
        ]}
      />
      <FAQJsonLd 
        questions={[
          { 
            question: "How secure is this password generator?", 
            answer: "Our tool generates high-entropy passwords locally in your browser. It also provides real-time brute-force estimates (Aeon Gauge) to ensure your security." 
          },
          { 
            question: "Do you store my generated passwords?", 
            answer: "No. Everything is processed locally. We never store or see your generated passwords." 
          }
        ]}
      />
      <PasswordGeneratorTool />
      <CTASection />
    </main>
  );
}
