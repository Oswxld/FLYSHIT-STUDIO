import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import ConceptLab from './components/ConceptLab';
import CartSidebar from './components/CartSidebar';
import { PRODUCTS } from './constants';
import { AppView, CartItem, Product } from './types';

function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Initialize view or persistence if needed
  useEffect(() => {
    // Optional: Load cart from local storage
  }, []);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.HOME:
        return <Hero setCurrentView={setCurrentView} />;
      case AppView.SHOP:
        return <ProductList products={PRODUCTS} addToCart={addToCart} />;
      case AppView.LAB:
        return <ConceptLab />;
      default:
        return <Hero setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-fly-black text-white overflow-x-hidden selection:bg-fly-accent selection:text-white">
      <Header 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
        toggleCart={() => setIsCartOpen(!isCartOpen)}
      />
      
      <main className="relative z-10">
        {renderView()}
      </main>

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        removeFromCart={removeFromCart}
      />

      {/* Persistent footer only on Shop/Lab pages */}
      {currentView !== AppView.HOME && (
        <footer className="border-t border-zinc-900 py-12 px-6 mt-20 bg-black">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-zinc-600 text-sm font-mono">
            <p>&copy; 2025 FLYSHIT. ALL RIGHTS RESERVED.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">INSTAGRAM</a>
              <a href="#" className="hover:text-white">TWITTER</a>
              <a href="#" className="hover:text-white">LEGAL</a>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;
