'use client';

import { useState, useEffect } from 'react';
import { Container } from '@/components/ui/Container';
import { Lock, RefreshCw, Copy, Check, Shield } from 'lucide-react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';

export function PasswordGeneratorTool() {
  const [length, setLength] = useState(16);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [digits, setDigits] = useState(true);
  const [special, setSpecial] = useState(true);
  
  const [passwords, setPasswords] = useState<any[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [error, setError] = useState('');

  // Auto-generate on change (Live View)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (uppercase || lowercase || digits || special) {
        generatePasswords();
      }
    }, 400);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, uppercase, lowercase, digits, special]);

  const generatePasswords = async () => {
    setIsProcessing(true);
    setError('');
    try {
      const res = await apiClient.generatePassword(length, uppercase, lowercase, digits, special, 5);
      if (res.success) {
        setPasswords(res.passwords as any[]);
        setCopiedIndex(null);
      } else {
        setError(res.error || 'Failed to generate passwords.');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred.');
    } finally {
      setIsProcessing(false);
    }
  };

  const formatTime = (seconds: number) => {
    if (seconds < 1) return 'Instantly';
    if (seconds < 60) return `${Math.floor(seconds)} Seconds`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)} Mins`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} Hours`;
    if (seconds < 31536000) return `${Math.floor(seconds / 86400)} Days`;
    if (seconds < 3153600000) return `${Math.floor(seconds / 31536000)} Years`;
    if (seconds < 315360000000) return `${Math.floor(seconds / 3153600000)} Centuries`;
    return 'Aeons';
  };

  const getProgress = (seconds: number) => {
    if (seconds <= 0) return 2;
    // Log scale to handle massive differences (seconds to centuries)
    const logVal = Math.log10(seconds);
    const progress = (logVal / 11) * 100; // 10^11 is centuries
    return Math.min(100, Math.max(5, progress));
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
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
            <Lock className="w-3 h-3" />
            <span>Password Generator</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            Generate Secure Passwords
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Create strong, random passwords to keep your accounts safe.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/5 border border-white/10 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-6">Settings</h3>
            
            <div className="mb-6">
              <label className="flex justify-between text-sm mb-2">
                <span>Password Length</span>
                <span className="font-bold">{length}</span>
              </label>
              <input
                type="range"
                min="8"
                max="64"
                value={length}
                onChange={(e) => setLength(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="space-y-3 mb-8">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} className="rounded bg-white/10 border-white/20 text-white focus:ring-0 w-5 h-5" />
                <span>Uppercase Letters (A-Z)</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={lowercase} onChange={(e) => setLowercase(e.target.checked)} className="rounded bg-white/10 border-white/20 text-white focus:ring-0 w-5 h-5" />
                <span>Lowercase Letters (a-z)</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={digits} onChange={(e) => setDigits(e.target.checked)} className="rounded bg-white/10 border-white/20 text-white focus:ring-0 w-5 h-5" />
                <span>Numbers (0-9)</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={special} onChange={(e) => setSpecial(e.target.checked)} className="rounded bg-white/10 border-white/20 text-white focus:ring-0 w-5 h-5" />
                <span>Special Characters (!@#$)</span>
              </label>
            </div>

            <button
              onClick={generatePasswords}
              disabled={isProcessing || (!uppercase && !lowercase && !digits && !special)}
              className="w-full px-6 py-4 bg-white text-black font-bold rounded-md hover:bg-white/90 transition-colors text-[15px] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <RefreshCw className={`w-5 h-5 ${isProcessing ? 'animate-spin' : ''}`} />
              {isProcessing ? 'Generating...' : 'Generate Passwords'}
            </button>
            {error && <p className="text-red-400 mt-2 text-sm text-center">{error}</p>}
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-lg p-6 flex flex-col h-full">
            <h3 className="text-xl font-bold mb-6 flex items-center justify-between">
               <span>Smart Results</span>
               <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded uppercase tracking-widest text-white/40 font-bold">Limit: 5</span>
            </h3>
            {passwords.length > 0 ? (
              <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar max-h-[600px]">
                {passwords.slice(0, 5).map((p, index) => (
                  <div key={index} className="bg-white/5 border border-white/10 rounded-lg p-4 relative group hover:bg-white/[0.08] transition-all duration-300">
                    <div className="flex justify-between items-center mb-3">
                      <code className="text-[15px] sm:text-lg font-mono tracking-wider break-all pr-10 text-white font-bold">{p.password}</code>
                      <button
                        onClick={() => copyToClipboard(p.password, index)}
                        className="absolute right-4 top-4 p-2.5 bg-white text-black rounded-md hover:bg-white/90 transition-all shadow-lg active:scale-95"
                        title="Copy"
                      >
                        {copiedIndex === index ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Aeon Gauge */}
                    <div className="mb-4">
                       <div className="flex justify-between items-center mb-1.5">
                          <span className="text-[9px] text-text-dim uppercase font-black tracking-widest">Aeon Gauge</span>
                          <span className="text-[9px] text-indigo-400 uppercase font-black tracking-widest">
                             {(p.strength.crack_time_offline || 0) >= 315360000000 ? 'Aeon Status' : 'Securing...'}
                          </span>
                       </div>
                       <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden flex">
                          <div 
                             className={`h-full transition-all duration-1000 ease-out ${
                               (p.strength.crack_time_offline || 0) >= 315360000000 ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.6)]' : 
                               (p.strength.crack_time_offline || 0) >= 31536000 ? 'bg-green-500' : 'bg-yellow-500'
                             }`}
                             style={{ width: `${getProgress(p.strength.crack_time_offline || 0)}%` }}
                          />
                       </div>
                       <div className="flex justify-between mt-1 px-0.5">
                          <span className="text-[8px] text-white/20 uppercase font-bold">Instantly</span>
                          <span className="text-[8px] text-white/20 uppercase font-bold">Years</span>
                          <span className="text-[8px] text-white/20 uppercase font-bold">Aeons</span>
                       </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-3">
                       <div className="flex flex-col">
                          <span className="text-[9px] text-text-dim uppercase font-black tracking-widest mb-1">Safety Level</span>
                          <div className="flex items-center gap-2">
                             <div className={`w-2 h-2 rounded-full ${
                               p.strength.score >= 3 ? 'bg-green-500 animate-pulse' : 
                               p.strength.score === 2 ? 'bg-yellow-500' : 'bg-red-500'
                             }`} />
                             <span className="text-xs font-bold text-white uppercase">{p.strength.label}</span>
                          </div>
                       </div>
                       <div className="flex flex-col text-right">
                          <span className="text-[9px] text-text-dim uppercase font-black tracking-widest mb-1">Security DNA</span>
                          <div className="flex items-center justify-end gap-1">
                             {p.strength.charset_diversity?.uppercase && <span className="w-4 h-4 rounded-sm bg-white/10 text-[8px] flex items-center justify-center font-bold text-white" title="Uppercase">AZ</span>}
                             {p.strength.charset_diversity?.lowercase && <span className="w-4 h-4 rounded-sm bg-white/10 text-[8px] flex items-center justify-center font-bold text-white" title="Lowercase">az</span>}
                             {p.strength.charset_diversity?.digits && <span className="w-4 h-4 rounded-sm bg-white/10 text-[8px] flex items-center justify-center font-bold text-white" title="Numbers">09</span>}
                             {p.strength.charset_diversity?.special && <span className="w-4 h-4 rounded-sm bg-white/10 text-[8px] flex items-center justify-center font-bold text-white" title="Special">!@</span>}
                          </div>
                       </div>
                    </div>

                    {/* Hack Time Dashboard */}
                    <div className="bg-black/30 rounded-md p-3 border border-white/5">
                       <div className="grid grid-cols-1 gap-3">
                          <div className="flex justify-between items-center">
                             <div className="flex items-center gap-2">
                                <RefreshCw className="w-3 h-3 text-white/20" />
                                <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider">Online Crack Time</span>
                             </div>
                             <span className="text-xs font-black text-green-400">{formatTime(p.strength.crack_time_online || 0)}</span>
                          </div>
                          <div className="h-[1px] w-full bg-white/5" />
                          <div className="flex justify-between items-center">
                             <div className="flex items-center gap-2">
                                <Lock className="w-3 h-3 text-white/20" />
                                <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider">Offline Crack Time</span>
                             </div>
                             <span className={`text-xs font-black ${(p.strength.crack_time_offline || 0) > 31536000 ? 'text-indigo-400' : 'text-yellow-400'}`}>
                               {formatTime(p.strength.crack_time_offline || 0)}
                             </span>
                          </div>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
               <div className="flex-1 flex flex-col items-center justify-center text-text-muted py-12 text-sm gap-4 border-2 border-dashed border-white/5 rounded-lg">
                 <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                    <Lock className="w-8 h-8 text-white/10" />
                 </div>
                 <span>Select options and generate 5 secure passwords</span>
               </div>
            )}
          </div>
          <div className="md:col-span-2 mt-8">
            <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-xl p-8">
               <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                     <Shield className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Security Insights</h3>
                    <p className="text-sm text-text-muted">Understanding how your password protection works</p>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-widest text-indigo-400 mb-2">Entropy</h4>
                    <p className="text-sm text-text-muted">
                      Entropy measures the randomness of your password. Higher bits mean more possible combinations, making it mathematically harder to guess.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-widest text-indigo-400 mb-2">Online Attack</h4>
                    <p className="text-sm text-text-muted">
                      Online attacks are slowed down by server rate-limiting. A password that takes &quot;hours&quot; to crack online is usually safe for non-critical accounts.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-widest text-indigo-400 mb-2">Offline Attack</h4>
                    <p className="text-sm text-text-muted">
                      Using specialized hardware (GPUs), hackers can guess billions of passwords per second. Only &quot;Centuries&quot; of offline time are truly secure.
                    </p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
