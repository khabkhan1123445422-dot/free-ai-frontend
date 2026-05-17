import dynamic from 'next/dynamic';

const AIUpscalerTool = dynamic(
  () => import('@/components/tools/image/AIUpscalerTool').then(mod => mod.AIUpscalerTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Image Upscaler | 8K Super Resolution',
  description: 'Upscale images using professional AI models (FSRCNN). Enhance low-resolution photos to high-fidelity 8K quality instantly.',
};

export default function AIUpscalerPage() {
  return <AIUpscalerTool />;
}
