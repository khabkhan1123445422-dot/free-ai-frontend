import dynamic from 'next/dynamic';

const PDFPasswordTool = dynamic(
  () => import('@/components/tools/pdf/PDFPasswordTool').then(mod => mod.PDFPasswordTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { CTASection } from '@/components/home/CTASection';

export default function ProtectPDFPage() {
  return (
    <main className="min-h-screen">
      <PDFPasswordTool mode="protect" />
      <CTASection />
    </main>
  );
}
