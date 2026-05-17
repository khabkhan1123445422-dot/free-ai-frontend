'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Palette, Copy, Check } from 'lucide-react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';

export function ColorPickerTool() {
  const [colorInput, setColorInput] = useState('#667eea');
  const [result, setResult] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const analyzeColor = async () => {
    if (!colorInput) return;
    setIsProcessing(true);
    setError('');
    try {
      const res = await apiClient.pickColor(colorInput, 10);
      if (res.success) {
        setResult(res);
      } else {
        setError(res.error || 'Failed to analyze color.');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred.');
    } finally {
      setIsProcessing(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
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
            <Palette className="w-3 h-3" />
            <span>Color Picker</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            Color Palette & Shades
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Get color codes, shades, and accessibility contrast information.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-white/5 border border-white/10 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Input Color</h3>
              <div className="mb-4">
                <label className="block text-sm mb-2 text-text-muted">Hex Color / RGB</label>
                <input
                  type="text"
                  value={colorInput}
                  onChange={(e) => setColorInput(e.target.value)}
                  placeholder="#667eea"
                  className="w-full p-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-white/30 transition-colors mb-4"
                />
                <input
                  type="color"
                  value={colorInput.startsWith('#') ? colorInput : '#000000'}
                  onChange={(e) => setColorInput(e.target.value)}
                  className="w-full h-12 rounded cursor-pointer bg-transparent border-0"
                />
              </div>
              <button
                onClick={analyzeColor}
                disabled={isProcessing || !colorInput}
                className="w-full px-4 py-3 bg-white text-black font-bold rounded-md hover:bg-white/90 transition-colors text-[14px] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? 'Analyzing...' : 'Generate Palette'}
              </button>
              {error && <p className="text-red-400 mt-2 text-sm text-center">{error}</p>}
            </div>
          </div>

          <div className="lg:col-span-2">
            {result ? (
              <div className="bg-white/[0.02] border border-white/10 rounded-lg p-6 flex flex-col gap-8">
                {/* Main Color Info */}
                <div className="flex flex-col md:flex-row gap-6">
                  <div 
                    className="w-full md:w-32 h-32 rounded-lg shadow-lg flex items-center justify-center border border-white/10"
                    style={{ backgroundColor: result.hex, color: result.best_text }}
                  >
                    <span className="font-bold text-lg">{result.hex}</span>
                  </div>
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex justify-between items-center bg-white/5 p-3 rounded">
                      <span className="text-xs text-text-muted">RGB</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono">{result.rgb}</span>
                        <button onClick={() => copyToClipboard(result.rgb)}>
                          {copiedText === result.rgb ? <Check className="w-3 h-3 text-green-400"/> : <Copy className="w-3 h-3 text-text-muted hover:text-white"/>}
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center bg-white/5 p-3 rounded">
                      <span className="text-xs text-text-muted">HSL</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono">{result.hsl}</span>
                        <button onClick={() => copyToClipboard(result.hsl)}>
                          {copiedText === result.hsl ? <Check className="w-3 h-3 text-green-400"/> : <Copy className="w-3 h-3 text-text-muted hover:text-white"/>}
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center bg-white/5 p-3 rounded">
                      <span className="text-xs text-text-muted">CMYK</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono text-[10px] sm:text-xs">{result.cmyk}</span>
                        <button onClick={() => copyToClipboard(result.cmyk)}>
                          {copiedText === result.cmyk ? <Check className="w-3 h-3 text-green-400"/> : <Copy className="w-3 h-3 text-text-muted hover:text-white"/>}
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center bg-white/5 p-3 rounded">
                      <span className="text-xs text-text-muted">Contrast</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono text-white/80">{result.contrast_vs_white}:1 (W)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Shades */}
                <div>
                  <h4 className="text-lg font-bold mb-4">Shades</h4>
                  <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
                    {result.shades.map((shade: any, idx: number) => (
                      <div key={idx} className="flex flex-col gap-1 items-center">
                        <div 
                          className={`w-full aspect-square rounded cursor-pointer relative group ${shade.is_original ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0A0A0A]' : ''}`}
                          style={{ backgroundColor: shade.hex }}
                          onClick={() => copyToClipboard(shade.hex)}
                        >
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/20 rounded transition-opacity">
                            {copiedText === shade.hex ? <Check className="w-4 h-4 text-white"/> : <Copy className="w-4 h-4 text-white"/>}
                          </div>
                        </div>
                        <span className="text-[10px] text-text-muted font-mono uppercase">{shade.hex}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Complementary & Triadic */}
                <div>
                  <h4 className="text-lg font-bold mb-4">Color Combinations</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="flex flex-col gap-2">
                      <span className="text-xs text-text-muted">Complementary</span>
                      <div className="h-12 rounded border border-white/10" style={{ backgroundColor: result.palette.complementary }}></div>
                      <span className="text-[11px] font-mono text-center uppercase">{result.palette.complementary}</span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className="text-xs text-text-muted">Triadic</span>
                      <div className="flex h-12 rounded border border-white/10 overflow-hidden">
                        <div className="flex-1" style={{ backgroundColor: result.palette.triadic[0] }}></div>
                        <div className="flex-1" style={{ backgroundColor: result.palette.triadic[1] }}></div>
                      </div>
                      <span className="text-[11px] font-mono text-center uppercase">Various</span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className="text-xs text-text-muted">Analogous</span>
                      <div className="flex h-12 rounded border border-white/10 overflow-hidden">
                        <div className="flex-1" style={{ backgroundColor: result.palette.analogous[0] }}></div>
                        <div className="flex-1" style={{ backgroundColor: result.palette.analogous[1] }}></div>
                      </div>
                      <span className="text-[11px] font-mono text-center uppercase">Various</span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className="text-xs text-text-muted">Vibrant</span>
                      <div className="h-12 rounded border border-white/10" style={{ backgroundColor: result.palette.vibrant }}></div>
                      <span className="text-[11px] font-mono text-center uppercase">{result.palette.vibrant}</span>
                    </div>
                  </div>
                </div>

              </div>
            ) : (
              <div className="bg-white/[0.02] border border-white/10 rounded-lg p-12 text-center text-text-muted flex items-center justify-center h-full">
                Enter a color and click generate to view the palette.
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
