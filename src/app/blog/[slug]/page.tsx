import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { blogPosts, getBlogPostBySlug } from '@/data/blogPosts';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: `${post.title} | Aktem Makine Blog`,
    description: post.excerpt,
    keywords: [post.title, 'temizlik makinesi', 'endüstriyel temizlik', 'blog'],
    alternates: {
      canonical: `https://aktemmakine.com/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container-custom py-3">
          <nav className="text-sm text-gray-600">
            <Link href="/" className="hover:text-primary">Anasayfa</Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article */}
      <article className="py-12">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <header className="mb-8">
              <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
                  {post.category}
                </span>
                <span>{post.date}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {post.title}
              </h1>
              <p className="text-xl text-gray-600">{post.excerpt}</p>
            </header>

            {/* Content */}
            <div className="prose max-w-none">
              {post.content.split('\n').map((line, i) => {
                const trimmed = line.trim();
                if (trimmed.startsWith('## ')) {
                  return (
                    <h2 key={i} className="text-2xl font-bold mt-8 mb-4 text-gray-900">
                      {trimmed.replace('## ', '')}
                    </h2>
                  );
                }
                if (trimmed.startsWith('### ')) {
                  return (
                    <h3 key={i} className="text-xl font-bold mt-6 mb-3 text-gray-900">
                      {trimmed.replace('### ', '')}
                    </h3>
                  );
                }
                if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
                  return (
                    <p key={i} className="font-bold mt-4 mb-2 text-gray-900">
                      {trimmed.replace(/\*\*/g, '')}
                    </p>
                  );
                }
                if (trimmed.startsWith('- ')) {
                  return (
                    <li key={i} className="ml-4 text-gray-700 mb-1">
                      {trimmed.replace('- ', '')}
                    </li>
                  );
                }
                if (trimmed.match(/^\d+\. /)) {
                  return (
                    <li key={i} className="ml-4 text-gray-700 mb-1">
                      {trimmed.replace(/^\d+\. /, '')}
                    </li>
                  );
                }
                if (trimmed === '') {
                  return <br key={i} />;
                }
                return (
                  <p key={i} className="text-gray-700 mb-4 leading-relaxed">
                    {trimmed}
                  </p>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-12 p-8 bg-gradient-to-r from-primary to-accent rounded-xl text-white text-center">
              <h3 className="text-xl font-bold mb-2">
                Sizin İçin En Uygun Çözümü Bulalım
              </h3>
              <p className="mb-4 text-white/90">
                Uzman kadromuzdan kişiselleştirilmiş teklif almak için hemen iletişime geçin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/teklif-al"
                  className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
                >
                  Teklif Al
                </Link>
                <a
                  href="https://wa.me/905016422022"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Back to Blog */}
            <div className="mt-8 text-center">
              <Link
                href="/blog"
                className="text-primary font-medium hover:underline"
              >
                ← Tüm blog yazılarına dön
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
