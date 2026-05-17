import { Container } from '@/components/ui/Container';

export default function ContactPage() {
  return (
    <div className="py-20">
      <Container>
        <h1 className="text-4xl font-black mb-8 text-center">Contact Us</h1>
        <div className="max-w-2xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-8">
          <p className="text-text-muted mb-6">Have questions or feedback? We&apos;d love to hear from you. Email us at support@freeaiconversion.com</p>
          <div className="space-y-4">
             <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="text-xs font-bold text-text-dim uppercase mb-1">Email</div>
                <div className="font-semibold text-white">support@freeaiconversion.com</div>
             </div>
             <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="text-xs font-bold text-text-dim uppercase mb-1">Response Time</div>
                <div className="font-semibold text-white">Within 24-48 hours</div>
             </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
