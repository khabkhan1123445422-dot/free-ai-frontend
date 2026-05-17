import dynamic from 'next/dynamic';

const CodeFormatterTool = dynamic(
  () => import('@/components/tools/code/CodeFormatterTool').then(mod => mod.CodeFormatterTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { CTASection } from '@/components/home/CTASection';

export default function CodeFormatterPage() {
  return (
    <main className="min-h-screen">
      <CodeFormatterTool />
      <CTASection />
    </main>
  );
}
