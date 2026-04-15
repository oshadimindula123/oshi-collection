import { Button } from './Button';

export const ProductModal = ({ product, isOpen, onClose, onAddToCart }) => {
  if (!product) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div 
      className={`fixed inset-0 z-500 bg-noir/80 backdrop-blur-sm transition-opacity duration-400 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      onClick={handleOverlayClick}
    >
      <div className={`absolute top-1/2 left-1/2 bg-ivory w-full max-w-[900px] max-h-[90vh] overflow-y-auto transition-transform duration-400 ${isOpen ? '-translate-x-1/2 -translate-y-1/2' : '-translate-x-1/2 -translate-y-[46%]'}`}>
        <div className="grid md:grid-cols-2">
          <div className="overflow-hidden aspect-[3/4] md:aspect-auto">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.parentElement.style.background = '#E8E4DE';
                e.target.style.display = 'none';
              }}
            />
          </div>

          <div className="p-8 lg:p-12 flex flex-col justify-center">
            <button 
              onClick={onClose}
              className="self-end mb-6 hover:text-gold transition-colors cursor-none"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>

            <p className="font-body font-light text-[10px] tracking-[0.3em] uppercase text-gold mb-2">
              {product.category}
            </p>
            <h3 className="font-display text-4xl font-light mb-4">{product.name}</h3>
            <div className="w-8 h-px bg-gold mb-6" />
            <p className="font-body font-light text-sm leading-relaxed mb-6 text-warm-grey">
              {product.description}
            </p>

            <div className="mb-6">
              <p className="font-body font-light text-[10px] tracking-widest uppercase mb-3 text-warm-grey">
                Available Colors
              </p>
              <p className="font-body font-light text-sm text-noir">
                {product.colors.join(' · ')}
              </p>
            </div>

            <p className="font-display text-3xl font-light text-gold mb-8">
              {product.currency}{product.price.toLocaleString()}
            </p>

            <Button 
              variant="dark" 
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="w-full text-center py-4"
            >
              Add to Cart
            </Button>

            <p className="font-body font-light text-[10px] tracking-widest uppercase text-center mt-4 text-warm-grey">
              Complimentary shipping & returns
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
