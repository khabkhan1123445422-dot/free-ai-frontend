import dynamic from 'next/dynamic';

const PDFToolsOverview = dynamic(
  () => import('@/components/tools/pdf/PDFToolsOverview').then(mod => mod.PDFToolsOverview),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { CTASection } from '@/components/home/CTASection';
import { PDFHowItWorks } from '@/components/tools/pdf/PDFHowItWorks';
import { PDFWhoIsThisFor } from '@/components/tools/pdf/PDFWhoIsThisFor';
import { PDFFAQ } from '@/components/tools/pdf/PDFFAQ';

export default function PDFToolsPage() {
  return (
    <main className="min-h-screen">
      <PDFToolsOverview />
      <PDFHowItWorks />
      <PDFWhoIsThisFor />
      <PDFFAQ />
      <CTASection />
    </main>
  );
}
