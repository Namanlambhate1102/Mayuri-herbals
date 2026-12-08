import { useState } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';

type Item = {
  id: string;
  name: string;
  line: string;
  image: string;
  imageClass: string;
  points: string[];
  theme: {
    bg: string;
    text: string;
    muted: string;
    chip: string;
    glow: string;
    button: string;
    buttonText: string;
  };
};

const items: Item[] = [
  {
    id: 'hair-oil',
    name: 'Mayuri Hair Oil',
    line: 'Traditional Ayurvedic hair care for a clean scalp and strong, dark hair.',
    image: '/products/hair-oil.jpg',
    imageClass: 'h-[420px] sm:h-[520px]',
    points: [
      'No dandruff & hairfall',
      '100% Ayurvedic',
      'Traditional Ayurvedic hair care',
    ],
    theme: {
      bg: '#1E351F',
      text: '#FDFBF6',
      muted: 'rgba(250,246,236,0.72)',
      chip: 'rgba(250,246,236,0.12)',
      glow: '#487F45',
      button: '#C07E43',
      buttonText: '#FDFBF6',
    },
  },
  {
    id: 'henna',
    name: 'Mayuri Henna, Natural Black',
    line: 'Premium henna powder with Ayurvedic conditioners, for colour that cares for your hair.',
    image: '/products/henna-black.jpg',
    imageClass: 'h-[400px] sm:h-[500px]',
    points: [
      'Aritha, bhringraj, shikakai & hibiscus',
      'Premium quality henna powder',
      'ISO 9001:2015 quality certification',
    ],
    theme: {
      bg: '#F3ECDA',
      text: '#0F1E10',
      muted: 'rgba(15,30,16,0.68)',
      chip: 'rgba(15,30,16,0.07)',
      glow: '#E2B98F',
      button: '#1E351F',
      buttonText: '#FDFBF6',
    },
  },
  {
    id: 'foot-cream',
    name: 'Noor Nikhar Foot Care Cream',
    line: 'Intensive moisturising care for dry, tired feet, in an advanced aloe formula.',
    image: '/products/foot-cream.jpg',
    imageClass: 'h-[420px] sm:h-[520px]',
    points: ['Aloe vera & vitamin E', 'Intensive moisturising', 'Advanced formula · 20 g'],
    theme: {
      bg: '#D5E8DF',
      text: '#1E351F',
      muted: 'rgba(30,53,31,0.7)',
      chip: 'rgba(30,53,31,0.09)',
      glow: '#98BE92',
      button: '#2D512C',
      buttonText: '#FDFBF6',
    },
  },
];

export default function Signature({ onAdd }: { onAdd: () => void }) {
  const [active, setActive] = useState(0);
  const [added, setAdded] = useState(false);
  const item = items[active];
  const t = item.theme;

  const handleAdd = () => {
    onAdd();
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <section id="range" className="bg-cream-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            centered
            eyebrow="The Mayuri range"
            title="Care for hair, colour and feet"
          />
        </Reveal>

        <Reveal delay={150}>
          <div
            className="relative mt-14 overflow-hidden rounded-[2rem] transition-colors duration-700 sm:mt-16"
            style={{ backgroundColor: t.bg, color: t.text }}
          >
            <div
              aria-hidden="true"
              className="absolute -left-24 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full opacity-40 blur-3xl transition-colors duration-700"
              style={{ backgroundColor: t.glow }}
            />

            <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:p-16">
              <div key={item.id} className="flex animate-fade-in justify-center">
                <img
                  src={item.image}
                  alt={item.name}
                  className={`${item.imageClass} w-auto rounded-2xl object-contain shadow-2xl shadow-black/30`}
                />
              </div>

              <div>
                <h3 className="font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
                  {item.name}
                </h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed" style={{ color: t.muted }}>
                  {item.line}
                </p>

                <ul className="mt-8 flex flex-wrap gap-3">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 rounded-full px-4 py-2 text-sm"
                      style={{ backgroundColor: t.chip }}
                    >
                      <Check className="h-4 w-4 flex-none" strokeWidth={2} />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <button
                    onClick={handleAdd}
                    className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 hover:brightness-110"
                    style={{ backgroundColor: t.button, color: t.buttonText }}
                  >
                    {added ? (
                      <>
                        <Check className="h-4 w-4" /> Added to cart
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" /> Add to cart
                      </>
                    )}
                  </button>
                  <a
                    href="#shop"
                    className="group inline-flex items-center gap-2 text-sm font-medium underline decoration-current/40 underline-offset-4"
                  >
                    See it in the shop
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>

                <div className="mt-12 flex gap-3" role="tablist" aria-label="Choose a product">
                  {items.map((it, i) => (
                    <button
                      key={it.id}
                      role="tab"
                      aria-selected={i === active}
                      aria-label={it.name}
                      onClick={() => setActive(i)}
                      className={`h-20 w-16 overflow-hidden rounded-xl border-2 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:h-24 sm:w-20 ${
                        i === active ? 'scale-105 opacity-100' : 'opacity-55 hover:opacity-90'
                      }`}
                      style={{
                        borderColor: i === active ? t.text : 'transparent',
                      }}
                    >
                      <img src={it.image} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
