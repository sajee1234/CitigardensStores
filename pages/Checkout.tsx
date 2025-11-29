import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CartItem } from '../types';
import { CheckCircle2, CreditCard, Banknote, Truck, ArrowRight, ShieldCheck } from 'lucide-react';

interface CheckoutProps {
  cart: CartItem[];
}

export const Checkout: React.FC<CheckoutProps> = ({ cart }) => {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('cod');
  const [formData, setFormData] = useState({
      firstName: '', lastName: '', email: '', phone: '', address: '', city: '', zip: ''
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 10000 ? 0 : 450;
  const total = subtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
      e.preventDefault();
      // Simulate API call
      setTimeout(() => {
          setOrderPlaced(true);
      }, 1500);
  };

  if (cart.length === 0 && !orderPlaced) {
      return (
          <div className="min-h-screen flex items-center justify-center">
              <Link to="/shop" className="text-earth-600 font-bold hover:underline">Return to Shop</Link>
          </div>
      );
  }

  if (orderPlaced) {
      return (
          <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
              <div className="bg-earth-50 p-6 rounded-full mb-6 animate-scale">
                  <CheckCircle2 className="h-16 w-16 text-earth-600" />
              </div>
              <h1 className="text-3xl font-bold text-charcoal-900 mb-2 text-center">Order Successfully Placed!</h1>
              <p className="text-gray-500 mb-8 text-center max-w-md">
                  Thank you, {formData.firstName}. We have sent a confirmation email to {formData.email}. Your order will be delivered within 2-4 days.
              </p>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 max-w-md w-full mb-8">
                  <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Order Reference:</span>
                      <span className="font-mono font-bold text-charcoal-900">#ORD-{Math.floor(Math.random() * 10000)}</span>
                  </div>
                  <div className="flex justify-between">
                      <span className="text-gray-600">Total Amount:</span>
                      <span className="font-bold text-charcoal-900">LKR {total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between mt-2">
                      <span className="text-gray-600">Payment Method:</span>
                      <span className="font-bold text-charcoal-900">{paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment (Mock)'}</span>
                  </div>
              </div>
              <Link to="/" className="px-8 py-3 bg-charcoal-900 text-white rounded-lg font-bold hover:bg-earth-600 transition">
                  Return Home
              </Link>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl md:text-3xl font-bold text-charcoal-900 mb-8 text-center md:text-left">Secure Checkout</h1>
        
        <form onSubmit={handlePlaceOrder} className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            
            {/* Left Column: Details */}
            <div className="flex-1 space-y-8">
                
                {/* 1. Contact & Shipping */}
                <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-charcoal-900 mb-6 flex items-center gap-2">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-charcoal-900 text-white text-sm">1</span>
                        Shipping Information
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                            <input required type="text" onChange={e => setFormData({...formData, firstName: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-500 focus:border-earth-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                            <input required type="text" onChange={e => setFormData({...formData, lastName: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-500 focus:border-earth-500" />
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input required type="email" onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-500 focus:border-earth-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number (Mobile)</label>
                            <input required type="tel" placeholder="07x xxxxxxx" onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-500 focus:border-earth-500" />
                        </div>
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                        <input required type="text" onChange={e => setFormData({...formData, address: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-500 focus:border-earth-500" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                            <input required type="text" onChange={e => setFormData({...formData, city: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-500 focus:border-earth-500" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                            <input required type="text" onChange={e => setFormData({...formData, zip: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-earth-500 focus:border-earth-500" />
                        </div>
                    </div>
                </div>

                {/* 2. Payment Method */}
                <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-charcoal-900 mb-6 flex items-center gap-2">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-charcoal-900 text-white text-sm">2</span>
                        Payment Method
                    </h2>
                    
                    <div className="space-y-4">
                        <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-earth-500 bg-earth-50 ring-1 ring-earth-500' : 'border-gray-200 hover:border-gray-300'}`}>
                            <input 
                                type="radio" 
                                name="payment" 
                                value="cod" 
                                checked={paymentMethod === 'cod'} 
                                onChange={() => setPaymentMethod('cod')}
                                className="h-5 w-5 text-earth-600 focus:ring-earth-500 border-gray-300" 
                            />
                            <div className="ml-4 flex-1">
                                <div className="flex items-center gap-2">
                                    <Banknote className="h-5 w-5 text-gray-700" />
                                    <span className="font-bold text-gray-900">Cash on Delivery (COD)</span>
                                </div>
                                <p className="text-sm text-gray-500 mt-1">Pay with cash when the package arrives at your doorstep.</p>
                            </div>
                        </label>

                        <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-earth-500 bg-earth-50 ring-1 ring-earth-500' : 'border-gray-200 hover:border-gray-300'}`}>
                            <input 
                                type="radio" 
                                name="payment" 
                                value="card" 
                                checked={paymentMethod === 'card'} 
                                onChange={() => setPaymentMethod('card')}
                                className="h-5 w-5 text-earth-600 focus:ring-earth-500 border-gray-300" 
                            />
                            <div className="ml-4 flex-1">
                                <div className="flex items-center gap-2">
                                    <CreditCard className="h-5 w-5 text-gray-700" />
                                    <span className="font-bold text-gray-900">Credit/Debit Card (PayHere)</span>
                                </div>
                                <p className="text-sm text-gray-500 mt-1">Secure online payment via PayHere (Visa/Mastercard/Genie).</p>
                            </div>
                            <div className="flex gap-1 ml-2">
                                <div className="w-8 h-5 bg-gray-200 rounded"></div>
                                <div className="w-8 h-5 bg-gray-200 rounded"></div>
                            </div>
                        </label>
                    </div>
                </div>
            </div>

            {/* Right Column: Summary */}
            <div className="w-full lg:w-96">
                <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24 border border-gray-100">
                    <h3 className="text-lg font-bold text-charcoal-900 mb-4">Your Order</h3>
                    <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                        {cart.map(item => (
                            <div key={item.id} className="flex gap-3">
                                <div className="h-16 w-16 rounded-md overflow-hidden bg-gray-100 border border-gray-200 shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-charcoal-900 line-clamp-2">{item.name}</p>
                                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                    <p className="text-sm font-bold text-charcoal-900">LKR {(item.price * item.quantity).toLocaleString()}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-gray-100 pt-4 space-y-2">
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Subtotal</span>
                            <span>LKR {subtotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Shipping</span>
                            <span>{shipping === 0 ? 'Free' : `LKR ${shipping}`}</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold text-charcoal-900 pt-2 border-t border-gray-100 mt-2">
                            <span>Total</span>
                            <span>LKR {total.toLocaleString()}</span>
                        </div>
                    </div>

                    <button 
                        type="submit"
                        className="w-full mt-6 bg-earth-600 hover:bg-earth-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-earth-600/30 transition-all flex items-center justify-center gap-2 transform active:scale-[0.98]"
                    >
                        {paymentMethod === 'cod' ? 'Place Order (COD)' : 'Pay Now'} <ArrowRight className="h-5 w-5" />
                    </button>
                    
                    <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                        <ShieldCheck className="h-3 w-3" />
                        Secure Encrypted Checkout
                    </div>
                </div>
            </div>

        </form>
      </div>
    </div>
  );
};