import { Container } from '@/components/ui/Container';
import { BookOpen, Clock, User } from 'lucide-react';
import Link from 'next/link';

const posts = [
  {
    id: 1,
    title: 'How to Optimize Images for Web Performance',
    excerpt: 'Learn the best practices for compressing images without losing quality to speed up your website.',
    date: 'May 12, 2026',
    author: 'AI Expert',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'Top 5 PDF Security Tips for 2026',
    excerpt: 'Protect your sensitive documents with advanced encryption and watermarking techniques.',
    date: 'May 10, 2026',
    author: 'Security Lead',
    readTime: '4 min read',
  },
  {
    id: 3,
    title: 'Why Super-Resolution is the Future of Image Scaling',
    excerpt: 'Discover how neural networks are revolutionizing the way we upscale low-resolution images.',
    date: 'May 8, 2026',
    author: 'Deep Learning Dev',
    readTime: '6 min read',
  },
];

export default function BlogPage() {
  return (
    <div className="py-20">
      <Container>
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">Blog</h1>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Insights, tutorials, and news about AI conversion and productivity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div key={post.id} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all group">
               <div className="h-48 bg-white/5 flex items-center justify-center relative">
                  <BookOpen className="w-12 h-12 text-white/20 group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
               </div>
               <div className="p-6">
                  <div className="flex items-center gap-4 text-[10px] text-text-dim uppercase font-bold tracking-widest mb-3">
                     <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.date}</span>
                     <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-indigo-400 transition-colors">
                     {post.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed mb-6">
                     {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                     <span className="text-[11px] text-text-dim font-bold">{post.readTime}</span>
                     <button className="text-[12px] font-bold text-white hover:underline">Read more →</button>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
