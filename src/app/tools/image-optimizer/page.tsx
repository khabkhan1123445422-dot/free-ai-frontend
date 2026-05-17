import dynamic from 'next/dynamic';

const ImageOptimizerTool = dynamic(
  () => import('@/components/tools/image/ImageOptimizerTool').then(mod => mod.ImageOptimizerTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { CTASection } from '@/components/home/CTASection';

export default function ImageOptimizerPage() {
  return (
    <main className="min-h-screen">
      <ImageOptimizerTool />
      <CTASection />
    </main>
  );
}
