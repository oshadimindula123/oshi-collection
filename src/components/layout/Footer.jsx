export const Footer = () => {
  const collections = [
    { name: 'Handbags', href: '#' },
    { name: 'Totes', href: '#' },
    { name: 'Clutches', href: '#' },
    { name: 'New Arrivals', href: '#' }
  ];

  const information = [
    { name: 'Our Story', href: '#about' },
    { name: 'Craftsmanship', href: '#' },
    { name: 'Sustainability', href: '#' },
    { name: 'Stores', href: '#' }
  ];

  const services = [
    { name: 'Contact Us', href: '#' },
    { name: 'Shipping & Returns', href: '#' },
    { name: 'Care Guide', href: '#' },
    { name: 'FAQ', href: '#' }
  ];

  return (
    <footer className="bg-[#0a0a0a] border-t border-gold/15 pt-20 pb-10">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <p className="font-display text-5xl font-light tracking-[0.25em] mb-6 text-ivory">OSHI</p>
            <p className="font-body font-light text-sm leading-relaxed mb-6 text-ivory/40">
              The art of carrying. Crafted by hand, carried with intention.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-ivory/40 hover:text-gold transition-colors" aria-label="Instagram">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="text-ivory/40 hover:text-gold transition-colors" aria-label="Pinterest">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.236 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.428 1.808-2.428.853 0 1.267.641 1.267 1.408 0 .858-.546 2.140-.828 3.33-.236.995.499 1.806 1.476 1.806 1.772 0 3.132-1.867 3.132-4.562 0-2.387-1.716-4.057-4.165-4.057-2.836 0-4.5 2.126-4.5 4.322 0 .856.33 1.773.741 2.274a.3.3 0 0 1 .069.286c-.076.315-.244 1.002-.277 1.141-.044.185-.147.224-.338.135-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <p className="font-body font-light text-[10px] tracking-[0.3em] uppercase mb-6 text-ivory/60">
              Collections
            </p>
            <ul className="space-y-3">
              {collections.map(item => (
                <li key={item.name}>
                  <a href={item.href} className="font-body font-light text-sm text-ivory/40 hover:text-gold transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-body font-light text-[10px] tracking-[0.3em] uppercase mb-6 text-ivory/60">
              Information
            </p>
            <ul className="space-y-3">
              {information.map(item => (
                <li key={item.name}>
                  <a href={item.href} className="font-body font-light text-sm text-ivory/40 hover:text-gold transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-body font-light text-[10px] tracking-[0.3em] uppercase mb-6 text-ivory/60">
              Client Services
            </p>
            <ul className="space-y-3">
              {services.map(item => (
                <li key={item.name}>
                  <a href={item.href} className="font-body font-light text-sm text-ivory/40 hover:text-gold transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gold/10 flex flex-col sm:flex-row justify-between items-center pt-8 gap-4">
          <p className="font-body font-light text-[10px] tracking-widest text-ivory/20">
            © 2025 OSHI. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="font-body font-light text-[10px] tracking-widest text-ivory/20 hover:text-gold transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="font-body font-light text-[10px] tracking-widest text-ivory/20 hover:text-gold transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
