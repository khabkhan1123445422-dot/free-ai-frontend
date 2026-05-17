'use client';

import { useState, useRef, useEffect, MouseEvent as ReactMouseEvent } from 'react';
import { Container } from '@/components/ui/Container';
import { Upload, Download, Check, Stamp, Image as ImageIcon, Type, Move } from 'lucide-react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';

export function WatermarkTool() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  // Watermark State
  const [watermarkType, setWatermarkType] = useState<'text' | 'image'>('text');
  const [text, setText] = useState('© WATERMARK');
  const [logo, setLogo] = useState<File | null>(null);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  
  // Appearance State
  const [fontSize, setFontSize] = useState(40);
  const [color, setColor] = useState('#FFFFFF');
  const [opacity, setOpacity] = useState(70);
  const [rotation, setRotation] = useState(0);
  const [scale, setScale] = useState(1.0);
  const [tile, setTile] = useState(false);
  const [tileSpacing, setTileSpacing] = useState(150);
  
  // Position State (0.0 to 1.0, representing percentages of width/height)
  const [posX, setPosX] = useState(0.5);
  const [posY, setPosY] = useState(0.5);

  const [result, setResult] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Dragging state for the interactive preview
  const [isDraggingWatermark, setIsDraggingWatermark] = useState(false);

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreviewUrl(null);
    }
  }, [file]);

  useEffect(() => {
    if (logo) {
      const url = URL.createObjectURL(logo);
      setLogoUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setLogoUrl(null);
    }
  }, [logo]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
      setError('');
    }
  };

  const handleLogoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setLogo(e.target.files[0]);
    }
  };

  // Interactive Dragging Logic
  const handlePointerDown = (e: React.PointerEvent) => {
    if (tile) return; // Cannot drag if tiled
    setIsDraggingWatermark(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingWatermark || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    let x = (e.clientX - rect.left) / rect.width;
    let y = (e.clientY - rect.top) / rect.height;
    
    // Clamp to 0-1
    x = Math.max(0, Math.min(1, x));
    y = Math.max(0, Math.min(1, y));
    
    setPosX(x);
    setPosY(y);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDraggingWatermark(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const generateWatermark = async () => {
    if (!file) return;
    setIsProcessing(true);
    setError('');
    try {
      const res = await apiClient.watermarkImage(file, watermarkType, {
        text,
        logo,
        font_size: fontSize,
        color,
        opacity,
        rotation,
        tile,
        tile_spacing: tileSpacing,
        pos_x: posX,
        pos_y: posY,
        scale,
      });

      if (res.success) {
        setResult(res);
      } else {
        setError(res.error || 'Failed to add watermark.');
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
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${result.output_b64}`;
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
            <Stamp className="w-3 h-3" />
            <span>Watermark Studio</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            Advanced Watermark Maker
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Visually place text or logo watermarks on your images. Drag, resize, and rotate in real-time.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Controls Panel */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {!result ? (
              <>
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
                  className={`border-2 border-dashed rounded-lg p-6 text-center transition-all cursor-pointer group ${
                    isDragging ? 'border-white/60 bg-white/5' : 'border-white/20 hover:border-white/40 bg-white/[0.02]'
                  }`}
                >
                  <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                    {file ? <ImageIcon className="w-6 h-6 text-white/60" /> : <Upload className="w-6 h-6 text-white/60" />}
                  </div>
                  <h3 className="text-sm font-bold mb-1">{file ? file.name : 'Select Base Image'}</h3>
                  <p className="text-text-muted text-xs">Click to browse or drag & drop</p>
                </div>
                <input ref={fileInputRef} type="file" accept="image/jpeg, image/png, image/webp" onChange={handleFileSelect} className="hidden" />

                {file && (
                  <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                    
                    <div className="flex gap-2 mb-6 p-1 bg-black/40 rounded-lg border border-white/5">
                      <button
                        onClick={() => setWatermarkType('text')}
                        className={`flex-1 py-2 px-3 rounded-md flex items-center justify-center gap-2 transition-all text-sm font-bold ${
                          watermarkType === 'text' ? 'bg-white text-black shadow-sm' : 'text-text-muted hover:text-white'
                        }`}
                      >
                        <Type className="w-4 h-4" /> Text
                      </button>
                      <button
                        onClick={() => setWatermarkType('image')}
                        className={`flex-1 py-2 px-3 rounded-md flex items-center justify-center gap-2 transition-all text-sm font-bold ${
                          watermarkType === 'image' ? 'bg-white text-black shadow-sm' : 'text-text-muted hover:text-white'
                        }`}
                      >
                        <ImageIcon className="w-4 h-4" /> Logo
                      </button>
                    </div>
                    
                    <div className="space-y-5">
                      {watermarkType === 'text' ? (
                        <>
                          <div>
                            <label className="block text-xs font-bold text-text-muted mb-2 uppercase tracking-wider">Watermark Text</label>
                            <input type="text" value={text} onChange={(e) => setText(e.target.value)} className="w-full p-3 bg-black border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-white/30 transition-colors" />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-bold text-text-muted mb-2 uppercase tracking-wider">Color</label>
                              <div className="flex items-center gap-2 bg-black border border-white/10 rounded-lg p-1.5">
                                <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer bg-transparent border-0 p-0" />
                                <span className="text-xs uppercase text-white/80">{color}</span>
                              </div>
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-text-muted mb-2 uppercase tracking-wider">Font Size</label>
                              <input type="number" value={fontSize} onChange={(e) => setFontSize(parseInt(e.target.value))} className="w-full p-3 bg-black border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-white/30" />
                            </div>
                          </div>
                        </>
                      ) : (
                        <div>
                          <label className="block text-xs font-bold text-text-muted mb-2 uppercase tracking-wider">Upload Logo</label>
                          <div
                            onClick={() => logoInputRef.current?.click()}
                            className="border border-dashed border-white/20 rounded-lg p-4 text-center cursor-pointer hover:border-white/40 transition-all bg-black/40"
                          >
                            {logo ? (
                              <span className="text-sm text-green-400 font-medium flex items-center justify-center gap-2"><Check className="w-4 h-4"/> {logo.name}</span>
                            ) : (
                              <span className="text-sm text-text-muted">Click to select PNG logo</span>
                            )}
                          </div>
                          <input ref={logoInputRef} type="file" accept="image/png, image/webp" onChange={handleLogoSelect} className="hidden" />
                        </div>
                      )}

                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Scale / Size</label>
                          <span className="text-xs font-mono text-white/80">{Math.round(scale * 100)}%</span>
                        </div>
                        <input type="range" min="0.1" max="3" step="0.1" value={scale} onChange={(e) => setScale(parseFloat(e.target.value))} className="w-full accent-white" />
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Opacity</label>
                          <span className="text-xs font-mono text-white/80">{opacity}%</span>
                        </div>
                        <input type="range" min="0" max="100" value={opacity} onChange={(e) => setOpacity(parseInt(e.target.value))} className="w-full accent-white" />
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Rotation</label>
                          <span className="text-xs font-mono text-white/80">{rotation}°</span>
                        </div>
                        <input type="range" min="-180" max="180" value={rotation} onChange={(e) => setRotation(parseInt(e.target.value))} className="w-full accent-white" />
                      </div>

                      <div className="pt-2 border-t border-white/10">
                        <label className="flex items-center gap-3 cursor-pointer p-2 hover:bg-white/5 rounded-lg transition-colors">
                          <div className="relative">
                            <input type="checkbox" checked={tile} onChange={(e) => setTile(e.target.checked)} className="sr-only" />
                            <div className={`block w-10 h-6 rounded-full transition-colors ${tile ? 'bg-green-500' : 'bg-white/20'}`}></div>
                            <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${tile ? 'translate-x-4' : ''}`}></div>
                          </div>
                          <div className="text-sm font-semibold">Tile Watermark (Repeat)</div>
                        </label>
                      </div>

                      {tile && (
                        <div>
                          <label className="block text-xs font-bold text-text-muted mb-2 uppercase tracking-wider">Tile Spacing (px)</label>
                          <input type="number" value={tileSpacing} onChange={(e) => setTileSpacing(parseInt(e.target.value))} className="w-full p-3 bg-black border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-white/30" />
                        </div>
                      )}
                    </div>

                    <button
                      onClick={generateWatermark}
                      disabled={isProcessing || !file || (watermarkType === 'image' && !logo)}
                      className="w-full mt-6 px-4 py-4 bg-white text-black font-black uppercase tracking-wide rounded-md hover:bg-white/90 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                    >
                      {isProcessing ? 'Generating...' : 'Apply Watermark'}
                    </button>
                    {error && <p className="text-red-400 mt-3 text-sm text-center font-medium bg-red-500/10 p-2 rounded border border-red-500/20">{error}</p>}
                  </div>
                )}
              </>
            ) : (
              <div className="bg-white/[0.02] border border-white/10 rounded-lg p-6">
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">Watermark Added Successfully!</div>
                    <div className="text-xs text-text-muted mt-0.5">High-quality render complete</div>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <button onClick={downloadResult} className="w-full px-4 py-4 bg-white text-black font-black uppercase tracking-wide rounded-md hover:bg-white/90 transition-colors text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                    <Download className="w-5 h-5" /> Download Image
                  </button>
                  <button onClick={() => { setResult(null); }} className="w-full px-4 py-3 bg-transparent border border-white/20 text-white font-bold rounded-md hover:border-white/40 transition-colors text-sm">
                    Keep Editing
                  </button>
                  <button onClick={() => { setResult(null); setFile(null); }} className="w-full px-4 py-3 bg-transparent text-text-muted hover:text-white font-bold rounded-md transition-colors text-sm underline">
                    Start Over with New Image
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {/* Live Preview Area */}
          <div className="lg:col-span-8 bg-black/50 border border-white/10 rounded-xl p-4 md:p-8 min-h-[600px] flex flex-col items-center justify-center relative overflow-hidden">
             
             {result ? (
               <div className="relative flex items-center justify-center w-full h-full">
                 <img 
                   src={`data:image/png;base64,${result.output_b64}`} 
                   alt="Watermarked result" 
                   className="max-w-full max-h-[700px] object-contain rounded-lg shadow-2xl border border-white/5"
                 />
                 <div className="absolute top-4 right-4 bg-black/80 backdrop-blur text-white text-xs px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
                   <Check className="w-3 h-3 text-green-400"/> Final Render
                 </div>
               </div>
             ) : previewUrl ? (
               <div className="w-full h-full flex flex-col items-center">
                 <div className="w-full flex justify-between items-center mb-4 text-xs font-mono text-text-muted">
                    <span>Live Preview Editor</span>
                    {!tile && <span className="flex items-center gap-1"><Move className="w-3 h-3"/> Drag watermark to position</span>}
                 </div>
                 
                 {/* The Interactive Canvas Area */}
                 <div 
                   ref={containerRef}
                   className="relative flex items-center justify-center max-h-[700px] border border-white/5 rounded shadow-2xl bg-black select-none touch-none"
                   style={{ 
                     cursor: tile ? 'default' : (isDraggingWatermark ? 'grabbing' : 'grab') 
                   }}
                   onPointerDown={handlePointerDown}
                   onPointerMove={handlePointerMove}
                   onPointerUp={handlePointerUp}
                   onPointerLeave={handlePointerUp}
                 >
                   <img 
                     src={previewUrl} 
                     alt="Base" 
                     className="max-w-full max-h-[650px] object-contain pointer-events-none"
                   />
                   
                   {/* Visual Overlay for Watermark Preview */}
                   {!tile && (
                     <div 
                       className="absolute flex items-center justify-center pointer-events-none transition-transform duration-75"
                       style={{
                         left: `${posX * 100}%`,
                         top: `${posY * 100}%`,
                         transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`,
                         opacity: opacity / 100,
                       }}
                     >
                       {watermarkType === 'text' ? (
                         <div 
                           className="font-bold whitespace-nowrap drop-shadow-lg"
                           style={{ 
                             fontSize: `${fontSize}px`, 
                             color: color,
                           }}
                         >
                           {text}
                         </div>
                       ) : logoUrl ? (
                         <img 
                           src={logoUrl} 
                           alt="Logo Watermark"
                           className="max-w-[300px] object-contain drop-shadow-lg"
                         />
                       ) : null}
                     </div>
                   )}
                   
                   {/* Tiled preview indication (simplistic visual representation for the UI) */}
                   {tile && (
                     <div className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none backdrop-blur-[1px]">
                        <div className="text-white/50 font-bold text-2xl uppercase tracking-widest flex items-center gap-3">
                          <Stamp className="w-8 h-8"/> Tiled Mode Active
                        </div>
                     </div>
                   )}
                 </div>
               </div>
             ) : (
               <div className="text-text-muted flex flex-col items-center justify-center text-center">
                 <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                   <ImageIcon className="w-10 h-10 text-white/20" />
                 </div>
                 <h3 className="text-xl font-bold text-white mb-2">Visual Editor</h3>
                 <p className="max-w-sm">Upload an image to unlock the interactive drag-and-drop watermark editor.</p>
               </div>
             )}
          </div>

        </div>
      </Container>
    </section>
  );
}
