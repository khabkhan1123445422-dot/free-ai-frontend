import dynamic from 'next/dynamic';

const PDFWatermarkTool = dynamic(
  () => import('@/components/tools/pdf/PDFWatermarkTool').then(mod => mod.PDFWatermarkTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { CTASection } from '@/components/home/CTASection';

export default function WatermarkPDFPage() {
  return (
    <main className="min-h-screen">
      <PDFWatermarkTool />
      <CTASection />
    </main>
  );
}
