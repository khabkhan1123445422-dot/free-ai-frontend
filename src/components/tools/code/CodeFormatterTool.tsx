'use client';

import { useState, useEffect } from 'react';
import { Container } from '@/components/ui/Container';
import { Code, Copy, Check } from 'lucide-react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';

export function CodeFormatterTool() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [indent, setIndent] = useState(2);
  const [formattedCode, setFormattedCode] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  // Auto-format on change (Live View)
  useEffect(() => {
    if (!code.trim()) return;
    const timer = setTimeout(() => {
      formatCode();
    }, 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, language, indent]);

  const languages = [
    { value: 'javascript', label: 'JavaScript' },
    { value: 'typescript', label: 'TypeScript' },
    { value: 'json', label: 'JSON' },
    { value: 'html', label: 'HTML' },
    { value: 'css', label: 'CSS / SCSS' },
    { value: 'sql', label: 'SQL' },
  ];

  const formatCode = async () => {
    if (!code.trim()) return;
    setIsProcessing(true);
    setError('');
    try {
      const res = await apiClient.formatCode(code, language, indent);
      if (res.success) {
        setFormattedCode(String(res.formatted));
        setCopied(false);
      } else {
        setError(res.error || 'Failed to format code.');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred. Check if the code is valid.');
    } finally {
      setIsProcessing(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(formattedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
            <Code className="w-3 h-3" />
            <span>Code Formatter</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            Format & Beautify Code
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Clean up messy code, JSON, HTML, CSS, or SQL with a single click.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-3 rounded-lg">
              <div className="flex-1">
                <label className="block text-xs text-text-muted mb-1">Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full bg-transparent text-white focus:outline-none cursor-pointer"
                >
                  {languages.map((lang) => (
                    <option key={lang.value} value={lang.value} className="bg-black text-white">{lang.label}</option>
                  ))}
                </select>
              </div>
              <div className="w-[1px] h-8 bg-white/10"></div>
              <div className="w-24">
                <label className="block text-xs text-text-muted mb-1">Indent</label>
                <select
                  value={indent}
                  onChange={(e) => setIndent(parseInt(e.target.value))}
                  className="w-full bg-transparent text-white focus:outline-none cursor-pointer"
                >
                  <option value="2" className="bg-black text-white">2 Spaces</option>
                  <option value="4" className="bg-black text-white">4 Spaces</option>
                  <option value="8" className="bg-black text-white">8 Spaces</option>
                </select>
              </div>
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Paste your ${language.toUpperCase()} code here...`}
              className="w-full h-[400px] p-4 bg-[#1e1e1e] border border-white/10 rounded-lg text-white font-mono text-sm focus:outline-none focus:border-white/30 resize-none"
            />

            <button
              onClick={formatCode}
              disabled={isProcessing || !code.trim()}
              className="w-full px-6 py-4 bg-white text-black font-bold rounded-md hover:bg-white/90 transition-colors text-[15px] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Formatting...' : 'Format Code'}
            </button>
            {error && <p className="text-red-400 mt-2 text-sm text-center">{error}</p>}
          </div>

          <div className="flex flex-col relative h-[400px] lg:h-auto lg:mt-[76px]">
            {formattedCode ? (
              <div className="relative h-full">
                <button
                  onClick={copyToClipboard}
                  className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded transition-colors text-white z-10"
                  title="Copy formatted code"
                >
                  {copied ? <Check className="w-4 h-4 text-green-400"/> : <Copy className="w-4 h-4" />}
                </button>
                <textarea
                  readOnly
                  value={formattedCode}
                  className="w-full h-full p-4 pt-12 bg-[#1e1e1e] border border-white/10 rounded-lg text-white font-mono text-sm focus:outline-none resize-none"
                />
              </div>
            ) : (
              <div className="h-full border border-white/10 border-dashed rounded-lg flex items-center justify-center text-text-muted text-sm bg-white/[0.02]">
                Formatted code will appear here
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
