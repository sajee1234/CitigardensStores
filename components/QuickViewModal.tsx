import React from 'react';
import { Product } from '../types';
import { X, ShoppingCart, Star, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  addToCart: (product: Product) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, isOpen, onClose, addToCart }) => {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-charcoal-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden animate-scale-in flex flex-col md:flex-row max-h-[90vh]">
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-gray-100 transition-colors"
        >
            <X className="h-5 w-5 text-gray-500" />
        </button>

        {/* Image */}
        <div className="w-full md:w-1/2 bg-gray-100 relative">
            <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-charcoal-900 uppercase tracking-wide">
                {product.category}
            </div>
        </div>

        {/* Content */}
        <div className="w-full md:w-1/2 p-8 flex flex-col overflow-y-auto">
            <h2 className="text-2xl font-bold text-charcoal-900 mb-2">{product.name}</h2>
            
            <div className="flex items-center gap-2 mb-4">
                <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < 4 ? 'fill-current' : 'text-gray-300'}`} />
                    ))}
                </div>
                <span className="text-xs text-gray-500">(24 Reviews)</span>
            </div>

            <p className="text-2xl font-bold text-earth-600 mb-6">LKR {product.price.toLocaleString()}</p>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
                {product.shortDescription}
            </p>

            <div className="space-y-3 mb-8">
                {product.features.slice(0, 3).map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-earth-600 mt-1 shrink-0" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </div>
                ))}
            </div>

            <div className="mt-auto flex flex-col gap-3">
                <button 
                    onClick={() => {
                        addToCart(product);
                        onClose();
                    }}
                    className="w-full py-3 bg-charcoal-900 text-white rounded-xl font-bold hover:bg-earth-600 transition-colors flex items-center justify-center gap-2"
                >
                    <ShoppingCart className="h-5 w-5" /> Add to Cart
                </button>
                <Link 
                    to={`/product/${product.id}`}
                    onClick={onClose}
                    className="w-full py-3 border border-gray-300 text-charcoal-900 rounded-xl font-bold hover:bg-gray-50 transition-colors text-center"
                >
                    View Full Details
                </Link>
            </div>
        </div>
      </div>
    </div>
  );
};