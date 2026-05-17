'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Calendar, RefreshCw, Clock, History } from 'lucide-react';
import Link from 'next/link';

export function AgeCalculatorTool() {
  const [birthDate, setBirthDate] = useState('');
  const [ageData, setAgeData] = useState<any>(null);

  const calculateAge = () => {
    if (!birthDate) return;
    const birth = new Date(birthDate);
    const now = new Date();
    
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += lastMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const totalDays = Math.floor((now.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const nextBirthday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < now) {
      nextBirthday.setFullYear(now.getFullYear() + 1);
    }
    const daysToNextBirthday = Math.ceil((nextBirthday.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    setAgeData({
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      totalMonths: years * 12 + months,
      daysToNextBirthday
    });
  };

  return (
    <section className="py-16 md:py-20 relative">
      <Container>
        <Link href="/tools" className="inline-flex items-center gap-2 text-[13px] text-text-muted hover:text-white transition-colors mb-8">
          <span>←</span><span>Back to all tools</span>
        </Link>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[11px] font-bold tracking-wider uppercase mb-4 text-white/60">
            <Calendar className="w-3 h-3" />
            <span>Utility Tools</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            Age Calculator
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Calculate your exact age in years, months, and days with precision.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/5 border border-white/10 rounded-xl p-8">
            <h3 className="font-bold mb-6 text-xl">Enter Birth Date</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Select Date</label>
                <input 
                  type="date" 
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full p-4 bg-black border border-white/10 rounded-lg text-white focus:outline-none focus:border-white/30 [color-scheme:dark]"
                />
              </div>
              <button
                onClick={calculateAge}
                disabled={!birthDate}
                className="w-full py-4 bg-white text-black font-black uppercase tracking-widest rounded-lg hover:bg-white/90 transition-all disabled:opacity-50"
              >
                Calculate Age
              </button>
            </div>
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-xl p-8 flex flex-col items-center justify-center min-h-[300px]">
            {ageData ? (
              <div className="w-full animate-fade-in">
                <div className="text-center mb-8">
                   <div className="text-6xl font-black text-white mb-2">{ageData.years}</div>
                   <div className="text-text-muted font-bold uppercase tracking-[0.2em] text-xs">Years Old</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                     <div className="text-lg font-bold text-white">{ageData.months}</div>
                     <div className="text-[10px] text-text-dim uppercase font-bold tracking-wider">Months</div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                     <div className="text-lg font-bold text-white">{ageData.days}</div>
                     <div className="text-[10px] text-text-dim uppercase font-bold tracking-wider">Days</div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                   <div className="flex justify-between items-center text-sm">
                      <span className="text-text-muted flex items-center gap-2"><Clock className="w-4 h-4"/> Next Birthday</span>
                      <span className="font-bold text-white">in {ageData.daysToNextBirthday} days</span>
                   </div>
                   <div className="flex justify-between items-center text-sm">
                      <span className="text-text-muted flex items-center gap-2"><History className="w-4 h-4"/> Total Days</span>
                      <span className="font-bold text-white">{ageData.totalDays.toLocaleString()}</span>
                   </div>
                   <div className="flex justify-between items-center text-sm">
                      <span className="text-text-muted flex items-center gap-2"><History className="w-4 h-4"/> Total Weeks</span>
                      <span className="font-bold text-white">{ageData.totalWeeks.toLocaleString()}</span>
                   </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-text-muted">
                <Calendar className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Calculated age will appear here</p>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
