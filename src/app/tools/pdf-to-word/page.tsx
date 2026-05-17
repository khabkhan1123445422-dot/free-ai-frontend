import dynamic from 'next/dynamic';

const PDFToWordTool = dynamic(
  () => import('@/components/tools/pdf/PDFToWordTool').then(mod => mod.PDFToWordTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PDF to Word | Convert PDF to Editable DOCX',
  description: 'Convert your PDF files to editable Microsoft Word documents instantly. High accuracy text and layout preservation.',
};

export default function PDFToWordPage() {
  return <PDFToWordTool />;
}
