import { Reveal, SectionHeading } from './Reveal';

const values = [
  {
    title: 'Sustainably grown',
    body: 'Every botanical is cultivated on regenerative farms or wild-harvested with the seasons, never stripped from the forest.',
  },
  {
    title: 'Traditionally prepared',
    body: 'Slow infusions, stone grinding and sun drying — the old methods that take longer but keep the plant intact.',
  },
  {
    title: 'Honestly labelled',
    body: 'Full ingredient disclosure on every jar. No fillers, no fragrances, nothing you cannot pronounce.',
  },
];

export default function Story() {
  return (
    <section id="story" className="bg-cream-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem]">
                <img
                  src="https://images.pexels.com/photos/5480238/pexels-photo-5480238.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Dried herbs and a stone mortar and pestle on a wooden table"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="absolute -bottom-10 -right-4 hidden w-56 overflow-hidden rounded-2xl border-4 border-cream-50 shadow-xl sm:block lg:-right-10">
                <img
                  src="https://images.pexels.com/photos/8101134/pexels-photo-8101134.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Natural skincare products on linen cloth"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={300}>
              <div className="absolute -top-6 -left-4 hidden rounded-2xl bg-moss-800 px-6 py-5 shadow-lg lg:block">
                <p className="font-display text-3xl text-clay-300">45+</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-cream-100/80">
                  Years of practice
                </p>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Our story"
                title="Rooted in Kerala, guided by the seasons"
              />
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-8 text-lg leading-relaxed text-moss-950/70">
                Mayuri Herbals began in a small home kitchen in Wayanad, where
                our grandmother Mayuri prepared remedies for her neighbours —
                oils infused under the sun, powders ground by hand, recipes
                passed down through four generations of vaidyas.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-moss-950/70">
                Three decades later, the recipes are unchanged. We still grow
                much of what we use, still buy from farmers we know by name,
                and still refuse to rush a single batch.
              </p>
            </Reveal>
            <div className="mt-10 space-y-7">
              {values.map((value, i) => (
                <Reveal key={value.title} delay={200 + i * 120}>
                  <div className="flex gap-5">
                    <span className="mt-1.5 h-px w-10 flex-none bg-clay-400" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-xl text-moss-900">{value.title}</h3>
                      <p className="mt-1.5 leading-relaxed text-moss-950/65">{value.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
