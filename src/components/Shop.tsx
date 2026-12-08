import { useMemo, useState } from 'react';
import { Check, Plus, Star } from 'lucide-react';
import { productCategories, products, type Product } from '../data/products';
import { Reveal, SectionHeading } from './Reveal';

function ProductCard({
  product,
  onAdd,
  added,
}: {
  product: Product;
  onAdd: (id: string) => void;
  added: boolean;
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-moss-900/10">
      <div className="relative aspect-[4/5] overflow-hidden bg-cream-200">
        {product.pack ? (
          <>
            <img
              src={product.image}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-2xl"
            />
            <img
              src={product.image}
              alt={product.name}
              className="relative h-full w-full object-contain p-4 drop-shadow-xl transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </>
        ) : (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-moss-800/90 px-3 py-1 text-[11px] uppercase tracking-wider text-cream-100 backdrop-blur">
            {product.badge}
          </span>
        )}
        <button
          onClick={() => onAdd(product.id)}
          aria-label={`Add ${product.name} to cart`}
          className={`absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition-all duration-300 ${
            added
              ? 'bg-moss-600 text-cream-50'
              : 'bg-cream-50 text-moss-900 hover:bg-clay-500 hover:text-cream-50'
          }`}
        >
          {added ? (
            <Check className="h-5 w-5" />
          ) : (
            <Plus className="h-5 w-5" />
          )}
        </button>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] uppercase tracking-widest2 text-clay-600">
          {product.category}
        </p>
        <h3 className="mt-2 font-display text-xl text-moss-900">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-moss-950/60">
          {product.description}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-moss-900/10 pt-4">
          {product.price !== undefined ? (
            <span className="font-display text-lg text-moss-900">
              ${product.price}
              {product.unit && (
                <span className="ml-1 font-sans text-xs font-normal text-moss-950/50">
                  / {product.unit}
                </span>
              )}
            </span>
          ) : (
            <a
              href="#contact"
              className="text-sm text-moss-800 underline decoration-clay-400 underline-offset-4 hover:text-clay-600"
            >
              Ask for price{product.unit ? ` · ${product.unit}` : ''}
            </a>
          )}
          {product.rating !== undefined && (
            <span className="flex items-center gap-1 text-sm text-moss-950/70">
              <Star className="h-4 w-4 fill-clay-500 text-clay-500" />
              {product.rating.toFixed(1)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Shop({
  onAdd,
}: {
  onAdd: (name: string) => void;
}) {
  const [category, setCategory] = useState('All');
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const visible = useMemo(
    () =>
      category === 'All'
        ? products
        : products.filter((p) => p.category === category),
    [category]
  );

  const handleAdd = (id: string) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    onAdd(product.name);
    setJustAdded(id);
    window.setTimeout(() => setJustAdded((cur) => (cur === id ? null : cur)), 1400);
  };

  return (
    <section id="shop" className="bg-cream-100 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Shop"
              title="Remedies for daily ritual"
            />
          </Reveal>
          <Reveal delay={120}>
            <div className="flex flex-wrap gap-2">
              {productCategories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`rounded-full px-4 py-2 text-sm tracking-wide transition-all duration-300 ${
                    category === c
                      ? 'bg-moss-800 text-cream-50'
                      : 'bg-white text-moss-800 hover:bg-moss-100'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 100}>
              <ProductCard product={p} onAdd={handleAdd} added={justAdded === p.id} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
