import dynamic from 'next/dynamic';

const WordCounterTool = dynamic(
  () => import('@/components/tools/utility/WordCounterTool').then(mod => mod.WordCounterTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { CTASection } from '@/components/home/CTASection';

export default function WordCounterPage() {
  return (
    <main className="min-h-screen">
      <WordCounterTool />
      <CTASection />
    </main>
  );
}
