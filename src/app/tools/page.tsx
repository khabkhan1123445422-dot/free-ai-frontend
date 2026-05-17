import dynamic from 'next/dynamic';

const AllToolsPage = dynamic(
  () => import('@/components/tools/AllToolsPage').then(mod => mod.AllToolsPage),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { UseCases } from '@/components/home/UseCases';
import { Features } from '@/components/home/Features';
import { FAQ } from '@/components/home/FAQ';
import { CTASection } from '@/components/home/CTASection';

export default function ToolsPage() {
  return (
    <main className="min-h-screen">
      <AllToolsPage />
      <UseCases />
      <Features />
      <FAQ />
      <CTASection />
    </main>
  );
}
