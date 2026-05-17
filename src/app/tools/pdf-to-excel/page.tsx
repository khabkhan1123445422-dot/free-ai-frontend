import dynamic from 'next/dynamic';

const PDFToExcelTool = dynamic(
  () => import('@/components/tools/pdf/PDFToExcelTool').then(mod => mod.PDFToExcelTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);

import { CTASection } from '@/components/home/CTASection';

export default function PDFToExcelPage() {
  return (
    <main className="min-h-screen">
      <PDFToExcelTool />
      <CTASection />
    </main>
  );
}
