import dynamic from 'next/dynamic';

const PDFPasswordTool = dynamic(
  () => import('@/components/tools/pdf/PDFPasswordTool').then(mod => mod.PDFPasswordTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Protect PDF | Add Password to PDF Online',
  description: 'Secure your PDF files with password protection. Add strong encryption to your sensitive documents for free.',
};

export default function PDFProtectPage() {
  return <PDFPasswordTool mode="protect" />;
}
