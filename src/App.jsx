import { useState, useEffect } from 'react';
import { CustomCursor } from './components/ui/CustomCursor';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Marquee } from './components/sections/Marquee';
import { FeaturedPiece } from './components/sections/FeaturedPiece';
import { Categories } from './components/sections/Categories';
import { ProductsGrid } from './components/sections/ProductsGrid';
import { Editorial } from './components/sections/Editorial';
import { Favorites } from './components/sections/Favorites';
import { Lookbook } from './components/sections/Lookbook';
import { Testimonials } from './components/sections/Testimonials';
import { About } from './components/sections/About';
import { Newsletter } from './components/sections/Newsletter';
import { ProductModal } from './components/ui/ProductModal';
import { CartDrawer } from './components/ui/CartDrawer';
import { SearchOverlay } from './components/ui/SearchOverlay';
import { Toast } from './components/ui/Toast';
import { useProducts } from './hooks/useProducts';
import { useCart } from './hooks/useCart';
import { useFavorites } from './hooks/useFavorites';
import { useDarkMode } from './hooks/useDarkMode';

function App() {
  const { products, testimonials, loading } = useProducts();
  const { cart, addToCart, updateQty, removeFromCart, cartCount } = useCart();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState(null);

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
      document.querySelectorAll('.animate-fade-up:not(.visible)').forEach(el => observer.observe(el));
    };

    if (!loading) {
      setTimeout(observeFadeUps, 100);
    }
  }, [loading, products]);

  const handleOpenModal = (productId) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      setSelectedProduct(product);
      setIsModalOpen(true);
      document.body.style.overflow = 'hidden';
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = '';
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    showToast(`${product.name} added to your bag`);
  };

  const handleToggleFavorite = (productId) => {
    toggleFavorite(productId);
    const product = products.find(p => p.id === productId);
    if (product) {
      const message = isFavorite(productId) 
        ? `${product.name} removed from favorites`
        : `${product.name} added to favorites ♥`;
      showToast(message);
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      showToast('Your bag is empty');
      return;
    }
    showToast('Redirecting to checkout...');
    setTimeout(() => setIsCartOpen(false), 1000);
  };

  const handleSubscribe = (email) => {
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email');
      return;
    }
    showToast('Welcome to the inner circle ✦');
  };

  const handleFilterProducts = (filter) => {
    document.getElementById('new-arrivals')?.scrollIntoView({ behavior: 'smooth' });
  };

  const showToast = (message) => {
    setToast(message);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <p className="font-display text-2xl text-gold">Loading...</p>
      </div>
    );
  }

  return (
    <div className="bg-ivory text-noir overflow-x-hidden">
      <Header 
        onSearchToggle={() => setIsSearchOpen(!isSearchOpen)}
        onCartToggle={() => setIsCartOpen(!isCartOpen)}
        cartCount={cartCount}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
      />

      <Hero />
      <Marquee />
      <FeaturedPiece onOpenModal={handleOpenModal} />
      <Categories onFilterProducts={handleFilterProducts} />
      <ProductsGrid 
        products={products} 
        onOpenModal={handleOpenModal}
        onAddToCart={handleAddToCart}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
      />
      <Favorites 
        products={products}
        favorites={favorites}
        onOpenModal={handleOpenModal}
        onAddToCart={handleAddToCart}
        onToggleFavorite={handleToggleFavorite}
      />
      <Editorial />
      <Lookbook />
      <Testimonials testimonials={testimonials} />
      <About />
      <Newsletter onSubscribe={handleSubscribe} />
      <Footer />

      <ProductModal 
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={updateQty}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      <SearchOverlay 
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        onProductClick={handleOpenModal}
      />

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}

export default App;
