import { Button } from '../ui/Button';
import { GoldDivider } from '../ui/GoldDivider';

export const FeaturedPiece = ({ onOpenModal }) => {
  return (
    <section className="py-24 lg:py-36">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-0 items-center">
          <div className="overflow-hidden aspect-[4/5] opacity-0 translate-y-8 animate-fade-up">
            <img 
              src="images/2.jpeg" 
              alt="Featured Piece"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              onError={(e) => e.target.parentElement.style.background = '#E8E4DE'}
            />
          </div>

          <div className="lg:pl-24 pt-12 lg:pt-0 opacity-0 translate-y-8 animate-fade-up animation-delay-150">
            <p className="font-body font-light text-[10px] tracking-[0.4em] uppercase text-gold mb-6">
              The Icon
            </p>
            <h2 className="font-display text-6xl lg:text-7xl font-light leading-tight mb-6">
              Featured<br/><em>Piece</em>
            </h2>
            <GoldDivider className="ml-0 mb-8" />
            <p className="font-body font-light text-warm-grey leading-relaxed mb-8 max-w-sm">
              Our signature silhouette — reimagined for the modern era. Handcrafted from the finest full-grain leather, each piece is numbered and signed by its maker.
            </p>
            <p className="font-display text-3xl font-light text-gold mb-10">$1,290</p>
            <Button variant="dark" onClick={() => onOpenModal(1)}>Discover More</Button>
          </div>
        </div>
      </div>
    </section>
  );
};
