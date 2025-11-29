import React from 'react';
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-xl font-bold text-earth-500 mb-4">Citigarden Stores</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering Sri Lankan farmers and gardeners with precision water technology. Grow more, waste less.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-earth-500 transition">Shop All</a></li>
              <li><a href="#" className="hover:text-earth-500 transition">Installation Guides</a></li>
              <li><a href="#" className="hover:text-earth-500 transition">About Us</a></li>
              <li><a href="#" className="hover:text-earth-500 transition">Shipping Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-earth-500 shrink-0" />
                <span>123 Agri Tech Park, Dambulla, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-earth-500 shrink-0" />
                <span>+94 77 123 4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-earth-500 shrink-0" />
                <span>support@citigarden.lk</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">We Accept</h4>
            <div className="flex gap-2 mb-6">
              <div className="w-10 h-6 bg-white rounded shadow-sm"></div>
              <div className="w-10 h-6 bg-white rounded shadow-sm"></div>
              <div className="w-10 h-6 bg-white rounded shadow-sm"></div>
            </div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/citigardenstores" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-earth-500 transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="https://www.instagram.com/citigardenstores" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-earth-500 transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="https://twitter.com/citigardenstores" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-earth-500 transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Citigarden Stores. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};