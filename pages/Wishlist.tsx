import React from 'react';
import { Product } from '../types';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface WishlistProps {
  wishlist: Product[];
  removeFromWishlist: (id: string) => void;
  addToCart: (product: Product) => void;
}

export const Wishlist: React.FC<WishlistProps> = ({ wishlist, removeFromWishlist, addToCart }) => {
  if (wishlist.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-50 p-4">
        <div className="p-6 bg-white rounded-full shadow-sm mb-6 animate-fade-in">
          <Heart className="h-12 w-12 text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-charcoal-900 mb-2">Your wishlist is empty</h2>
        <p className="text-gray-500 mb-8 text-center">Save items you want to look at later.</p>
        <Link to="/shop" className="px-8 py-3 bg-earth-600 text-white rounded-lg font-semibold hover:bg-earth-700 transition shadow-lg hover:shadow-earth-600/20">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
            <Heart className="h-8 w-8 text-earth-600 fill-earth-600" />
            <h1 className="text-3xl font-bold text-charcoal-900">My Wishlist</h1>
            <span className="bg-earth-100 text-earth-700 text-xs font-bold px-2 py-1 rounded-full">{wishlist.length} Items</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlist.map((product, index) => (
                <div 
                    key={product.id} 
                    className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group animate-fade-in-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                >
                    <div className="relative aspect-square overflow-hidden bg-gray-100">
                        <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-full h-full object-cover transition duration-700 group-hover:scale-110" 
                        />
                        <button 
                            onClick={() => removeFromWishlist(product.id)}
                            className="absolute top-3 right-3 p-2 bg-white/90 rounded-full text-red-500 hover:bg-red-50 transition-colors shadow-sm"
                            title="Remove"
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                        <h3 className="text-lg font-bold text-charcoal-900 mb-1 line-clamp-1">{product.name}</h3>
                        <p className="text-sm text-gray-500 mb-3">{product.category}</p>
                        <p className="text-lg font-bold text-charcoal-900 mb-4">LKR {product.price.toLocaleString()}</p>
                        
                        <div className="mt-auto flex gap-2">
                             <button 
                                onClick={() => addToCart(product)}
                                className="flex-1 bg-charcoal-900 text-white py-2 rounded-lg text-sm font-bold hover:bg-earth-600 transition-colors"
                             >
                                Add to Cart
                             </button>
                             <Link
                                to={`/product/${product.id}`}
                                className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50"
                             >
                                <ArrowRight className="h-5 w-5" />
                             </Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};