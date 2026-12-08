const items = [
  '100% natural',
  'No synthetic additives',
  'Quality since 1980',
  'ISO 9001:2015 certified',
  'Cruelty free',
  'Farm traced botanicals',
  'Small-batch crafted',
  'Sustainably packaged',
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div
      className="overflow-hidden border-y border-moss-950/10 bg-cream-100 py-4"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 text-xs uppercase tracking-widest2 text-moss-800"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-clay-400" />
          </span>
        ))}
      </div>
    </div>
  );
}
