import dynamic from 'next/dynamic';

const ImageConverterTool = dynamic(
  () => import('@/components/tools/image/ImageConverterTool').then(mod => mod.ImageConverterTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { CTASection } from '@/components/home/CTASection';

export default function ImageConverterPage() {
  return (
    <main className="min-h-screen">
      <ImageConverterTool />
      <CTASection />
    </main>
  );
}
