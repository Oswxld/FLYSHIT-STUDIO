import React from 'react';
import { ShoppingBag, Loader2, Menu, X, Zap } from 'lucide-react';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  cartCount: number;
  toggleCart: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView, cartCount, toggleCart }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { label: 'COLLECTION', view: AppView.SHOP },
    { label: 'CONCEPT LAB', view: AppView.LAB, icon: <Zap size={16} className="mr-1 inline-block text-fly-accent" /> },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-fly-black/90 backdrop-blur-md border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <button 
          onClick={() => setCurrentView(AppView.HOME)} 
          className="text-3xl font-display font-bold tracking-tighter hover:text-white text-zinc-200 transition-colors"
        >
          FLYSHIT
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setCurrentView(item.view)}
              className={`text-sm font-bold tracking-widest transition-all duration-300 flex items-center
                ${currentView === item.view ? 'text-white border-b-2 border-fly-accent' : 'text-zinc-500 hover:text-zinc-300'}
              `}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-6">
          <button 
            onClick={toggleCart} 
            className="relative group text-zinc-400 hover:text-white transition-colors"
          >
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-fly-accent text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-none">
                {cartCount}
              </span>
            )}
          </button>
          
          <button 
            className="md:hidden text-zinc-400 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-fly-black border-b border-zinc-800 p-6 flex flex-col space-y-4 animate-in slide-in-from-top-5">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setCurrentView(item.view);
                setMobileMenuOpen(false);
              }}
              className="text-left text-xl font-display font-bold text-zinc-400 hover:text-white hover:pl-2 transition-all"
            >
               {item.icon}
               {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
