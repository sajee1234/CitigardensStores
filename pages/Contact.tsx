import React from 'react';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-extrabold text-charcoal-900 mb-4">Contact Us</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions about your drip irrigation setup? Need a custom quote? We are here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Information Cards */}
          <div className="space-y-6 lg:col-span-1 animate-fade-in-left delay-100">
             
             {/* Email Card */}
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-earth-200 transition-colors group">
                <div className="w-12 h-12 bg-earth-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-earth-600 transition-colors">
                    <Mail className="h-6 w-6 text-earth-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-charcoal-900 mb-2">Email Us</h3>
                <p className="text-gray-500 text-sm mb-4">Send us your queries anytime.</p>
                <a 
                    href="mailto:ahamedsajee2002@gmail.com" 
                    className="text-earth-600 font-bold hover:underline break-all"
                >
                    ahamedsajee2002@gmail.com
                </a>
             </div>

             {/* Phone Card */}
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-earth-200 transition-colors group">
                <div className="w-12 h-12 bg-earth-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-earth-600 transition-colors">
                    <Phone className="h-6 w-6 text-earth-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-charcoal-900 mb-2">Call Us</h3>
                <p className="text-gray-500 text-sm mb-4">Mon-Fri from 8am to 5pm.</p>
                <a href="tel:+94771234567" className="text-earth-600 font-bold hover:underline">
                    +94 77 123 4567
                </a>
             </div>

             {/* Address Card */}
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-earth-200 transition-colors group">
                <div className="w-12 h-12 bg-earth-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-earth-600 transition-colors">
                    <MapPin className="h-6 w-6 text-earth-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-charcoal-900 mb-2">Visit Us</h3>
                <p className="text-gray-500 text-sm">
                    123 Agri Tech Park,<br />
                    Dambulla, Sri Lanka
                </p>
             </div>

          </div>

          {/* Google Form Section */}
          <div className="lg:col-span-2 animate-fade-in-right delay-200">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 h-full flex flex-col">
                <div className="bg-charcoal-900 p-6 text-white flex justify-between items-center">
                    <div>
                        <h2 className="text-xl font-bold">Send a Message</h2>
                        <p className="text-charcoal-400 text-sm">Fill out the form below to connect directly with our team.</p>
                    </div>
                    {/* Fallback button if form doesn't load */}
                    <a 
                        href="https://docs.google.com/forms/d/e/1FAIpQLSccjW5YECnVQiV6WqbuIhCd1lTDAFN2wq_H4B8f06MJH8SjqQ/viewform" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 bg-charcoal-800 rounded-lg hover:bg-earth-600 transition-colors"
                        title="Open in Google Forms"
                    >
                        <ExternalLink className="h-5 w-5" />
                    </a>
                </div>
                
                <div className="flex-1 bg-gray-50 relative min-h-[600px]">
                    <iframe 
                        src="https://docs.google.com/forms/d/e/1FAIpQLSccjW5YECnVQiV6WqbuIhCd1lTDAFN2wq_H4B8f06MJH8SjqQ/viewform?embedded=true" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0, minHeight: '800px' }} 
                        allowFullScreen
                        loading="lazy"
                        className="w-full h-full"
                        title="Contact Form"
                    >
                        Loading contact form...
                    </iframe>
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};