'use client';

import { useState, useRef } from 'react';
import { Container } from '@/components/ui/Container';
import { Target, Plus, Trash2, Trophy, RotateCw } from 'lucide-react';
import Link from 'next/link';

export function PickerWheelTool() {
  const [items, setItems] = useState(['Option 1', 'Option 2', 'Option 3']);
  const [newItem, setNewItem] = useState('');
  const [winner, setWinner] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);

  const addItem = () => {
    if (!newItem.trim()) return;
    setItems([...items, newItem.trim()]);
    setNewItem('');
    setWinner(null);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
    setWinner(null);
  };

  const spin = () => {
    if (items.length < 2 || isSpinning) return;
    setIsSpinning(true);
    setWinner(null);
    
    const extraRotations = 10 + Math.random() * 10;
    const newRotation = rotation + extraRotations * 360;
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      // Determine winner based on final angle
      const finalAngle = newRotation % 360;
      const sliceSize = 360 / items.length;
      const winnerIndex = Math.floor(((360 - (finalAngle % 360)) % 360) / sliceSize);
      setWinner(items[winnerIndex]);
    }, 3000);
  };

  return (
    <section className="py-16 md:py-20 relative">
      <Container>
        <Link href="/tools" className="inline-flex items-center gap-2 text-[13px] text-text-muted hover:text-white transition-colors mb-8">
          <span>←</span><span>Back to all tools</span>
        </Link>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[11px] font-bold tracking-wider uppercase mb-4 text-white/60">
            <Target className="w-3 h-3" />
            <span>Random Decision Maker</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            Picker Wheel
          </h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Can&apos;t decide? Put your options in the wheel and let fate choose for you.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Options List */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-8">
             <h3 className="font-bold mb-6 text-xl">Manage Options</h3>
             <div className="flex gap-2 mb-6">
                <input 
                  type="text"
                  value={newItem}
                  onChange={(e) => setNewItem(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addItem()}
                  placeholder="Add new option..."
                  className="flex-1 p-3 bg-black border border-white/10 rounded-lg text-white focus:outline-none focus:border-white/30"
                />
                <button onClick={addItem} className="p-3 bg-white text-black rounded-lg hover:bg-white/90 transition-colors">
                   <Plus className="w-6 h-6" />
                </button>
             </div>

             <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {items.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5 group">
                     <span className="text-sm font-medium">{item}</span>
                     <button onClick={() => removeItem(index)} className="text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Trash2 className="w-4 h-4" />
                     </button>
                  </div>
                ))}
             </div>

             <button 
               onClick={spin}
               disabled={isSpinning || items.length < 2}
               className="w-full mt-8 py-4 bg-white text-black font-black uppercase tracking-widest rounded-lg hover:bg-white/90 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
             >
                <RotateCw className={`w-5 h-5 ${isSpinning ? 'animate-spin' : ''}`} />
                {isSpinning ? 'Spinning...' : 'Spin the Wheel'}
             </button>
          </div>

          {/* Visual Wheel Area */}
          <div className="flex flex-col items-center justify-center relative py-12">
             <div className="relative w-80 h-80 sm:w-96 sm:h-96">
                {/* Pointer */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                   <div className="w-8 h-8 bg-white rotate-45 border-r-4 border-b-4 border-black/20 shadow-xl" />
                </div>

                {/* The Wheel */}
                <div 
                  className="w-full h-full rounded-full border-8 border-white/10 overflow-hidden relative shadow-2xl transition-transform duration-[3000ms] ease-[cubic-bezier(0.15,0,0.15,1)]"
                  style={{ transform: `rotate(${rotation}deg)` }}
                >
                   {items.map((item, i) => {
                     const angle = 360 / items.length;
                     const rotate = i * angle;
                     const skew = 90 - angle;
                     return (
                       <div 
                         key={i}
                         className="absolute top-0 right-0 w-1/2 h-1/2 origin-bottom-left flex items-center justify-center"
                         style={{ 
                           transform: `rotate(${rotate}deg) skewY(-${skew}deg)`,
                           backgroundColor: `hsl(${(i * 360 / items.length) % 360}, 70%, 40%)`,
                           border: '1px solid rgba(255,255,255,0.1)'
                         }}
                       >
                          <div 
                            className="text-white font-bold text-[10px] sm:text-xs uppercase tracking-wider text-center"
                            style={{ transform: `skewY(${skew}deg) rotate(${angle/2}deg) translate(40px, -40px)` }}
                          >
                             {item}
                          </div>
                       </div>
                     );
                   })}
                </div>
             </div>

             {winner && !isSpinning && (
               <div className="mt-12 text-center animate-bounce-in">
                  <div className="flex items-center justify-center gap-2 text-yellow-400 mb-2">
                     <Trophy className="w-6 h-6" />
                     <span className="font-bold uppercase tracking-widest text-sm">We have a winner!</span>
                  </div>
                  <div className="text-4xl font-black text-white">{winner}</div>
               </div>
             )}
          </div>
        </div>
      </Container>
    </section>
  );
}
