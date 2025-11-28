import React, { useState } from 'react';
import { Product } from '../types';
import { Plus, Eye } from 'lucide-react';
import { generateProductDescription } from '../services/geminiService';

interface ProductListProps {
  products: Product[];
  addToCart: (product: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, addToCart }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [aiDescriptions, setAiDescriptions] = useState<Record<string, string>>({});
  const [loadingDesc, setLoadingDesc] = useState<Record<string, boolean>>({});

  const handleGenerateDescription = async (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    if (aiDescriptions[product.id] || loadingDesc[product.id]) return;

    setLoadingDesc(prev => ({ ...prev, [product.id]: true }));
    try {
      const desc = await generateProductDescription(product.name);
      setAiDescriptions(prev => ({ ...prev, [product.id]: desc }));
    } finally {
      setLoadingDesc(prev => ({ ...prev, [product.id]: false }));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-4xl md:text-6xl font-display font-bold mb-12 text-white flex items-center">
        <span className="w-4 h-4 bg-fly-accent mr-6"></span>
        LATEST DROPS
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8">
        {products.map((product) => (
          <div 
            key={product.id}
            className="group relative flex flex-col"
            onMouseEnter={() => setHoveredId(product.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Image Container */}
            <div className="relative w-full aspect-[3/4] overflow-hidden bg-zinc-900 border border-zinc-800">
              <img 
                src={product.image} 
                alt={product.name}
                className={`w-full h-full object-cover transition-transform duration-700 ease-in-out ${hoveredId === product.id ? 'scale-110 grayscale-0' : 'scale-100 grayscale'}`}
              />
              
              {/* Overlay Actions */}
              <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 flex items-center justify-center ${hoveredId === product.id ? 'opacity-100' : 'opacity-0'}`}>
                <button 
                  onClick={() => addToCart(product)}
                  className="bg-white text-black px-8 py-3 font-bold tracking-widest hover:bg-fly-accent hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300"
                >
                  ADD TO CART
                </button>
              </div>

              {/* Tag */}
              <div className="absolute top-4 left-4 bg-black/80 backdrop-blur px-3 py-1 text-xs font-mono text-white border border-zinc-700">
                {product.category}
              </div>
            </div>

            {/* Info */}
            <div className="mt-6 flex justify-between items-start border-t border-zinc-800 pt-4">
              <div>
                <h3 className="text-xl font-bold text-zinc-200 group-hover:text-fly-accent transition-colors">{product.name}</h3>
                <div className="mt-2 text-sm text-zinc-500 min-h-[40px]">
                   {loadingDesc[product.id] ? (
                     <span className="animate-pulse">Analyzing fabric data...</span>
                   ) : aiDescriptions[product.id] ? (
                     <span className="text-zinc-400 italic font-serif">"{aiDescriptions[product.id]}"</span>
                   ) : (
                     <div className="flex items-center space-x-2">
                       <span>{product.description}</span>
                       <button 
                        onClick={(e) => handleGenerateDescription(e, product)}
                        className="text-xs border border-zinc-700 px-2 py-0.5 hover:bg-zinc-800 text-zinc-400"
                        title="Generate AI Description"
                       >
                         AI ANALYZE
                       </button>
                     </div>
                   )}
                </div>
              </div>
              <span className="text-xl font-mono text-white">${product.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
