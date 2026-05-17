import dynamic from 'next/dynamic';

const ExcelToPDFTool = dynamic(
  () => import('@/components/tools/pdf/ExcelToPDFTool').then(mod => mod.ExcelToPDFTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);

import { CTASection } from '@/components/home/CTASection';

export default function ExcelToPDFPage() {
  return (
    <main className="min-h-screen">
      <ExcelToPDFTool />
      <CTASection />
    </main>
  );
}
