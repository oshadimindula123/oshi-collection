export const Marquee = () => {
  const items = [
    'Crafted Excellence',
    'Timeless Design',
    'Handmade Luxury',
    'The Oshi Atelier',
    'Spring Summer 2025',
    'New Arrivals'
  ];

  return (
    <div className="bg-noir py-4 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap hover:pause">
        {[...items, ...items].map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-8 pr-8 text-white/30 font-body font-light text-[10px] tracking-[0.3em] uppercase">
            <span>{item}</span>
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};
