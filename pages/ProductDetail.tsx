import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { Check, Truck, ShieldCheck, ArrowLeft, Star, RotateCcw, Package, Share2, Facebook, Twitter, MessageCircle } from 'lucide-react';

interface ProductDetailProps {
  addToCart: (product: Product) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ addToCart }) => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);
  const [activeTab, setActiveTab] = useState<'desc' | 'reviews'>('desc');

  if (!product) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
        <Link to="/shop" className="text-earth-600 hover:underline">Back to Shop</Link>
      </div>
    );
  }

  const averageRating = product.reviews 
    ? (product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length).toFixed(1)
    : 'N/A';
  
  const shareUrl = window.location.href;
  const shareText = `Check out this ${product.name} at Citigarden Stores!`;

  return (
    <div className="bg-white min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link to="/shop" className="inline-flex items-center text-gray-500 hover:text-earth-600 mb-8 transition font-medium animate-fade-in-left">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Image Section */}
          <div className="space-y-4 opacity-0 animate-fade-in-right">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm relative group">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
                 <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                 <span className="text-sm font-bold text-charcoal-900">{averageRating}</span>
                 <span className="text-xs text-gray-500">({product.reviews?.length || 0})</span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="aspect-square rounded-xl bg-gray-50 cursor-pointer hover:ring-2 ring-earth-500 overflow-hidden transition-all">
                   <img src={`https://picsum.photos/200/200?random=${i}`} className="w-full h-full object-cover opacity-80 hover:opacity-100" alt="Thumbnail" />
                </div>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col opacity-0 animate-fade-in-left delay-100">
            <div className="mb-4">
              <span className="text-earth-600 font-bold text-xs bg-earth-50 px-3 py-1.5 rounded-full uppercase tracking-wider border border-earth-100">
                {product.category}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal-900 mb-4 tracking-tight leading-tight">{product.name}</h1>
            <p className="text-3xl font-bold text-charcoal-900 mb-6">LKR {product.price.toLocaleString()}</p>
            
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              {product.shortDescription}
            </p>

            <div className="space-y-4 mb-8">
              <button 
                onClick={() => addToCart(product)}
                className="w-full bg-earth-600 hover:bg-earth-700 text-white text-lg font-bold py-4 rounded-xl shadow-lg shadow-earth-600/20 transition-all transform active:scale-[0.98] hover:shadow-xl"
              >
                Add to Cart
              </button>
            </div>

             {/* Shipping & Returns Info Block */}
             <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 hover:shadow-sm transition">
                    <div className="flex items-center gap-2 mb-2 text-blue-800 font-bold">
                        <Truck className="h-5 w-5" />
                        <span className="text-sm">Island-wide Shipping</span>
                    </div>
                    <p className="text-xs text-blue-600/80">
                        WP: 1-2 Days<br/>Outstation: 2-4 Days
                    </p>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:shadow-sm transition">
                    <div className="flex items-center gap-2 mb-2 text-gray-800 font-bold">
                        <RotateCcw className="h-5 w-5" />
                        <span className="text-sm">7-Day Returns</span>
                    </div>
                    <p className="text-xs text-gray-500">
                        Easy returns for unused items in original packaging.
                    </p>
                </div>
             </div>

             {/* Social Sharing */}
             <div className="mb-8">
                <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Share2 className="h-4 w-4" /> Share with friends
                </h4>
                <div className="flex gap-3">
                    <a 
                        href={`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-[#25D366] text-white hover:opacity-90 transition-all hover:scale-110"
                        title="Share on WhatsApp"
                    >
                        <MessageCircle className="h-5 w-5" />
                    </a>
                    <a 
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-[#1877F2] text-white hover:opacity-90 transition-all hover:scale-110"
                        title="Share on Facebook"
                    >
                        <Facebook className="h-5 w-5" />
                    </a>
                    <a 
                        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-[#1DA1F2] text-white hover:opacity-90 transition-all hover:scale-110"
                        title="Share on Twitter"
                    >
                        <Twitter className="h-5 w-5" />
                    </a>
                </div>
             </div>

            {/* Feature List */}
            <div className="border-t border-gray-100 pt-8">
              <h3 className="font-bold text-lg mb-4 text-charcoal-900">Key Features</h3>
              <ul className="space-y-3">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="mt-1 p-0.5 bg-earth-100 rounded-full animate-pulse-soft">
                        <Check className="h-3 w-3 text-earth-600 stroke-[3]" />
                    </div>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Tabs: Specs & Reviews */}
        <div className="mt-8 border-b border-gray-200 opacity-0 animate-fade-in-up delay-200">
           <div className="flex gap-8">
              <button 
                onClick={() => setActiveTab('desc')}
                className={`pb-4 text-lg font-bold transition-colors relative ${activeTab === 'desc' ? 'text-earth-600' : 'text-gray-500 hover:text-charcoal-900'}`}
              >
                 Description & Specs
                 {activeTab === 'desc' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-earth-600 animate-scale-in"></div>}
              </button>
              <button 
                 onClick={() => setActiveTab('reviews')}
                 className={`pb-4 text-lg font-bold transition-colors relative ${activeTab === 'reviews' ? 'text-earth-600' : 'text-gray-500 hover:text-charcoal-900'}`}
              >
                 Customer Reviews ({product.reviews?.length || 0})
                 {activeTab === 'reviews' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-earth-600 animate-scale-in"></div>}
              </button>
           </div>
        </div>

        <div className="py-8 opacity-0 animate-fade-in-up delay-300">
            {activeTab === 'desc' ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                   <div className="lg:col-span-2">
                       <h3 className="text-xl font-bold mb-4">Product Details</h3>
                       <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>
                   </div>
                   <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 h-fit">
                        <h3 className="text-lg font-bold mb-6">Technical Specifications</h3>
                        <dl className="space-y-4">
                        {Object.entries(product.specs).map(([key, value]) => (
                            <div key={key} className="flex justify-between border-b border-gray-200 pb-2 last:border-0 last:pb-0">
                                <dt className="text-sm font-medium text-gray-500">{key}</dt>
                                <dd className="text-sm font-bold text-charcoal-900 text-right">{value}</dd>
                            </div>
                        ))}
                        </dl>
                   </div>
                </div>
            ) : (
                <div className="max-w-3xl">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-bold">What customers are saying</h3>
                        <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-semibold hover:bg-gray-50 transition">
                            Write a Review
                        </button>
                    </div>
                    {product.reviews && product.reviews.length > 0 ? (
                        <div className="space-y-6">
                            {product.reviews.map(review => (
                                <div key={review.id} className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <span className="font-bold text-charcoal-900 block">{review.user}</span>
                                            <div className="flex text-yellow-400 mt-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />
                                                ))}
                                            </div>
                                        </div>
                                        <span className="text-xs text-gray-500">{review.date}</span>
                                    </div>
                                    <p className="text-gray-600">{review.comment}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                            <p className="text-gray-500">No reviews yet. Be the first to share your thoughts!</p>
                        </div>
                    )}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};