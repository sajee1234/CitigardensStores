import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Droplets, Calculator, Heart, Sprout } from 'lucide-react';
import { CartItem, Product } from '../types';

interface NavbarProps {
  cart: CartItem[];
  wishlist?: Product[];
}

export const Navbar: React.FC<NavbarProps> = ({ cart, wishlist = [] }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const isActive = (path: string) => location.pathname === path ? 'text-earth-600 font-bold' : 'text-gray-600 hover:text-earth-600';

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <Droplets className="h-8 w-8 text-earth-600" />
              <span className="font-bold text-2xl tracking-tight text-charcoal-900">Citigarden Stores</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={isActive('/')}>Home</Link>
            <Link to="/shop" className={isActive('/shop')}>Shop</Link>
            <Link to="/urban-canopy" className={`flex items-center gap-1 ${isActive('/urban-canopy')}`}>
              <Sprout className="h-4 w-4" />
              Urban Canopy
            </Link>
            <Link to="/calculator" className={isActive('/calculator')}>Calculator</Link>
            <Link to="/quotation" className={`flex items-center gap-1 ${isActive('/quotation')}`}>
               <Calculator className="h-4 w-4" />
               AI Quote
            </Link>
            <Link to="/contact" className={isActive('/contact')}>Contact</Link>
            
            <div className="flex items-center gap-4 border-l border-gray-200 pl-8">
                <Link to="/wishlist" className="relative p-2 text-gray-600 hover:text-red-500 transition-colors">
                    <Heart className={`h-6 w-6 ${wishlist.length > 0 ? 'fill-red-500 text-red-500' : ''}`} />
                    {wishlist.length > 0 && (
                        <span className="absolute top-0 right-0 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-red-500 rounded-full border-2 border-white">
                        {wishlist.length}
                        </span>
                    )}
                </Link>
                <Link to="/cart" className="relative p-2 text-gray-600 hover:text-earth-600">
                    <ShoppingCart className="h-6 w-6" />
                    {totalItems > 0 && (
                        <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-earth-600 rounded-full">
                        {totalItems}
                        </span>
                    )}
                </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden gap-4">
             <Link to="/wishlist" className="relative text-gray-600">
                <Heart className={`h-6 w-6 ${wishlist.length > 0 ? 'fill-red-500 text-red-500' : ''}`} />
            </Link>
            <Link to="/cart" className="relative text-gray-600">
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-earth-600 rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link 
              to="/" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-earth-600 hover:bg-earth-50"
            >
              Home
            </Link>
            <Link 
              to="/shop" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-earth-600 hover:bg-earth-50"
            >
              Shop All
            </Link>
            <Link 
              to="/urban-canopy" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-earth-600 hover:bg-earth-50"
            >
              Urban Canopy
            </Link>
            <Link 
              to="/contact" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-earth-600 hover:bg-earth-50"
            >
              Contact Us
            </Link>
             <Link 
              to="/calculator" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-earth-600 hover:bg-earth-50"
            >
              Calculator
            </Link>
            <Link 
              to="/quotation" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-earth-600 hover:bg-earth-50"
            >
              AI Quote Generator
            </Link>
            <Link 
              to="/wishlist" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-earth-600 hover:bg-earth-50"
            >
              My Wishlist ({wishlist.length})
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};