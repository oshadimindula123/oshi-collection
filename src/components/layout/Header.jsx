import { useState, useEffect } from 'react';

export const Header = ({ onSearchToggle, onCartToggle, cartCount, isDarkMode, onToggleDarkMode }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#new-arrivals', label: 'New Arrivals' },
    { href: '#new-arrivals', label: 'Products' },
    { href: '#favorites', label: 'Favorites' },
    { href: '#lookbook', label: 'Lookbook' },
    { href: '#about', label: 'About' }
  ];

  const textColor = scrolled ? 'text-noir' : 'text-white';
  const headerBg = scrolled ? 'bg-ivory/92 backdrop-blur-2xl border-b border-gold/20' : '';

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-100 transition-all duration-400 ${headerBg}`}>
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between py-2 border-b border-white/10">
            <p className="text-[10px] tracking-widest uppercase font-body font-light text-white/70">
              Complimentary shipping on orders over $500
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-[10px] tracking-widest uppercase font-body font-light text-white/70 hover:text-gold transition-colors">Stores</a>
              <a href="#" className="text-[10px] tracking-widest uppercase font-body font-light text-white/70 hover:text-gold transition-colors">Contact</a>
            </div>
          </div>

          <div className="flex items-center justify-between py-5">
            <a href="#" className={`font-display text-4xl font-light tracking-[0.25em] transition-colors ${textColor}`}>
              OSHI
            </a>

            <nav className="hidden lg:flex items-center gap-10">
              {navLinks.map(link => (
                <a 
                  key={link.href}
                  href={link.href} 
                  className={`font-body font-light text-[11px] tracking-[0.2em] uppercase transition-colors relative pb-0.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-gold after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100 ${textColor}`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-5">
              <button 
                onClick={onSearchToggle}
                className={`${textColor}/80 hover:text-gold transition-colors`}
                aria-label="Search"
              >
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="7"/>
                  <path d="M21 21l-4.35-4.35"/>
                </svg>
              </button>

              <a href="#favorites" className={`${textColor}/80 hover:text-gold transition-colors`} aria-label="Favorites">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </a>

              <button 
                onClick={onToggleDarkMode}
                className={`${textColor}/80 hover:text-gold transition-colors`}
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="5"/>
                    <line x1="12" y1="1" x2="12" y2="3"/>
                    <line x1="12" y1="21" x2="12" y2="23"/>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                    <line x1="1" y1="12" x2="3" y2="12"/>
                    <line x1="21" y1="12" x2="23" y2="12"/>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                  </svg>
                ) : (
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                  </svg>
                )}
              </button>

              <button 
                onClick={onCartToggle}
                className={`${textColor}/80 hover:text-gold transition-colors relative`}
                aria-label="Cart"
              >
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-gold text-white text-[9px] rounded-full flex items-center justify-center font-body font-medium">
                  {cartCount}
                </span>
              </button>

              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`lg:hidden ${textColor}/80`}
                aria-label="Menu"
              >
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <line x1="3" y1="12" x2="21" y2="12"/>
                  <line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-200 bg-noir transition-transform duration-500 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full p-8">
          <div className="flex justify-between items-center mb-16">
            <p className="font-display text-4xl font-light tracking-[0.25em] text-ivory">OSHI</p>
            <button onClick={() => setMobileMenuOpen(false)} className="text-ivory cursor-none">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
          <nav className="flex flex-col gap-8">
            {navLinks.map(link => (
              <a 
                key={link.href}
                href={link.href} 
                onClick={() => setMobileMenuOpen(false)}
                className="font-display text-4xl font-light italic text-ivory"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto">
            <div className="w-12 h-px bg-gold mb-8" />
            <p className="font-body font-light text-sm text-ivory/40">The Art of Carrying</p>
          </div>
        </div>
      </div>
    </>
  );
};
