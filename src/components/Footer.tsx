import { Facebook, Instagram, Leaf, Twitter, Youtube } from 'lucide-react';

const shopLinks = ['Wellness', 'Skin Care', 'Hair Care', 'Teas'];
const companyLinks = ['Our story', 'Journal', 'Contact', 'Wholesale'];

export default function Footer() {
  return (
    <footer className="bg-moss-950 text-cream-100">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-100/10 text-cream-100">
                <Leaf className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <span className="font-display text-lg tracking-wide">
                Mayuri <span className="italic font-serif">Herbals</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm leading-relaxed text-cream-100/65">
              Handcrafted Ayurvedic remedies from Wayanad, Kerala. Grown with
              patience, prepared the slow way, made to be used every day.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  aria-label="Social link"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-cream-100/10 transition-colors duration-300 hover:bg-clay-500"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Shop">
            <h3 className="text-xs uppercase tracking-widest2 text-clay-300">Shop</h3>
            <ul className="mt-5 space-y-3">
              {shopLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#shop"
                    className="text-[15px] text-cream-100/70 transition-colors hover:text-cream-50"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="text-xs uppercase tracking-widest2 text-clay-300">Company</h3>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${
                      link === 'Our story'
                        ? 'story'
                        : link === 'Journal'
                        ? 'journal'
                        : link === 'Contact'
                        ? 'contact'
                        : 'top'
                    }`}
                    className="text-[15px] text-cream-100/70 transition-colors hover:text-cream-50"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream-100/10 pt-8 sm:flex-row">
          <p className="text-sm text-cream-100/50">
            © {new Date().getFullYear()} Mayuri Herbals. All rights reserved.
          </p>
          <p className="text-sm text-cream-100/50">
            These products are not intended to diagnose, treat, cure or prevent
            any disease.
          </p>
        </div>
      </div>
    </footer>
  );
}
