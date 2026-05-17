'use client';

import { useState, useRef } from 'react';
import { Container } from '@/components/ui/Container';
import { Upload, FileText, X, Download, Check, Droplet, Lock, Image as ImageIcon, Type } from 'lucide-react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';

export function PDFWatermarkTool() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [watermarkType, setWatermarkType] = useState<'text' | 'image'>('text');
  const [text, setText] = useState('CONFIDENTIAL');
  const [watermarkImage, setWatermarkImage] = useState<File | null>(null);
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

  const watermarkPDF = async () => {
    if (!file) return;
    if (watermarkType === 'text' && !text) return;
    if (watermarkType === 'image' && !watermarkImage) return;

    setIsProcessing(true);
    try {
      let res;
      if (watermarkType === 'text') {
        res = await apiClient.watermarkPDF(file, text);
      } else {
        res = await apiClient.watermarkPDFImage(file, watermarkImage!);
      }

      if (res.success) {
        setResult(res);
      } else {
        setError(res.error || 'Failed to watermark PDF.');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred during watermarking.');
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
    const blob = new Blob([byteArray], { type: 'application/pdf' });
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
            <Droplet className="w-3 h-3" />
            <span>PDF Watermark</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">Watermark PDF</h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">Add a professional text watermark to every page of your PDF.</p>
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

              <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                <div className="flex gap-4 mb-6">
                  <button
                    onClick={() => setWatermarkType('text')}
                    className={`flex-1 py-3 px-4 rounded-md border flex items-center justify-center gap-2 transition-all ${
                      watermarkType === 'text' ? 'bg-white text-black border-white' : 'bg-transparent text-white border-white/10 hover:border-white/30'
                    }`}
                  >
                    <Type className="w-4 h-4" />
                    <span className="text-sm font-bold">Text</span>
                  </button>
                  <button
                    onClick={() => setWatermarkType('image')}
                    className={`flex-1 py-3 px-4 rounded-md border flex items-center justify-center gap-2 transition-all ${
                      watermarkType === 'image' ? 'bg-white text-black border-white' : 'bg-transparent text-white border-white/10 hover:border-white/30'
                    }`}
                  >
                    <ImageIcon className="w-4 h-4" />
                    <span className="text-sm font-bold">Image</span>
                  </button>
                </div>

                {watermarkType === 'text' ? (
                  <div>
                    <label className="block text-sm font-semibold mb-3 text-text-muted">Watermark Text</label>
                    <input
                      type="text"
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder="e.g. CONFIDENTIAL"
                      className="w-full px-4 py-3 bg-black border border-white/10 rounded-lg focus:outline-none focus:border-white/30 text-white"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-semibold mb-3 text-text-muted">Watermark Image</label>
                    <div
                      onClick={() => {
                        const input = document.createElement('input');
                        input.type = 'file';
                        input.accept = 'image/*';
                        input.onchange = (e: any) => {
                          if (e.target.files?.[0]) setWatermarkImage(e.target.files[0]);
                        };
                        input.click();
                      }}
                      className="border border-dashed border-white/20 rounded-lg p-4 text-center cursor-pointer hover:border-white/40 transition-all bg-white/[0.02]"
                    >
                      {watermarkImage ? (
                        <div className="flex items-center justify-center gap-2 text-sm text-white">
                          <Check className="w-4 h-4 text-green-400" />
                          {watermarkImage.name}
                        </div>
                      ) : (
                        <div className="text-sm text-text-muted">Click to select watermark image</div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={watermarkPDF}
                disabled={isProcessing || !file || (watermarkType === 'text' && !text) || (watermarkType === 'image' && !watermarkImage)}
                className="w-full px-6 py-4 bg-white text-black font-bold rounded-md hover:bg-white/90 transition-colors text-[15px] disabled:opacity-50"
              >
                {isProcessing ? 'Adding Watermark...' : 'Watermark PDF'}
              </button>
            </div>
          ) : (
            <div className="bg-white/[0.02] border border-white/10 rounded-lg p-8 text-center">
               <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-start gap-3 text-left">
                  <Check className="w-5 h-5 text-green-400 mt-1" />
                  <div>
                    <div className="font-bold text-[15px]">Watermark Added!</div>
                    <div className="text-[13px] text-text-muted">Your PDF has been watermarked with &quot;{text}&quot;.</div>
                  </div>
               </div>
               <div className="p-4 bg-white/5 rounded-lg border border-white/10 mb-6 flex items-center gap-3 text-left">
                  <FileText className="w-6 h-6 text-white/60" />
                  <div>
                    <div className="font-semibold text-[14px]">{result.output_filename}</div>
                    <div className="text-[12px] text-text-dim">Ready for download</div>
                  </div>
               </div>
               <button onClick={downloadResult} className="w-full px-6 py-4 bg-white text-black font-bold rounded-md hover:bg-white/90 transition-colors text-[15px] flex items-center justify-center gap-2 mb-3">
                 <Download className="w-4 h-4" /> Download Watermarked PDF
               </button>
               <button onClick={() => { setResult(null); setFile(null); }} className="w-full px-6 py-4 bg-transparent border border-white/20 text-white font-bold rounded-md hover:border-white/40 transition-colors">
                 Watermark Another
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

