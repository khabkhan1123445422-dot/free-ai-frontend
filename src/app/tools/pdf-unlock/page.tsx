import dynamic from 'next/dynamic';

const PDFPasswordTool = dynamic(
  () => import('@/components/tools/pdf/PDFPasswordTool').then(mod => mod.PDFPasswordTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Unlock PDF | Remove PDF Password Protection',
  description: 'Remove password protection and restrictions from your PDF files instantly. Fast and secure browser-side processing.',
};

export default function PDFUnlockPage() {
  return <PDFPasswordTool mode="unlock" />;
}
