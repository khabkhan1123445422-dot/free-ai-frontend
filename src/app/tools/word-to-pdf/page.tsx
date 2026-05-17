import dynamic from 'next/dynamic';

const WordToPDFTool = dynamic(
  () => import('@/components/tools/pdf/WordToPDFTool').then(mod => mod.WordToPDFTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Word to PDF | Convert DOCX to PDF Online',
  description: 'Convert Microsoft Word documents to PDF format instantly. Preserve your original layout and formatting.',
};

export default function WordToPDFPage() {
  return <WordToPDFTool />;
}
