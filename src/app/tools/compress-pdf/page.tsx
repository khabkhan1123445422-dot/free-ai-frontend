import dynamic from 'next/dynamic';

const PDFCompressTool = dynamic(
  () => import('@/components/tools/pdf/PDFCompressTool').then(mod => mod.PDFCompressTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { CTASection } from '@/components/home/CTASection';

export default function CompressPDFPage() {
  return (
    <main className="min-h-screen">
      <PDFCompressTool />
      <CTASection />
    </main>
  );
}
