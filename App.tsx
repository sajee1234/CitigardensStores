import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Calculator } from './pages/Calculator';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Quotation } from './pages/Quotation';
import { Wishlist } from './pages/Wishlist';
import { UrbanCanopy } from './pages/UrbanCanopy';
import { Contact } from './pages/Contact';
import { AIChat } from './components/AIChat';
import { Toast } from './components/Toast';
import { FloatingSocials } from './components/FloatingSocials';
import { Product, CartItem } from './types';
import { X, BellRing } from 'lucide-react';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [showAbandonedCart, setShowAbandonedCart] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error' | 'info'} | null>(null);

  // Simulate Analytics Initialization
  useEffect(() => {
    console.log("Analytics: Initializing Google Analytics & Facebook Pixel...");
    console.log("Analytics: PageView Event Fired");
  }, []);

  // Abandoned Cart Recovery Simulation
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (cart.length > 0) {
      timer = setTimeout(() => {
        setShowAbandonedCart(true);
      }, 15000); 
    } else {
      setShowAbandonedCart(false);
    }
    return () => clearTimeout(timer);
  }, [cart]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
  };

  const addToCart = (product: Product) => {
    console.log(`Analytics: AddToCart Event Fired - ${product.id}`);
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`Added ${product.name} to Cart`, 'success');
    setShowAbandonedCart(false);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
        const exists = prev.find(p => p.id === product.id);
        if (exists) {
            showToast("Removed from Wishlist", 'info');
            return prev.filter(p => p.id !== product.id);
        } else {
            showToast("Added to Wishlist", 'success');
            return [...prev, product];
        }
    });
  };

  const removeFromWishlist = (id: string) => {
    setWishlist(prev => prev.filter(item => item.id !== id));
    showToast("Removed from Wishlist", 'info');
  };

  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen relative">
        <Navbar cart={cart} wishlist={wishlist} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop addToCart={addToCart} toggleWishlist={toggleWishlist} wishlist={wishlist} />} />
            <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
            <Route path="/urban-canopy" element={<UrbanCanopy />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/quotation" element={<Quotation />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
            <Route path="/checkout" element={<Checkout cart={cart} />} />
            <Route path="/wishlist" element={<Wishlist wishlist={wishlist} removeFromWishlist={removeFromWishlist} addToCart={addToCart} />} />
          </Routes>
        </main>
        
        {/* Floating Components */}
        <FloatingSocials />
        
        {/* Notifications */}
        {toast && (
            <Toast 
                message={toast.message} 
                type={toast.type} 
                onClose={() => setToast(null)} 
            />
        )}

        {/* Abandoned Cart / Marketing Toast */}
        {showAbandonedCart && (
          <div className="fixed bottom-24 left-6 z-50 max-w-sm w-full animate-fade-in-up">
            <div className="bg-white rounded-lg shadow-2xl border-l-4 border-earth-600 p-4 relative overflow-hidden">
               <button 
                onClick={() => setShowAbandonedCart(false)}
                className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
               >
                 <X className="h-4 w-4" />
               </button>
               <div className="flex items-start gap-3">
                 <div className="bg-earth-100 p-2 rounded-full text-earth-600">
                    <BellRing className="h-5 w-5 animate-pulse" />
                 </div>
                 <div>
                    <h4 className="font-bold text-charcoal-900">Don't forget your items!</h4>
                    <p className="text-sm text-gray-600 mt-1">Complete your order now and get free shipping advice on your setup.</p>
                    <a href="#/checkout" className="inline-block mt-2 text-xs font-bold text-earth-600 hover:underline">
                      Go to Checkout &rarr;
                    </a>
                 </div>
               </div>
            </div>
          </div>
        )}

        <AIChat />
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;