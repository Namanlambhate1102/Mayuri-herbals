import { ArrowRight, Award, Recycle, ShieldCheck } from 'lucide-react';

const stats = [
  { icon: ShieldCheck, value: '100%', label: 'Pure botanicals' },
  { icon: Recycle, value: 'Zero', label: 'Synthetic additives' },
  { icon: Award, value: '1980', label: 'Quality since' },
];

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <img
        src="https://images.pexels.com/photos/4871294/pexels-photo-4871294.jpeg?auto=compress&cs=tinysrgb&w=1600"
        alt="Fresh green herbs with a stone mortar and pestle"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-moss-950/85 via-moss-950/60 to-moss-950/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-moss-950/70 via-transparent to-moss-950/30" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-24 pt-32 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="max-w-2xl">
          <p
            className="animate-fade-in text-xs uppercase tracking-widest2 text-clay-300"
            style={{ animationDelay: '200ms' }}
          >
            Quality since 1980 · Traditional Ayurvedic care
          </p>
          <h1
            className="mt-6 animate-fade-up font-display text-4xl leading-[1.12] text-cream-50 sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '350ms' }}
          >
            Ancient wisdom,
            <br />
            <span className="italic font-serif text-clay-300">bottled with care</span>
          </h1>
          <p
            className="mt-6 max-w-lg animate-fade-up text-lg leading-relaxed text-cream-100/90"
            style={{ animationDelay: '550ms' }}
          >
            Mayuri Herbals handcrafts pure Ayurvedic remedies from sustainably
            grown botanicals — harvested at their peak, prepared the slow,
            traditional way.
          </p>
          <div
            className="mt-9 flex animate-fade-up flex-wrap items-center gap-4"
            style={{ animationDelay: '750ms' }}
          >
            <a
              href="#range"
              className="group inline-flex items-center gap-2 rounded-full bg-clay-500 px-7 py-3.5 text-sm font-medium tracking-wide text-cream-50 transition-all duration-300 hover:bg-clay-400 hover:shadow-lg hover:shadow-clay-500/25"
            >
              See the range
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#story"
              className="inline-flex items-center rounded-full border border-cream-100/40 px-7 py-3.5 text-sm font-medium tracking-wide text-cream-50 transition-all duration-300 hover:border-cream-100 hover:bg-cream-50/10"
            >
              Our story
            </a>
          </div>

          <dl
            className="mt-16 flex animate-fade-up flex-wrap gap-x-12 gap-y-6 border-t border-cream-100/20 pt-8"
            style={{ animationDelay: '950ms' }}
          >
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-clay-300" strokeWidth={1.5} />
                <div>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-xl text-cream-50">{value}</dd>
                  <dd className="text-xs uppercase tracking-wider text-cream-100/70">
                    {label}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
        <div
          className="relative mx-auto hidden h-[34rem] w-full max-w-lg animate-fade-in lg:block"
          style={{ animationDelay: '700ms' }}
          aria-label="Mayuri hair oil, henna and foot care cream"
        >
          <div className="absolute inset-x-6 top-10 bottom-4 rounded-full bg-clay-300/20 blur-3xl" aria-hidden="true" />
          <img
            src="/products/hair-oil.jpg"
            alt="Mayuri Hair Oil bottle"
            className="absolute -left-6 top-16 h-[18rem] w-auto -rotate-6 rounded-2xl border-4 border-cream-50/90 object-cover shadow-2xl shadow-black/40"
          />
          <img
            src="/products/foot-cream.jpg"
            alt="Noor Nikhar Foot Care Cream tube"
            className="absolute bottom-0 -right-4 h-[16rem] w-auto rotate-6 rounded-2xl border-4 border-cream-50/90 object-cover shadow-2xl shadow-black/40"
          />
          <img
            src="/products/henna-black.jpg"
            alt="Mayuri Henna Natural Black pack"
            className="absolute left-1/2 top-0 z-10 h-[23rem] w-auto -translate-x-1/2 rounded-2xl border-4 border-cream-50 object-cover shadow-2xl shadow-black/50"
          />
        </div>
      </div>
    </section>
  );
}
