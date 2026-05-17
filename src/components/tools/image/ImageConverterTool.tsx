'use client';

import { useState, useRef } from 'react';
import { Container } from '@/components/ui/Container';
import { Upload, RefreshCw, Download, Check, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';

export function ImageConverterTool() {
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState('PNG');
  const [result, setResult] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
      setError('');
    }
  };

  const convertImage = async () => {
    if (!file) return;
    setIsProcessing(true);
    setError('');
    try {
      // Reuse image-optimizer for conversion
      const res = await apiClient.optimizeImage(file, 100, format);
      if (res.success) {
        setResult(res);
      } else {
        setError(res.error || 'Failed to convert image.');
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
    const link = document.createElement('a');
    link.href = `data:image/${result.output_format.toLowerCase()};base64,${result.output_b64}`;
    link.download = result.output_filename;
    link.click();
  };

  return (
    <section className="py-16 md:py-20 relative">
      <Container>
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 text-[13px] text-text-muted hover:text-white transition-colors mb-8"
        >
          <span>←</span>
          <span>Back to all tools</span>
        </Link>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[11px] font-bold tracking-wider uppercase mb-4">
            <RefreshCw className="w-3 h-3" />
            <span>Image Converter</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            Convert Image Format
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Convert images between PNG, JPG, WEBP and more instantly.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            {!result ? (
              <div className="flex flex-col gap-6">
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                      setFile(e.dataTransfer.files[0]);
                      setResult(null);
                    }
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-lg p-12 text-center transition-all cursor-pointer group ${
                    isDragging ? 'border-white/60 bg-white/5' : 'border-white/20 hover:border-white/40 bg-white/[0.02]'
                  }`}
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                    {file ? <ImageIcon className="w-8 h-8 text-white/60" /> : <Upload className="w-8 h-8 text-white/60" />}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{file ? file.name : 'Select Image File'}</h3>
                  <p className="text-text-muted mb-4 text-sm">
                    {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : 'Drop image here or click to browse'}
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg, image/png, image/webp"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                  <h3 className="font-bold mb-4">Conversion Settings</h3>
                  
                  <div className="mb-6">
                    <label className="block text-sm mb-2 text-text-muted">Target Format</label>
                    <select
                      value={format}
                      onChange={(e) => setFormat(e.target.value)}
                      className="w-full p-3 bg-black border border-white/10 rounded-lg text-white focus:outline-none focus:border-white/30"
                    >
                      <option value="PNG">PNG</option>
                      <option value="JPEG">JPEG (JPG)</option>
                      <option value="WEBP">WEBP (Web Optimized)</option>
                      <option value="AVIF">AVIF (Next-Gen High Efficiency)</option>
                      <option value="TIFF">TIFF (Premium Lossless)</option>
                      <option value="BMP">BMP (Uncompressed)</option>
                      <option value="ICO">ICO (Windows Icon)</option>
                      <option value="GIF">GIF (Standard)</option>
                    </select>
                  </div>

                  <button
                    onClick={convertImage}
                    disabled={isProcessing || !file}
                    className="w-full px-6 py-4 bg-white text-black font-bold rounded-md hover:bg-white/90 transition-colors text-[15px] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? 'Converting...' : 'Convert Image'}
                  </button>
                  {error && <p className="text-red-400 mt-2 text-sm text-center">{error}</p>}
                </div>
              </div>
            ) : (
              <div className="bg-white/[0.02] border border-white/10 rounded-lg p-8 text-center">
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-start gap-3 text-left">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-[15px] mb-1">Conversion Complete!</div>
                    <div className="text-[13px] text-text-muted">
                      Ready to download in {result.output_format} format
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 flex-col">
                  <button
                    onClick={downloadResult}
                    className="w-full px-6 py-4 bg-white text-black font-bold rounded-md hover:bg-white/90 transition-colors text-[15px] flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" /> Download {result.output_format}
                  </button>
                  <button
                    onClick={() => { setResult(null); setFile(null); }}
                    className="w-full px-6 py-4 bg-transparent border border-white/20 text-white font-bold rounded-md hover:border-white/40 transition-colors text-[15px]"
                  >
                    Convert Another
                  </button>
                </div>
              </div>
            )}
          </div>
          
          <div className="flex items-center justify-center bg-white/[0.02] border border-white/10 rounded-lg p-6 min-h-[400px]">
             {result ? (
               <img 
                 src={`data:image/${result.output_format.toLowerCase()};base64,${result.output_b64}`} 
                 alt="Converted" 
                 className="max-w-full max-h-[500px] object-contain rounded"
               />
             ) : (
               <div className="text-text-muted text-sm text-center">
                 <ImageIcon className="w-12 h-12 text-white/20 mx-auto mb-4" />
                 Preview will appear here
               </div>
             )}
          </div>
        </div>
      </Container>
    </section>
  );
}
