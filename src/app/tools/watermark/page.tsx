import dynamic from 'next/dynamic';

const WatermarkTool = dynamic(
  () => import('@/components/tools/image/WatermarkTool').then(mod => mod.WatermarkTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { CTASection } from '@/components/home/CTASection';

export default function WatermarkPage() {
  return (
    <main className="min-h-screen">
      <WatermarkTool />
      <CTASection />
    </main>
  );
}
