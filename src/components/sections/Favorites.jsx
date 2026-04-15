import { useEffect } from 'react';
import { GoldDivider } from '../ui/GoldDivider';

export const Favorites = ({ products, favorites, onOpenModal, onAddToCart, onToggleFavorite }) => {
  const favoriteProducts = products.filter(p => favorites.includes(p.id));

  useEffect(() => {
    const observeFadeUps = () => {
      const observer = new IntersectionObserver(
        entries => {
          entries.forEach(e => {
            if (e.isIntersecting) {
              e.target.classList.add('visible');
              observer.unobserve(e.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      
      const elements = document.querySelectorAll('.animate-fade-up:not(.visible)');
      elements.forEach(el => observer.observe(el));
      
      return () => observer.disconnect();
    };

    const timer = setTimeout(observeFadeUps, 50);
    return () => clearTimeout(timer);
  }, [favoriteProducts]);

  return (
    <section className="py-24 lg:py-36" id="favorites">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 opacity-0 translate-y-8 animate-fade-up">
          <p className="font-body font-light text-[10px] tracking-[0.4em] uppercase text-gold mb-4">
            Your Collection
          </p>
          <h2 className="font-display text-5xl lg:text-6xl font-light mb-4">Favorites</h2>
          <GoldDivider className="mb-8" />
        </div>

        {favoriteProducts.length === 0 ? (
          <div className="text-center py-20">
            <svg 
              width="64" 
              height="64" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              viewBox="0 0 24 24"
              className="mx-auto mb-6 text-warm-grey"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <p className="font-display text-2xl font-light mb-2" style={{ color: 'var(--noir)' }}>
              No favorites yet
            </p>
            <p className="font-body font-light text-sm" style={{ color: 'var(--warm-grey)' }}>
              Start adding products to your favorites by clicking the heart icon
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {favoriteProducts.map((product, idx) => (
              <div 
                key={product.id}
                className="opacity-0 translate-y-8 animate-fade-up cursor-interactive dark:border dark:border-gold"
                style={{ 
                  transitionDelay: `${(idx % 4) * 0.08}s`,
                  backgroundColor: 'var(--ivory)'
                }}
              >
                {product.tag && (
                  <span className="absolute top-4 left-4 z-10 font-body font-light text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 bg-gold text-white">
                    {product.tag}
                  </span>
                )}
                <div className="overflow-hidden relative group">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-107"
                    onError={(e) => {
                      e.target.parentElement.style.background = '#E8E4DE';
                      e.target.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-noir/0 group-hover:bg-noir/12 transition-all duration-400" />
                  
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(product.id);
                    }}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer z-20 hover:bg-gold hover:text-white dark:bg-noir/80 dark:text-gold dark:border dark:border-gold/50 bg-gold text-white"
                    aria-label="Remove from favorites"
                  >
                    <svg 
                      width="18" 
                      height="18" 
                      fill="currentColor"
                      stroke="currentColor" 
                      strokeWidth="1.5" 
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                  </button>

                  <div className="absolute bottom-0 left-0 right-0 flex gap-0 translate-y-full group-hover:translate-y-0 transition-transform duration-350">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(product);
                      }}
                      className="flex-1 bg-noir text-ivory font-body font-light text-[10px] tracking-[0.25em] uppercase py-3.5 text-center cursor-pointer hover:bg-gold transition-colors"
                    >
                      Add to Cart
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenModal(product.id);
                      }}
                      className="flex-1 bg-gold text-white font-body font-light text-[10px] tracking-[0.25em] uppercase py-3.5 text-center cursor-pointer hover:bg-noir transition-colors"
                    >
                      Quick View
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-body font-light text-[9px] tracking-[0.25em] uppercase mb-1" style={{ color: 'var(--warm-grey)' }}>
                    {product.category}
                  </p>
                  <p className="font-display text-lg font-light mb-1" style={{ color: 'var(--noir)' }}>{product.name}</p>
                  <p className="font-body font-light text-sm" style={{ color: 'var(--gold)' }}>
                    {product.currency}{product.price.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
