import { Container } from '@/components/ui/Container';

export default function Loading() {
  return (
    <div className="min-h-screen py-20">
      <Container>
        <div className="animate-pulse space-y-8">
          <div className="flex flex-col items-center space-y-4">
            <div className="h-8 w-32 bg-white/5 rounded-full" />
            <div className="h-12 w-3/4 max-w-xl bg-white/5 rounded-lg" />
            <div className="h-6 w-1/2 max-w-lg bg-white/5 rounded-lg" />
          </div>
          
          <div className="max-w-2xl mx-auto h-[400px] bg-white/5 rounded-2xl border border-white/10" />
        </div>
      </Container>
    </div>
  );
}
