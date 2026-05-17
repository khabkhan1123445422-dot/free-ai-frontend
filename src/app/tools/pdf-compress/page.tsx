import dynamic from 'next/dynamic';

const PDFCompressTool = dynamic(
  () => import('@/components/tools/pdf/PDFCompressTool').then(mod => mod.PDFCompressTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Compress PDF | Reduce PDF File Size Online',
  description: 'Reduce the file size of your PDF documents without losing quality. Optimized for fast web delivery and email attachments.',
};

export default function PDFCompressPage() {
  return <PDFCompressTool />;
}
