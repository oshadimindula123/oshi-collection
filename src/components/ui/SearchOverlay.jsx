import { useState } from 'react';

export const SearchOverlay = ({ isOpen, onClose, products, onProductClick }) => {
  const [query, setQuery] = useState('');

  const results = query.trim() 
    ? products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 4)
    : [];

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  return (
    <div className={`fixed inset-0 z-200 bg-ivory/97 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
      <div className="max-w-2xl mx-auto px-6 pt-40">
        <button 
          onClick={handleClose}
          className="absolute top-8 right-8 cursor-none hover:text-gold transition-colors"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <p className="font-body font-light text-[10px] tracking-[0.4em] uppercase text-gold mb-8">
          Search
        </p>

        <input 
          type="text" 
          placeholder="Search for bags, collections..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full font-display text-4xl font-light border-b-2 border-noir bg-transparent outline-none pb-4"
          autoFocus
        />

        <div className="mt-8 grid grid-cols-2 gap-4">
          {results.length === 0 && query.trim() && (
            <p className="font-body font-light text-sm col-span-2 text-warm-grey">
              No results found.
            </p>
          )}
          {results.map(product => (
            <div 
              key={product.id}
              onClick={() => {
                onProductClick(product.id);
                handleClose();
              }}
              className="flex gap-3 items-center cursor-none group cursor-interactive"
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-16 h-20 object-cover flex-shrink-0"
                onError={(e) => {
                  e.target.style.background = '#E8E4DE';
                  e.target.style.display = 'none';
                }}
              />
              <div>
                <p className="font-display text-lg group-hover:text-gold transition-colors">
                  {product.name}
                </p>
                <p className="font-body font-light text-sm text-warm-grey">
                  ${product.price.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
