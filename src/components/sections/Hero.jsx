import { useState, useEffect } from 'react';
import { Button } from '../ui/Button';

export const Hero = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = 'images/1.jpeg';
    img.onload = () => setImageLoaded(true);
  }, []);

  return (
    <section className="h-screen relative flex items-end overflow-hidden" id="home">
      <img 
        src="images/1.jpeg" 
        alt="Oshi Hero" 
        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[8000ms] ${imageLoaded ? 'scale-100' : 'scale-105'}`}
        onError={(e) => {
          e.target.style.background = 'linear-gradient(135deg,#2a2a2a 0%,#1a1a1a 100%)';
          e.target.style.objectFit = 'none';
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-noir/65 via-noir/20 to-transparent" />
      
      <div className="relative z-10 w-full px-8 lg:px-20 pb-20 lg:pb-28">
        <div className="max-w-2xl">
          <p className="font-body font-light text-[10px] tracking-[0.4em] uppercase text-gold mb-4">
            Spring / Summer 2025
          </p>
          <h1 className="font-display text-7xl lg:text-9xl font-light text-white leading-[0.9] mb-6">
            New<br/><em>Collection</em>
          </h1>
          <p className="font-body font-light text-white/70 text-sm tracking-wide mb-10 max-w-md leading-relaxed">
            Discover the art of understated luxury. Bags crafted for those who value elegance above all.
          </p>
          <a href="#new-arrivals">
            <Button variant="primary">Explore Collection</Button>
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 right-12 flex flex-col items-center gap-2 z-10">
        <p className="font-body font-light text-[9px] tracking-[0.3em] uppercase text-white/50 -rotate-90 mb-4">
          Scroll
        </p>
        <div className="w-px h-16 bg-white/20 relative overflow-hidden">
          <div className="w-full h-full bg-gold animate-bounce origin-top" />
        </div>
      </div>
    </section>
  );
};
