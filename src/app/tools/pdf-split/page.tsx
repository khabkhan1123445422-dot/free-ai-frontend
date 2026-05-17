import dynamic from 'next/dynamic';

const PDFSplitTool = dynamic(
  () => import('@/components/tools/pdf/PDFSplitTool').then(mod => mod.PDFSplitTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { CTASection } from '@/components/home/CTASection';

export default function PDFSplitPage() {
  return (
    <main className="min-h-screen">
      <PDFSplitTool />
      <CTASection />
    </main>
  );
}
