import { Reveal, SectionHeading } from './Reveal';

const botanicals = [
  {
    name: 'Ashwagandha',
    role: 'Adaptogen',
    note: 'Steadies the nervous system and builds resilience to stress.',
    image:
      'https://images.pexels.com/photos/7526013/pexels-photo-7526013.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    name: 'Bhringraj',
    role: 'Hair tonic',
    note: 'The “king of hair” — cools the scalp and strengthens every strand.',
    image:
      'https://images.pexels.com/photos/23511158/pexels-photo-23511158.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    name: 'Tulsi',
    role: 'Immunity',
    note: 'Holy basil harvested at dawn for its fullest aromatic oils.',
    image:
      'https://images.pexels.com/photos/7464091/pexels-photo-7464091.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    name: 'Saffron',
    role: 'Skin light',
    note: 'Hand-picked Kashmiri threads that brighten and even the skin.',
    image:
      'https://images.pexels.com/photos/8329266/pexels-photo-8329266.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export default function Ingredients() {
  return (
    <section id="ingredients" className="bg-moss-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            centered
            light
            eyebrow="The apothecary"
            title="Botanicals we trust with your body"
          />
        </Reveal>
        <Reveal delay={150}>
          <p className="mx-auto mt-6 max-w-xl text-center leading-relaxed text-cream-100/70">
            A few of the herbs that anchor our formulas — each one traced to the
            farm, forest or grove it came from.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {botanicals.map((b, i) => (
            <Reveal key={b.name} delay={i * 120}>
              <article className="group relative overflow-hidden rounded-2xl">
                <img
                  src={b.image}
                  alt={b.name}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-moss-950/95 via-moss-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[11px] uppercase tracking-widest2 text-clay-300">
                    {b.role}
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-cream-50">{b.name}</h3>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-cream-100/85 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                    {b.note}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
