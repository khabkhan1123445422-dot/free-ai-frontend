import dynamic from 'next/dynamic';

const AgeCalculatorTool = dynamic(
  () => import('@/components/tools/utility/AgeCalculatorTool').then(mod => mod.AgeCalculatorTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Age Calculator | Calculate Exact Age Online',
  description: 'Calculate your exact age in years, months, days, weeks, and hours. Fast, free, and precise age calculation tool.',
};

export default function AgeCalculatorPage() {
  return <AgeCalculatorTool />;
}
