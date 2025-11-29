import React from 'react';
import { Link } from 'react-router-dom';
import { CartItem } from '../types';
import { Trash2, ArrowRight, ShoppingBag, Truck, Info } from 'lucide-react';

interface CartProps {
  cart: CartItem[];
  removeFromCart: (productId: string) => void;
}

export const Cart: React.FC<CartProps> = ({ cart, removeFromCart }) => {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 10000 ? 0 : 450;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-50">
        <div className="p-6 bg-white rounded-full shadow-sm mb-6 animate-fade-in">
          <ShoppingBag className="h-12 w-12 text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-charcoal-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any irrigation gear yet.</p>
        <Link to="/shop" className="px-8 py-3 bg-earth-600 text-white rounded-lg font-semibold hover:bg-earth-700 transition shadow-lg hover:shadow-earth-600/20">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-8">
            <h1 className="text-3xl font-bold text-charcoal-900">Shopping Cart</h1>
            <span className="bg-earth-100 text-earth-700 text-xs font-bold px-2 py-1 rounded-full">{cart.reduce((a, b) => a + b.quantity, 0)} Items</span>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="flex-1 bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
            <ul className="divide-y divide-gray-100">
              {cart.map((item) => (
                <li key={item.id} className="p-6 flex items-center hover:bg-gray-50 transition-colors">
                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center" />
                  </div>
                  <div className="ml-4 flex-1 flex flex-col">
                    <div>
                      <div className="flex justify-between text-base font-medium text-gray-900">
                        <h3><Link to={`/product/${item.id}`} className="hover:text-earth-600">{item.name}</Link></h3>
                        <p className="ml-4">LKR {(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                    </div>
                    <div className="flex-1 flex items-end justify-between text-sm">
                      <p className="text-gray-500">Qty {item.quantity}</p>
                      <button 
                        type="button" 
                        onClick={() => removeFromCart(item.id)}
                        className="font-medium text-red-500 hover:text-red-600 flex items-center gap-1 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" /> Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-96">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24 border border-gray-100">
              <h2 className="text-lg font-bold text-charcoal-900 mb-6">Order Summary</h2>
              <dl className="space-y-4">
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-gray-600">Subtotal</dt>
                  <dd className="text-sm font-medium text-gray-900">LKR {subtotal.toLocaleString()}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-gray-600 flex items-center gap-1">
                      Shipping 
                      <div className="group relative">
                          <Info className="h-3 w-3 text-gray-400 cursor-help" />
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-charcoal-900 text-white text-xs rounded hidden group-hover:block text-center z-10">
                              Free shipping on orders over LKR 10,000
                          </div>
                      </div>
                  </dt>
                  <dd className="text-sm font-medium text-gray-900">
                    {shipping === 0 ? <span className="text-earth-600 font-bold">Free</span> : `LKR ${shipping}`}
                  </dd>
                </div>
                {shipping > 0 && (
                     <div className="bg-earth-50 text-earth-700 text-xs p-2 rounded flex items-center justify-center gap-1">
                         <Truck className="h-3 w-3" />
                         Add <strong>LKR {(10000 - subtotal).toLocaleString()}</strong> more for Free Shipping
                     </div>
                )}
                <div className="border-t border-gray-200 pt-4 flex items-center justify-between">
                  <dt className="text-base font-bold text-gray-900">Total</dt>
                  <dd className="text-xl font-bold text-charcoal-900">LKR {total.toLocaleString()}</dd>
                </div>
              </dl>
              
              <Link to="/checkout" className="w-full mt-8 bg-charcoal-900 hover:bg-earth-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:shadow-earth-600/20 transition-all flex items-center justify-center gap-2 transform active:scale-[0.98]">
                Proceed to Checkout <ArrowRight className="h-5 w-5" />
              </Link>
              
              <div className="mt-6 flex justify-center gap-2 grayscale opacity-50">
                  {/* Mock Payment Icons */}
                  <div className="w-8 h-5 bg-gray-200 rounded"></div>
                  <div className="w-8 h-5 bg-gray-200 rounded"></div>
                  <div className="w-8 h-5 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};