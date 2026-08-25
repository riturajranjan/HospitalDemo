'use client';

import { useBatchReveal } from '@/lib/use-reveal';
import { ArrowUpRight, Clock } from 'lucide-react';

const ARTICLES = [
  {
    title: 'Understanding Heart Disease: 7 Warning Signs You Should Never Ignore',
    excerpt:
      'Chest pain isn&apos;t the only symptom. Learn the subtle signs your heart may be struggling and when to seek immediate help.',
    category: 'Cardiology',
    readTime: '6 min read',
    date: 'Aug 12, 2026',
    image:
      'https://images.pexels.com/photos/6670739/pexels-photo-6670739.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'The Mediterranean Diet: A Cardiologist&apos;s Guide to Eating Well',
    excerpt:
      'Science-backed nutrition that doesn&apos;t feel like a diet. Simple, sustainable changes that protect your heart for decades.',
    category: 'Nutrition',
    readTime: '5 min read',
    date: 'Aug 8, 2026',
    image:
      'https://images.pexels.com/photos/7592333/pexels-photo-7592333.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Daily Movement: How 30 Minutes Can Add Years to Your Life',
    excerpt:
      'You don&apos;t need a gym membership. Discover the evidence behind small, consistent habits that dramatically improve longevity.',
    category: 'Wellness',
    readTime: '4 min read',
    date: 'Aug 3, 2026',
    image:
      'https://images.pexels.com/photos/11412589/pexels-photo-11412589.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

function ArticleCard({
  article,
  index,
}: {
  article: (typeof ARTICLES)[number];
  index: number;
}) {
  return (
    <article
      className="reveal group glass-card rounded-3xl overflow-hidden cursor-pointer"
      data-reveal-delay={index * 100}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />
        <span className="absolute top-4 left-4 rounded-full glass-strong px-3 py-1.5 text-xs font-medium text-teal-400 border border-teal-500/20">
          {article.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
          <span>{article.date}</span>
          <span className="h-1 w-1 rounded-full bg-slate-600" />
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {article.readTime}
          </span>
        </div>
        <h3 className="font-display text-lg font-bold text-white leading-snug mb-3 group-hover:text-teal-400 transition-colors">
          {article.title}
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed mb-4 line-clamp-2">
          {article.excerpt}
        </p>
        <div className="flex items-center gap-1.5 text-sm font-medium text-teal-400">
          Read article
          <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition-transform" />
        </div>
      </div>
    </article>
  );
}

export function BlogPreview() {
  const containerRef = useBatchReveal<HTMLDivElement>();

  return (
    <section
      className="relative py-24 md:py-32 px-4 md:px-8 mesh-bg grain overflow-hidden"
      aria-label="Health Tips and Blog"
    >
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-teal-500/5 blur-[100px] pointer-events-none" />

      <div ref={containerRef} className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-eyebrow text-teal-400 inline-flex items-center gap-2">
              <span className="h-px w-8 bg-teal-500" />
              Health Tips &amp; Insights
            </span>
            <h2 className="font-display text-section-title text-white mt-6 max-w-2xl">
              Knowledge that{' '}
              <span className="gradient-text">keeps you well.</span>
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-teal-400 hover:gap-3 transition-all"
          >
            View all articles
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Articles grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTICLES.map((article, i) => (
            <ArticleCard key={article.title} article={article} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
