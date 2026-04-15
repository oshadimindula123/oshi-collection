import { Button } from '../ui/Button';

export const Editorial = () => {
  return (
    <section className="relative overflow-hidden py-36" style={{ background: '#0D0D0D' }}>
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="opacity-0 translate-y-8 animate-fade-up">
            <p className="font-body font-light text-[10px] tracking-[0.4em] uppercase mb-6" style={{ color: '#D4B87A' }}>
              Craftsmanship
            </p>
            <h2 className="font-display text-5xl lg:text-7xl font-light leading-tight mb-6" style={{ color: '#FAF8F4' }}>
              40 Hours<br/><em>in the Making</em>
            </h2>
            <div className="w-12 h-px mb-8" style={{ background: '#D4B87A' }} />
            <p className="font-body font-light leading-relaxed mb-10 max-w-md" style={{ color: 'rgba(250,248,244,0.7)' }}>
              Every Oshi bag passes through the hands of master artisans. From cutting the leather to hand-stitching the final seam — no shortcut is ever taken.
            </p>
            <a href="#about">
              <Button variant="primary">Our Story</Button>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4 opacity-0 translate-y-8 animate-fade-up animation-delay-200">
            <div className="overflow-hidden aspect-[3/4]">
              <img 
                src="images/16.jpeg" 
                alt="Craft" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                onError={(e) => e.target.parentElement.style.background = '#222'}
              />
            </div>
            <div className="overflow-hidden aspect-[3/4] mt-12">
              <img 
                src="images/17.jpeg" 
                alt="Craft" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                onError={(e) => e.target.parentElement.style.background = '#333'}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
