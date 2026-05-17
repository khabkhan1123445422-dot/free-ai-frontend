import dynamic from 'next/dynamic';

const ColorPickerTool = dynamic(
  () => import('@/components/tools/utility/ColorPickerTool').then(mod => mod.ColorPickerTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { CTASection } from '@/components/home/CTASection';

export default function ColorPickerPage() {
  return (
    <main className="min-h-screen">
      <ColorPickerTool />
      <CTASection />
    </main>
  );
}
