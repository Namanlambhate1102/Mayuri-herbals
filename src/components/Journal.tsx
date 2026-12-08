import { ArrowUpRight } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';

const posts = [
  {
    title: 'The slow art of oil infusion',
    excerpt:
      'Why we still warm our oils over three days instead of three hours — and how to tell the difference on your skin.',
    date: 'Nov 2025',
    read: '4 min read',
    image:
      'https://images.pexels.com/photos/7795685/pexels-photo-7795685.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    title: 'Ashwagandha: a morning ritual',
    excerpt:
      'How to take it, when to take it, and why the first forty days matter more than the first dose.',
    date: 'Oct 2025',
    read: '6 min read',
    image:
      'https://images.pexels.com/photos/6694179/pexels-photo-6694179.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    title: 'Reading an Ayurvedic label',
    excerpt:
      'Churna, kwatha, taila — a plain-language guide to what the classical names on our jars actually mean.',
    date: 'Sep 2025',
    read: '5 min read',
    image:
      'https://images.pexels.com/photos/6694164/pexels-photo-6694164.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

export default function Journal() {
  return (
    <section id="journal" className="bg-cream-100 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading eyebrow="Journal" title="Notes from the garden" />
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.title} delay={i * 120}>
              <a href="#journal" className="group block">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3 text-xs uppercase tracking-wider text-moss-950/50">
                  <span>{post.date}</span>
                  <span className="h-1 w-1 rounded-full bg-clay-400" aria-hidden="true" />
                  <span>{post.read}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl leading-snug text-moss-900 transition-colors group-hover:text-clay-600">
                  {post.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-moss-950/60">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-clay-600">
                  Read article
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
