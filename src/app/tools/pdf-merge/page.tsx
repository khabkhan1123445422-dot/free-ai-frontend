import dynamic from 'next/dynamic';

const PDFMergeTool = dynamic(
  () => import('@/components/tools/pdf/PDFMergeTool').then(mod => mod.PDFMergeTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { CTASection } from '@/components/home/CTASection';

export default function PDFMergePage() {
  return (
    <main className="min-h-screen">
      <PDFMergeTool />
      <CTASection />
    </main>
  );
}
