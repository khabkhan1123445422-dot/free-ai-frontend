import { Hero } from '@/components/home/Hero';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { StatsBar } from '@/components/home/StatsBar';
import { HowItWorks } from '@/components/home/HowItWorks';
import { UseCases } from '@/components/home/UseCases';
import { Features } from '@/components/home/Features';
import { Comparison } from '@/components/home/Comparison';
import { Testimonials } from '@/components/home/Testimonials';
import { Updates } from '@/components/home/Updates';
import { FAQ } from '@/components/home/FAQ';
import { CTASection } from '@/components/home/CTASection';
import { HomeAllTools } from '@/components/home/HomeAllTools';

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <CategoryGrid />
        <StatsBar />
        <HomeAllTools />
        <HowItWorks />
        <UseCases />
        <Features />
        <Comparison />
        <Testimonials />
        <Updates />
        <FAQ />
        <CTASection />
      </main>
    </>
  );
}
