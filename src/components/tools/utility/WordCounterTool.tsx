'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { FileText, Lock, Check } from 'lucide-react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';

export function WordCounterTool() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const analyzeText = async () => {
    if (!text.trim()) return;
    setIsProcessing(true);
    setError('');
    try {
      const res = await apiClient.countWords(text, 10);
      if (res.success) {
        setResult(res);
      } else {
        setError(res.error || 'Failed to analyze text.');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred while analyzing the text.');
    } finally {
      setIsProcessing(false);
    }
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
            <FileText className="w-3 h-3" />
            <span>Word Counter</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            Count Words & Characters
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Get instant word count, character count, and readability analysis.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="flex flex-col">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type or paste your text here..."
                className="w-full h-64 p-4 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-white/30 transition-colors resize-none mb-4"
              />
              <button
                onClick={analyzeText}
                disabled={isProcessing || !text.trim()}
                className="w-full px-6 py-4 bg-white text-black font-bold rounded-md hover:bg-white/90 transition-colors text-[15px] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? 'Analyzing...' : 'Analyze Text'}
              </button>
              {error && <p className="text-red-400 mt-2 text-sm text-center">{error}</p>}
            </div>

            <div className="border border-white/10 rounded-lg p-6 bg-white/[0.02]">
              <h3 className="text-xl font-bold mb-4">Analysis Results</h3>
              {result ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded text-center">
                      <div className="text-3xl font-bold text-white mb-1">{result.word_count}</div>
                      <div className="text-xs text-text-muted uppercase tracking-wider">Words</div>
                    </div>
                    <div className="bg-white/5 p-4 rounded text-center">
                      <div className="text-3xl font-bold text-white mb-1">{result.chars_total}</div>
                      <div className="text-xs text-text-muted uppercase tracking-wider">Characters</div>
                    </div>
                    <div className="bg-white/5 p-4 rounded text-center">
                      <div className="text-2xl font-bold text-white mb-1">{result.sentence_count}</div>
                      <div className="text-xs text-text-muted uppercase tracking-wider">Sentences</div>
                    </div>
                    <div className="bg-white/5 p-4 rounded text-center">
                      <div className="text-2xl font-bold text-white mb-1">{result.paragraph_count}</div>
                      <div className="text-xs text-text-muted uppercase tracking-wider">Paragraphs</div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10 text-sm text-text-muted">
                    <p className="flex justify-between mb-2"><span>Readability:</span> <span className="text-white font-medium">{result.readability}</span></p>
                    <p className="flex justify-between mb-2"><span>Reading Time:</span> <span className="text-white font-medium">{result.reading_time_average}</span></p>
                    <p className="flex justify-between mb-2"><span>Speaking Time:</span> <span className="text-white font-medium">{result.speaking_time}</span></p>
                  </div>
                </div>
              ) : (
                <div className="text-text-muted text-sm text-center py-12">
                  Enter text to see analysis results
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
