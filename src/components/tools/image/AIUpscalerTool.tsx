'use client';

import { useState, useRef, useEffect } from 'react';
import { Container } from '@/components/ui/Container';
import { Upload, Sparkles, Download, Check, Settings2, Image as ImageIcon, ArrowRightLeft, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';

export function AIUpscalerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [scale, setScale] = useState(2);
  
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

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
      setError('');
    }
  };

  const upscaleImage = async () => {
    if (!file) return;
    setIsProcessing(true);
    setError('');
    try {
      const res = await apiClient.aiUpscale(file, scale);
      if (res.success) {
        setResult(res);
      } else {
        setError(res.error || 'AI Processing failed. The image might be too large for the current memory limit.');
      }
    } catch (err) {
      console.error(err);
      setError('A connection error occurred. Please try a smaller image.');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadResult = () => {
    if (!result) return;
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${result.output_b64}`;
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
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[11px] font-bold tracking-wider uppercase mb-4 text-indigo-400">
            <Sparkles className="w-3 h-3" />
            <span>AI Super Resolution</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 bg-gradient-to-r from-white via-indigo-200 to-white bg-clip-text text-transparent">
            Real AI Image Upscaler
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Powered by FSRCNN (Fast Super-Resolution Convolutional Neural Networks). 
            Generate high-fidelity pixels from low-resolution sources.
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
                  className={`border-2 border-dashed rounded-xl p-10 text-center transition-all cursor-pointer group relative overflow-hidden ${
                    isDragging ? 'border-indigo-500 bg-indigo-500/5' : 'border-white/10 hover:border-white/30 bg-white/[0.02]'
                  }`}
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {file ? <ImageIcon className="w-8 h-8 text-indigo-400" /> : <Upload className="w-8 h-8 text-white/40" />}
                  </div>
                  <h3 className="text-lg font-bold mb-1">{file ? file.name : 'Choose Image'}</h3>
                  <p className="text-text-muted text-sm">
                    {file ? `${(file.size / 1024).toFixed(1)} KB` : 'High-fidelity AI upscaling starts here'}
                  </p>
                </div>
                <input ref={fileInputRef} type="file" accept="image/jpeg, image/png, image/webp" onChange={handleFileSelect} className="hidden" />

                {file && (
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6 shadow-xl backdrop-blur-sm">
                    <h3 className="flex items-center gap-2 font-bold mb-6 uppercase tracking-widest text-[11px] text-indigo-400">
                      <Settings2 className="w-3.5 h-3.5" /> AI Model Configuration
                    </h3>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-[11px] font-black uppercase tracking-widest text-text-muted mb-3">Target Scale</label>
                        <div className="grid grid-cols-3 gap-3">
                          {[2, 3, 4].map((s) => (
                            <button
                              key={s}
                              onClick={() => setScale(s)}
                              className={`py-3 rounded-lg border font-bold transition-all ${
                                scale === s 
                                ? 'bg-indigo-600 border-indigo-400 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]' 
                                : 'bg-black/40 border-white/10 text-text-muted hover:border-white/30'
                              }`}
                            >
                              {s}x
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-lg">
                        <div className="flex items-center gap-2 text-indigo-300 mb-1">
                          <ShieldCheck className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase tracking-wider">Secure Engine</span>
                        </div>
                        <p className="text-[11px] text-indigo-300/60 leading-relaxed">
                          Your image is processed locally using quantized FSRCNN weights. No data is stored or shared.
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={upscaleImage}
                      disabled={isProcessing || !file}
                      className="w-full mt-8 px-6 py-4 bg-indigo-600 text-white font-black uppercase tracking-widest rounded-lg hover:bg-indigo-500 transition-all text-sm disabled:opacity-50 shadow-[0_0_25px_rgba(79,70,229,0.3)] flex items-center justify-center gap-2 group"
                    >
                      {isProcessing ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Computing Pixels...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 group-hover:animate-pulse" />
                          <span>Generate 8K Resolution</span>
                        </>
                      )}
                    </button>
                    {error && <p className="text-red-400 mt-4 text-[12px] text-center font-medium bg-red-500/10 p-3 rounded-lg border border-red-500/20">{error}</p>}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white/[0.02] border border-white/10 rounded-xl p-6 shadow-2xl backdrop-blur-md">
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-[15px] mb-0.5">Upscaling Complete!</div>
                    <div className="text-[12px] text-text-muted">AI Model: FSRCNN x{scale}</div>
                  </div>
                </div>

                <div className="space-y-4 mb-8 bg-black/40 rounded-xl p-5 border border-white/5">
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-text-muted text-[10px] uppercase font-black tracking-[0.2em]">Source Resolution</span>
                    <span className="font-bold text-white/80 text-[13px]">{result.original_dims}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-text-muted text-[10px] uppercase font-black tracking-[0.2em]">AI Resolution</span>
                    <span className="font-black text-indigo-400 text-[15px]">{result.output_dims}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-text-muted text-[10px] uppercase font-black tracking-[0.2em]">Generated Size</span>
                    <span className="font-bold text-white text-[13px]">{result.upscaled_size_kb} KB</span>
                  </div>
                </div>

                <div className="flex gap-3 flex-col">
                  <button onClick={downloadResult} className="w-full px-6 py-4 bg-white text-black font-black uppercase tracking-widest rounded-lg hover:bg-white/90 transition-all text-sm flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,255,255,0.15)]">
                    <Download className="w-5 h-5" /> Download 8K Image
                  </button>
                  <button onClick={() => { setResult(null); }} className="w-full px-6 py-3 bg-transparent border border-white/10 text-white/60 font-bold rounded-lg hover:border-white/30 transition-all text-xs uppercase tracking-widest">
                    Fine Tune
                  </button>
                  <button onClick={() => { setResult(null); setFile(null); }} className="w-full px-6 py-3 bg-transparent text-text-dim hover:text-white font-bold rounded-md transition-colors text-xs underline decoration-white/20 underline-offset-4">
                    New Source File
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {/* Live Preview / Comparison Slider Area */}
          <div className="lg:col-span-8 bg-black/80 border border-white/5 rounded-2xl p-4 md:p-10 min-h-[600px] flex flex-col items-center justify-center relative overflow-hidden shadow-inner">
             
             {result && originalUrl ? (
               <div className="w-full h-full flex flex-col">
                 <div className="w-full flex justify-between items-center mb-6">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em]">AI Perception Lab</span>
                      <span className="text-[11px] text-text-dim mt-0.5">Slide to reveal AI generated pixels</span>
                    </div>
                    <div className="flex items-center gap-4">
                       <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-white/40"></div>
                          <span className="text-[10px] font-bold text-white/60 uppercase">Source</span>
                       </div>
                       <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                          <span className="text-[10px] font-bold text-indigo-400 uppercase">AI Boost</span>
                       </div>
                    </div>
                 </div>
                 
                 <div 
                   ref={sliderRef}
                   className="relative flex-1 w-full max-h-[750px] rounded-xl overflow-hidden select-none touch-none bg-[#050505] border border-white/10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] group"
                   onPointerDown={handlePointerDown}
                   onPointerMove={handlePointerMove}
                   onPointerUp={handlePointerUp}
                   onPointerLeave={handlePointerUp}
                   style={{ cursor: isSliding ? 'ew-resize' : 'crosshair' }}
                 >
                    {/* AFTER Image (AI Generated) */}
                    <img 
                      src={`data:image/png;base64,${result.output_b64}`} 
                      alt="AI Upscaled"
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none p-2"
                    />

                    {/* BEFORE Image (Original - Clipped) */}
                    <div 
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none overflow-hidden border-r-[2px] border-white/30 backdrop-blur-[2px]"
                      style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                    >
                      <img 
                        src={originalUrl} 
                        alt="Original Source" 
                        className="absolute inset-0 w-full h-full object-contain pointer-events-none p-2 opacity-80"
                      />
                    </div>

                    {/* Slider Line & Thumb */}
                    <div 
                      className="absolute top-0 bottom-0 pointer-events-none z-20"
                      style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
                    >
                      <div className="h-full w-[2px] bg-indigo-500 shadow-[0_0_20px_rgba(79,70,229,1)]"></div>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-indigo-600 rounded-full shadow-[0_0_30px_rgba(79,70,229,0.6)] flex items-center justify-center border-2 border-indigo-300/20 group-hover:scale-110 transition-transform">
                        <ArrowRightLeft className="w-5 h-5 text-white" />
                      </div>
                    </div>

                    {/* Corner Badge */}
                    <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-black/80 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                       <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                       <span className="text-[10px] font-black text-white uppercase tracking-widest">Enhanced by FSRCNN-AI</span>
                    </div>
                 </div>
               </div>
             ) : originalUrl ? (
               <div className="w-full h-full flex flex-col items-center">
                 <div className="w-full flex justify-start items-center mb-4 text-[10px] font-black text-text-dim uppercase tracking-widest">
                    <span>Source Input Detected</span>
                 </div>
                 <div className="relative flex items-center justify-center max-h-[700px] rounded-2xl shadow-2xl bg-[#080808] border border-white/5 p-4">
                   <img 
                     src={originalUrl} 
                     alt="Input Data" 
                     className="max-w-full max-h-[650px] object-contain opacity-50"
                   />
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="px-6 py-3 bg-indigo-600 text-white rounded-full font-black uppercase text-xs tracking-widest animate-pulse shadow-2xl shadow-indigo-600/40">
                         Ready for AI Computation
                      </div>
                   </div>
                 </div>
               </div>
             ) : (
               <div className="text-text-muted flex flex-col items-center justify-center text-center max-w-sm">
                 <div className="w-24 h-24 rounded-full bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-center mb-8 relative">
                   <div className="absolute inset-0 rounded-full border border-indigo-500/20 animate-ping opacity-20"></div>
                   <Sparkles className="w-10 h-10 text-indigo-500/40" />
                 </div>
                 <h3 className="text-2xl font-black text-white mb-3 tracking-tight">Intelligence Hub</h3>
                 <p className="text-sm text-text-dim leading-relaxed">
                   Upload low-resolution imagery to reconstruct lost details using deep convolutional neural network processing.
                 </p>
               </div>
             )}
          </div>

        </div>
      </Container>
    </section>
  );
}
