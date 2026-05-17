import dynamic from 'next/dynamic';

const EPUBToPDFTool = dynamic(
  () => import('@/components/tools/pdf/EPUBToPDFTool').then(mod => mod.EPUBToPDFTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'EPUB to PDF | Convert Ebooks to PDF',
  description: 'Convert EPUB ebook files to PDF format for easy reading on any device. Fast, free, and secure.',
};

export default function EPUBToPDFPage() {
  return <EPUBToPDFTool />;
}
