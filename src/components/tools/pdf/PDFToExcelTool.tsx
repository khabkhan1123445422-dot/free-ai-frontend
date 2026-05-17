'use client';

import { useState, useRef } from 'react';
import { Container } from '@/components/ui/Container';
import { Upload, FileText, X, Download, Check, FileType, Lock } from 'lucide-react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';

export function PDFToExcelTool() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
    }
  };

  const convertToExcel = async () => {
    if (!file) return;
    setIsProcessing(true);
    try {
      const res = await apiClient.pdfToExcel(file);
      if (res.success) {
        setResult(res);
      } else {
        setError(res.error || 'Failed to convert PDF to Excel.');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred during conversion.');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadResult = () => {
    if (!result) return;
    const byteCharacters = atob(result.output_b64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = result.output_filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="py-16 md:py-20 relative">
      <Container>
        <Link href="/tools" className="inline-flex items-center gap-2 text-[13px] text-text-muted hover:text-white transition-colors mb-8">
          <span>←</span><span>Back to all tools</span>
        </Link>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[11px] font-bold tracking-wider uppercase mb-4">
            <FileType className="w-3 h-3" />
            <span>PDF to Excel</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">PDF to Excel</h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">Convert PDFs into editable .xlsx files while preserving tables.</p>
        </div>

        {error && (
          <div className="max-w-2xl mx-auto mt-4 bg-red-500/10 border border-red-500/30 rounded-lg px-5 py-4 text-red-400 text-sm">
            {error}
          </div>
        )}

        <div className="max-w-2xl mx-auto">
          {!result ? (
            <div className="flex flex-col gap-6">
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
                onDrop={(e) => { e.preventDefault(); setIsDragging(false); if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]); }}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-lg p-12 text-center transition-all cursor-pointer group ${isDragging ? 'border-white/60 bg-white/5' : 'border-white/20 hover:border-white/40 bg-white/[0.02]'}`}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10">
                  <Upload className="w-8 h-8 text-white/60" />
                </div>
                <h3 className="text-xl font-bold mb-2">{file ? file.name : 'Select PDF File'}</h3>
                <p className="text-text-muted text-sm">{file ? `${(file.size / 1024).toFixed(1)} KB` : 'Drop PDF here or click to browse'}</p>
              </div>
              <input ref={fileInputRef} type="file" accept=".pdf" onChange={handleFileSelect} className="hidden" />

              <button
                onClick={convertToExcel}
                disabled={isProcessing || !file}
                className="w-full px-6 py-4 bg-white text-black font-bold rounded-md hover:bg-white/90 transition-colors text-[15px] disabled:opacity-50"
              >
                {isProcessing ? 'Converting...' : 'Convert to Excel'}
              </button>
            </div>
          ) : (
            <div className="bg-white/[0.02] border border-white/10 rounded-lg p-8 text-center">
               <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-start gap-3 text-left">
                  <Check className="w-5 h-5 text-green-400 mt-1" />
                  <div>
                    <div className="font-bold text-[15px]">Conversion Complete!</div>
                    <div className="text-[13px] text-text-muted">Your Excel document is ready for download.</div>
                  </div>
               </div>
               <div className="p-4 bg-white/5 rounded-lg border border-white/10 mb-6 flex items-center gap-3 text-left">
                  <FileText className="w-6 h-6 text-white/60" />
                  <div>
                    <div className="font-semibold text-[14px]">{result.output_filename}</div>
                    <div className="text-[12px] text-text-dim">Microsoft Excel Document (.xlsx)</div>
                  </div>
               </div>
               <button onClick={downloadResult} className="w-full px-6 py-4 bg-white text-black font-bold rounded-md hover:bg-white/90 transition-colors text-[15px] flex items-center justify-center gap-2 mb-3">
                 <Download className="w-4 h-4" /> Download Excel File
               </button>
               <button onClick={() => { setResult(null); setFile(null); }} className="w-full px-6 py-4 bg-transparent border border-white/20 text-white font-bold rounded-md hover:border-white/40 transition-colors">
                 Convert Another
               </button>
            </div>
          )}
          
          <div className="mt-8 flex items-center justify-center gap-2 text-[12px] text-text-dim">
            <Lock className="w-3 h-3" />
            <span>Secure processing. Files are not stored on our servers.</span>
          </div>
        </div>
      </Container>
    </section>
  );
}

