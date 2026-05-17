'use client';

import { useState, useRef, useEffect } from 'react';
import { Container } from '@/components/ui/Container';
import { Upload, Zap, Download, Check, Settings2, Image as ImageIcon, ArrowRightLeft } from 'lucide-react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';
import { useToast } from '@/components/ui/Toast';

export function ImageOptimizerTool() {
  const { addToast, updateToast, removeToast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [quality, setQuality] = useState(75);
  const [format, setFormat] = useState('WEBP');
  const [upscale, setUpscale] = useState(1);
  
  const [result, setResult] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isSliding, setIsSliding] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setOriginalUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setOriginalUrl(null);
    }
  }, [file]);

  // Live Auto-Optimization
  useEffect(() => {
    if (!file || result) return; // Only auto-run for the first time or if user hasn't seen result yet? 
    // Actually, always run if file exists but debounce it
    const timer = setTimeout(() => {
      if (file && !isProcessing) {
        optimizeImage();
      }
    }, 800);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quality, format, upscale, file]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
      setError('');
    }
  };

  const optimizeImage = async () => {
    if (!file) return;
    setIsProcessing(true);
    setError('');
    const toastId = addToast('Starting AI Image Engine...', 'loading');
    
    try {
      const res = await apiClient.optimizeImage(file, quality, format, undefined, undefined, upscale);
      if (res.success) {
        setResult(res);
        updateToast(toastId, { message: 'Image Optimized Successfully!', type: 'success' });
      } else {
        const errMsg = res.error || 'Failed to optimize image.';
        setError(errMsg);
        updateToast(toastId, { message: errMsg, type: 'error' });
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred during optimization.');
      updateToast(toastId, { message: 'Server error during processing.', type: 'error' });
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

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsSliding(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    handlePointerMove(e);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isSliding || !sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    let x = ((e.clientX - rect.left) / rect.width) * 100;
    x = Math.max(0, Math.min(100, x));
    setSliderPosition(x);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsSliding(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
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
            <Zap className="w-3 h-3" />
            <span>AI Image Optimizer Studio</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            Optimize & Upscale to 8K
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Compress files without quality loss, or magically upscale your photos up to 8K resolution.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Settings Panel */}
          <div className="lg:col-span-4 flex flex-col gap-6">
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
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer group ${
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
                <input ref={fileInputRef} type="file" accept="image/jpeg, image/png, image/webp" onChange={handleFileSelect} className="hidden" />

                {file && (
                  <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                    <h3 className="flex items-center justify-between font-bold mb-4 uppercase tracking-wider text-sm">
                      <div className="flex items-center gap-2">
                        <Settings2 className="w-4 h-4" /> Processing Engine
                      </div>
                      <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20 text-[9px] text-green-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        Live View
                      </div>
                    </h3>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="flex justify-between text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                          <span>Quality</span>
                          <span className="text-white">{quality}%</span>
                        </label>
                        <input type="range" min="10" max="100" value={quality} onChange={(e) => setQuality(parseInt(e.target.value))} className="w-full accent-white" />
                      </div>

                      <div>
                        <label className="flex justify-between text-xs font-bold uppercase tracking-wider text-text-muted mb-2">
                          <span>Upscale (Up to 8K)</span>
                          <span className="text-white">{upscale}x</span>
                        </label>
                        <select
                          value={upscale}
                          onChange={(e) => setUpscale(parseInt(e.target.value))}
                          className="w-full p-3 bg-black border border-white/10 rounded-lg text-white focus:outline-none focus:border-white/30 text-sm font-semibold"
                        >
                          <option value="1">1x (Original Size)</option>
                          <option value="2">2x (Double Resolution)</option>
                          <option value="4">4x (Super Resolution)</option>
                          <option value="8">8x (Max 8K Ultimate)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Output Format</label>
                        <select
                          value={format}
                          onChange={(e) => setFormat(e.target.value)}
                          className="w-full p-3 bg-black border border-white/10 rounded-lg text-white focus:outline-none focus:border-white/30 text-sm font-semibold"
                        >
                          <option value="AVIF">AVIF (Next-Gen Premium)</option>
                          <option value="WEBP">WEBP (Web Optimized)</option>
                          <option value="JPEG">JPEG</option>
                          <option value="PNG">PNG</option>
                          <option value="TIFF">TIFF (Premium Lossless)</option>
                          <option value="BMP">BMP (Uncompressed)</option>
                          <option value="ICO">ICO (Windows Icon)</option>
                          <option value="GIF">GIF (Standard)</option>
                        </select>
                      </div>
                    </div>

                    <button
                      onClick={optimizeImage}
                      disabled={isProcessing || !file}
                      className="w-full mt-8 px-6 py-4 bg-white text-black font-black uppercase tracking-wider rounded-md hover:bg-white/90 transition-colors text-[15px] disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                    >
                      {isProcessing ? 'Processing Engine...' : 'Run Processor'}
                    </button>
                    {error && <p className="text-red-400 mt-3 text-sm text-center font-medium bg-red-500/10 p-2 rounded border border-red-500/20">{error}</p>}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white/[0.02] border border-white/10 rounded-lg p-6">
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-[15px] mb-1">Processing Complete!</div>
                    <div className="text-[13px] text-text-muted">
                      {upscale > 1 ? `Upscaled ${upscale}x to ${result.output_dims}` : `Saved ${result.saved_percent}% of original size`}
                    </div>
                  </div>
                </div>

                <div className="space-y-4 mb-8 bg-black/30 rounded-lg p-4 border border-white/5">
                  <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-text-muted text-xs uppercase font-bold tracking-wider">Before</span>
                    <span className="font-semibold text-white/80 line-through text-sm">{result.original_size_kb} KB</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-text-muted text-xs uppercase font-bold tracking-wider">After</span>
                    <span className={`font-semibold text-sm ${upscale > 1 && result.optimized_size_kb > result.original_size_kb ? 'text-yellow-400' : 'text-green-400'}`}>
                      {result.optimized_size_kb} KB
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-text-muted text-xs uppercase font-bold tracking-wider">Resolution</span>
                    <span className="font-semibold text-white text-sm">{result.original_dims} ➔ {result.output_dims}</span>
                  </div>
                </div>

                <div className="flex gap-3 flex-col">
                  <button onClick={downloadResult} className="w-full px-6 py-4 bg-white text-black font-black uppercase tracking-wider rounded-md hover:bg-white/90 transition-colors text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                    <Download className="w-5 h-5" /> Download Result
                  </button>
                  <button onClick={() => { setResult(null); }} className="w-full px-6 py-3 bg-transparent border border-white/20 text-white font-bold rounded-md hover:border-white/40 transition-colors text-sm">
                    Keep Tuning
                  </button>
                  <button onClick={() => { setResult(null); setFile(null); }} className="w-full px-6 py-3 bg-transparent text-text-muted hover:text-white font-bold rounded-md transition-colors text-sm underline">
                    Start New File
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {/* Live Preview / Comparison Slider Area */}
          <div className="lg:col-span-8 bg-black/50 border border-white/10 rounded-xl p-4 md:p-8 min-h-[600px] flex flex-col items-center justify-center relative overflow-hidden">
             
             {result && originalUrl ? (
               <div className="w-full h-full flex flex-col">
                 <div className="w-full flex justify-between items-center mb-4 text-xs font-mono text-text-muted uppercase font-bold tracking-wider">
                    <span>Live Comparison</span>
                    <span className="flex items-center gap-1 text-white"><ArrowRightLeft className="w-3 h-3"/> Drag to compare Before & After</span>
                 </div>
                 
                 {/* The Before/After Slider Engine */}
                 <div 
                   ref={sliderRef}
                   className="relative flex-1 w-full max-h-[700px] rounded-lg overflow-hidden select-none touch-none bg-black border border-white/10 shadow-2xl"
                   onPointerDown={handlePointerDown}
                   onPointerMove={handlePointerMove}
                   onPointerUp={handlePointerUp}
                   onPointerLeave={handlePointerUp}
                   style={{ cursor: isSliding ? 'ew-resize' : 'default' }}
                 >
                    {/* AFTER Image (Bottom Layer) */}
                    <img 
                      src={`data:image/${result.output_format.toLowerCase()};base64,${result.output_b64}`} 
                      alt="After (Optimized/Upscaled)"
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                    />

                    {/* BEFORE Image (Top Layer - Clipped) */}
                    <div 
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none overflow-hidden border-r-[3px] border-white drop-shadow-[0_0_10px_rgba(0,0,0,0.8)]"
                      style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                    >
                      <img 
                        src={originalUrl} 
                        alt="Before (Original)"
                        className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                      />
                      {/* Before Label */}
                      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur px-3 py-1 rounded text-white text-xs font-bold uppercase tracking-wider">
                        Original
                      </div>
                    </div>

                    {/* After Label */}
                    <div className="absolute top-4 right-4 bg-green-500/80 backdrop-blur px-3 py-1 rounded text-white text-xs font-bold uppercase tracking-wider">
                      Processed
                    </div>

                    {/* Slider Thumb */}
                    <div 
                      className="absolute top-0 bottom-0 flex items-center justify-center pointer-events-none"
                      style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
                    >
                      <div className="w-8 h-8 bg-white text-black rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)] flex items-center justify-center">
                        <ArrowRightLeft className="w-4 h-4" />
                      </div>
                    </div>
                 </div>
               </div>
             ) : originalUrl ? (
               <div className="w-full h-full flex flex-col items-center">
                 <div className="w-full flex justify-start items-center mb-4 text-xs font-mono text-text-muted">
                    <span>Original Preview</span>
                 </div>
                 <div className="relative flex items-center justify-center max-h-[700px] rounded shadow-2xl bg-black border border-white/5">
                   <img 
                     src={originalUrl} 
                     alt="Original Base" 
                     className="max-w-full max-h-[650px] object-contain"
                   />
                 </div>
               </div>
             ) : (
               <div className="text-text-muted flex flex-col items-center justify-center text-center">
                 <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                   <Zap className="w-10 h-10 text-white/20" />
                 </div>
                 <h3 className="text-xl font-bold text-white mb-2">Live Analysis Studio</h3>
                 <p className="max-w-sm">Upload an image to access the real-time AI processing engine and Before/After tools.</p>
               </div>
             )}
          </div>

        </div>
      </Container>
    </section>
  );
}
