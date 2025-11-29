import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { Filter, Search, X, Eye, Heart } from 'lucide-react';
import { Product } from '../types';
import { QuickViewModal } from '../components/QuickViewModal';

interface ShopProps {
  addToCart: (product: Product) => void;
  toggleWishlist?: (product: Product) => void;
  wishlist?: Product[];
}

export const Shop: React.FC<ShopProps> = ({ addToCart, toggleWishlist, wishlist = [] }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [activeCategory, setActiveCategory] = useState<string>(categoryParam || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Quick View State
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    setActiveCategory(categoryParam || 'all');
  }, [categoryParam]);

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'kit', label: 'Complete Kits' },
    { id: 'component', label: 'Components' },
    { id: 'control', label: 'Automation' },
    { id: 'fertigation', label: 'Fertigation' },
  ];

  const isInWishlist = (id: string) => wishlist.some(item => item.id === id);

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-8 gap-4 opacity-0 animate-fade-in-up">
          <div>
            <h1 className="text-3xl font-bold text-charcoal-900">Shop Irrigation</h1>
            <p className="text-gray-500 mt-1">Premium quality equipment for every scale.</p>
          </div>
          
          <div className="w-full md:w-96 relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
             </div>
             <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-earth-500 focus:border-earth-500 sm:text-sm shadow-sm transition-all hover:shadow-md"
             />
             {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                   <X className="h-4 w-4" />
                </button>
             )}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="w-full lg:w-64 flex-shrink-0 opacity-0 animate-fade-in-left delay-100">
             <div className="bg-white p-6 rounded-xl shadow-sm sticky top-24 border border-gray-100">
                <div className="flex items-center gap-2 mb-6 text-charcoal-900 font-semibold">
                   <Filter className="h-5 w-5" />
                   <span>Categories</span>
                </div>
                <div className="space-y-2">
                   {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setActiveCategory(cat.id);
                          setSearchParams(cat.id === 'all' ? {} : { category: cat.id });
                        }}
                        className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                          activeCategory === cat.id 
                            ? 'bg-earth-600 text-white font-medium shadow-md shadow-earth-600/20 transform scale-105' 
                            : 'text-gray-600 hover:bg-gray-50 hover:pl-5'
                        }`}
                      >
                        {cat.label}
                      </button>
                   ))}
                </div>
             </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl border border-gray-100 border-dashed animate-scale-in">
                    <p className="text-gray-500 text-lg">No products found matching "{searchQuery}"</p>
                    <button 
                        onClick={() => {setSearchQuery(''); setActiveCategory('all');}}
                        className="mt-4 text-earth-600 font-medium hover:underline"
                    >
                        Clear filters
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                    <div 
                        key={product.id} 
                        className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100 group opacity-0 animate-fade-in-up"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                    <div className="relative aspect-square overflow-hidden bg-gray-100">
                        <Link to={`/product/${product.id}`} className="block w-full h-full">
                            <img 
                                src={product.image} 
                                alt={product.name} 
                                className="w-full h-full object-cover transition duration-700 group-hover:scale-110" 
                            />
                        </Link>
                        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-charcoal-900 uppercase tracking-wide shadow-sm">
                            {product.category}
                        </div>
                        
                        {/* Quick Action Overlay */}
                        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                            <button 
                                onClick={() => setQuickViewProduct(product)}
                                className="p-3 bg-white rounded-full shadow-lg hover:bg-earth-600 hover:text-white transition-colors text-gray-700"
                                title="Quick View"
                            >
                                <Eye className="h-5 w-5" />
                            </button>
                            <button 
                                onClick={() => toggleWishlist && toggleWishlist(product)}
                                className={`p-3 bg-white rounded-full shadow-lg hover:bg-red-50 transition-colors ${isInWishlist(product.id) ? 'text-red-500' : 'text-gray-700 hover:text-red-500'}`}
                                title="Add to Wishlist"
                            >
                                <Heart className={`h-5 w-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                            </button>
                        </div>
                    </div>
                    
                    <div className="p-5 flex flex-col flex-1">
                        <Link to={`/product/${product.id}`} className="block mb-2">
                            <h3 className="text-lg font-bold text-charcoal-900 hover:text-earth-600 transition-colors line-clamp-2">
                            {product.name}
                            </h3>
                        </Link>
                        <p className="text-sm text-gray-500 mb-4 line-clamp-2">{product.shortDescription}</p>
                        
                        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
                            <span className="text-xl font-bold text-charcoal-900">
                            LKR {product.price.toLocaleString()}
                            </span>
                            <button 
                            onClick={() => addToCart(product)}
                            className="bg-charcoal-900 hover:bg-earth-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-lg shadow-charcoal-900/10 hover:shadow-earth-600/20 active:scale-95"
                            >
                            Add to Cart
                            </button>
                        </div>
                    </div>
                    </div>
                ))}
                </div>
            )}
          </div>
        </div>

        {/* Quick View Modal */}
        <QuickViewModal 
            product={quickViewProduct} 
            isOpen={!!quickViewProduct} 
            onClose={() => setQuickViewProduct(null)} 
            addToCart={addToCart}
        />
      </div>
    </div>
  );
};