import { Button } from './Button';

export const CartDrawer = ({ isOpen, onClose, cart, onUpdateQty, onRemove, onCheckout }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className={`fixed inset-0 z-300 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <div 
        className={`absolute inset-0 bg-noir/50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      
      <div className={`absolute top-0 right-0 h-full w-full max-w-md bg-ivory flex flex-col transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-8 border-b border-stone">
          <h3 className="font-display text-2xl font-light">Your Bag</h3>
          <button onClick={onClose} className="hover:text-gold transition-colors cursor-none">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          {cart.length === 0 ? (
            <p className="font-body font-light text-sm text-center py-16 text-warm-grey">
              Your bag is empty
            </p>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 mb-6 pb-6 border-b border-stone">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-20 h-24 object-cover flex-shrink-0"
                  onError={(e) => {
                    e.target.style.background = '#E8E4DE';
                    e.target.style.display = 'none';
                  }}
                />
                <div className="flex-1">
                  <p className="font-body font-light text-[9px] tracking-widest uppercase mb-1 text-warm-grey">
                    {item.category}
                  </p>
                  <p className="font-display text-lg font-light mb-1">{item.name}</p>
                  <p className="font-body font-light text-sm mb-2 text-gold">
                    ${item.price.toLocaleString()}
                  </p>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => onUpdateQty(item.id, -1)}
                      className="w-6 h-6 border border-stone flex items-center justify-center text-sm cursor-none hover:bg-noir hover:text-ivory transition-colors"
                    >
                      −
                    </button>
                    <span className="font-body font-light text-sm">{item.qty}</span>
                    <button 
                      onClick={() => onUpdateQty(item.id, 1)}
                      className="w-6 h-6 border border-stone flex items-center justify-center text-sm cursor-none hover:bg-noir hover:text-ivory transition-colors"
                    >
                      +
                    </button>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="ml-auto text-xs text-warm-grey hover:text-gold transition-colors cursor-none"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-8 border-t border-stone">
          <div className="flex justify-between mb-6">
            <p className="font-body font-light text-[10px] tracking-widest uppercase text-warm-grey">
              Total
            </p>
            <p className="font-display text-xl">${total.toLocaleString()}</p>
          </div>
          <Button 
            variant="dark" 
            onClick={onCheckout}
            className="w-full text-center py-4"
          >
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </div>
  );
};
