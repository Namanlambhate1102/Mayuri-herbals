import { Quote, Star } from 'lucide-react';
import { testimonials } from '../data/products';
import { Reveal, SectionHeading } from './Reveal';

export default function Testimonials() {
  return (
    <section className="bg-cream-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            centered
            eyebrow="Kind words"
            title="Trusted in thousands of homes"
          />
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 120}>
              <figure className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-sm transition-all duration-500 hover:shadow-lg hover:shadow-moss-900/10">
                <Quote className="h-6 w-6 text-clay-400" strokeWidth={1.5} />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-moss-950/75">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-moss-900/10 pt-4">
                  <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-clay-500 text-clay-500" />
                    ))}
                  </div>
                  <p className="mt-2 font-display text-lg text-moss-900">{t.name}</p>
                  <p className="text-xs uppercase tracking-wider text-moss-950/50">
                    {t.location}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
