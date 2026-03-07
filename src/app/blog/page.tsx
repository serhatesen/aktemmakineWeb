import { Metadata } from 'next';
import Link from 'next/link';
import { blogPosts } from '@/data/blogPosts';

export const metadata: Metadata = {
  title: 'Blog - Endüstriyel Temizlik Makinesi Rehberleri | Aktem Makine',
  description: 'Endüstriyel temizlik makinesi seçim rehberi, bakım ipuçları ve sektör haberleri. Aktem Makine blog.',
  keywords: ['endüstriyel temizlik', 'zemin temizleme makinesi', 'temizlik makinesi seçimi', 'bakım rehberi'],
};

export default function BlogPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-secondary text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Endüstriyel temizlik hakkında bilgiler, rehberler ve güncel haberler.
          </p>
        </div>
      </div>

      {/* Posts */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <article key={post.slug} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
                <div className="bg-primary/5 h-48 flex items-center justify-center">
                  <span className="text-primary font-semibold">Blog</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                    <span className="bg-primary/10 text-primary px-2 py-1 rounded">{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <h2 className="text-xl font-bold mb-3 hover:text-primary transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-primary font-medium hover:underline"
                  >
                    Devamını Oku →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
