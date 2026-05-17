import dynamic from 'next/dynamic';

const PickerWheelTool = dynamic(
  () => import('@/components/tools/utility/PickerWheelTool').then(mod => mod.PickerWheelTool),
  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }
);
;
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Picker Wheel | Random Decision Maker & Spinner',
  description: 'Can\'t decide? Use our Picker Wheel to make random choices instantly. Add your options and spin to win!',
};

export default function PickerWheelPage() {
  return <PickerWheelTool />;
}
