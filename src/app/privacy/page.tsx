import { Container } from '@/components/ui/Container';

export default function PrivacyPage() {
  return (
    <div className="py-20">
      <Container>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-black mb-8">Privacy Policy</h1>
          <div className="prose prose-invert max-w-none text-text-muted space-y-6">
            <p>At Free AI Conversion, we take your privacy seriously. All file processing happens in memory and files are never stored permanently on our servers.</p>
            <h3 className="text-white font-bold text-xl">File Processing</h3>
            <p>When you upload a file, it is processed by our secure AI engine and the result is returned to you immediately. Your files are deleted from our temporary memory as soon as the session ends.</p>
            <h3 className="text-white font-bold text-xl">Data Security</h3>
            <p>We use industry-standard encryption for all data transfers. We do not sell or share any user data with third parties.</p>
          </div>
        </div>
      </Container>
    </div>
  );
}
