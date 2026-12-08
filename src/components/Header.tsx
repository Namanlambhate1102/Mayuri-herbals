import { useEffect, useState } from 'react';
import { Menu, X, Leaf, ShoppingBag } from 'lucide-react';

const links = [
  { label: 'Range', href: '#range' },
  { label: 'Shop', href: '#shop' },
  { label: 'Our Story', href: '#story' },
  { label: 'Ingredients', href: '#ingredients' },
  { label: 'Journal', href: '#journal' },
  { label: 'Contact', href: '#contact' },
];

export default function Header({ cartCount }: { cartCount: number }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream-50/95 backdrop-blur-md shadow-[0_1px_0_rgba(30,53,31,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
              scrolled ? 'bg-moss-700 text-cream-100' : 'bg-cream-100/90 text-moss-800'
            }`}
          >
            <Leaf className="h-4 w-4" strokeWidth={1.5} />
          </span>
          <span
            className={`font-display text-lg tracking-wide transition-colors ${
              scrolled ? 'text-moss-900' : 'text-cream-50'
            }`}
          >
            Mayuri <span className="italic font-serif">Herbals</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm tracking-wide transition-colors hover:opacity-100 ${
                scrolled
                  ? 'text-moss-800 opacity-70'
                  : 'text-cream-100 opacity-80'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#shop"
            aria-label="View cart"
            className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
              scrolled
                ? 'text-moss-900 hover:bg-moss-100'
                : 'text-cream-50 hover:bg-cream-50/10'
            }`}
          >
            <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-clay-500 text-[10px] font-medium text-cream-50">
                {cartCount}
              </span>
            )}
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className={`flex h-10 w-10 items-center justify-center rounded-full md:hidden ${
              scrolled ? 'text-moss-900' : 'text-cream-50'
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-moss-900/10 bg-cream-50 px-5 pb-6 pt-2 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 font-display text-xl text-moss-900"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
