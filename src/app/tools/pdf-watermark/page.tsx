import dynamic from 'next/dynamic';

const PDFWatermarkTool = dynamic(
  () => import('@/components/tools/pdf/PDFWatermarkTool').then(mod => mod.PDFWatermarkTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Watermark PDF | Add Watermarks to PDF Online',
  description: 'Add text or image watermarks to your PDF documents. Protect your intellectual property with custom branding.',
};

export default function PDFWatermarkPage() {
  return <PDFWatermarkTool />;
}
