import { Container } from '@/components/ui/Container';

export default function TermsPage() {
  return (
    <div className="py-20">
      <Container>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-black mb-8">Terms of Service</h1>
          <div className="prose prose-invert max-w-none text-text-muted space-y-6">
            <p>By using Free AI Conversion, you agree to the following terms:</p>
            <h3 className="text-white font-bold text-xl">Fair Use</h3>
            <p>Our tools are free for everyone. We ask that you use them responsibly and do not attempt to automate requests in a way that disrupts service for others.</p>
            <h3 className="text-white font-bold text-xl">Disclaimer</h3>
            <p>While we strive for 100% accuracy, our AI tools are provided &quot;as is&quot; without any warranties. Users are responsible for verifying the output of processed files.</p>
          </div>
        </div>
      </Container>
    </div>
  );
}
