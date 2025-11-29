import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sprout, ShieldCheck, DollarSign, PenTool, BrainCircuit } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1625246333195-58197bd47a30?auto=format&fit=crop&q=80&w=2070" 
            alt="Drip Irrigation Field" 
            className="w-full h-full object-cover animate-pulse-soft"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/90 to-charcoal-900/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left w-full">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-6 opacity-0 animate-fade-in-up">
              Water Smarter. <br />
              <span className="text-earth-500">Grow More.</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 mb-8 leading-relaxed opacity-0 animate-fade-in-up delay-100">
              Precision drip kits and components for farms, gardens, and greenhouses in Sri Lanka. Save up to 70% water while increasing your yield.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in-up delay-200">
              <Link 
                to="/shop" 
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-lg text-white bg-earth-600 hover:bg-earth-700 transition md:text-lg shadow-lg hover:shadow-xl hover:scale-105 transform duration-200"
              >
                Shop All Kits
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link 
                to="/quotation" 
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-base font-bold rounded-lg text-white hover:bg-white hover:text-earth-700 transition md:text-lg gap-2 hover:scale-105 transform duration-200"
              >
                <BrainCircuit className="h-5 w-5" />
                AI System Designer
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Sprout, title: "Local Experts", desc: "Sourced specifically for Sri Lankan climate and crops." },
              { icon: CheckCircle2, title: "Hassle-Free Kits", desc: "Everything you need in one box. No guesswork." },
              { icon: ShieldCheck, title: "Support & Service", desc: "Free setup guides and expert consultation." },
              { icon: DollarSign, title: "Best Price", desc: "Quality products at farm-friendly prices." }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col items-center text-center p-6 rounded-2xl hover:bg-earth-50 transition duration-300 opacity-0 animate-fade-in-up`}
                style={{ animationDelay: `${(idx + 3) * 100}ms` }}
              >
                <div className="p-3 bg-earth-100 text-earth-600 rounded-full mb-4 animate-float">
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-charcoal-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 opacity-0 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-charcoal-900">Find Your Solution</h2>
            <p className="mt-4 text-gray-600">Browse products by category to fit your specific needs.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Link to="/shop?category=kit" className="group relative h-64 rounded-2xl overflow-hidden shadow-md opacity-0 animate-scale-in delay-100">
                <img src="https://images.unsplash.com/photo-1591857177580-dc82b9e4e119?auto=format&fit=crop&q=80&w=800" alt="Drip Kits" className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                  <div className="transform transition duration-300 group-hover:translate-y-[-5px]">
                    <h3 className="text-2xl font-bold text-white mb-1">Complete Drip Kits</h3>
                    <p className="text-gray-300 text-sm">All-in-one solutions for gardens and farms</p>
                  </div>
                </div>
             </Link>
             <Link to="/shop?category=component" className="group relative h-64 rounded-2xl overflow-hidden shadow-md opacity-0 animate-scale-in delay-200">
                <img src="https://images.unsplash.com/photo-1615811361269-661596756209?auto=format&fit=crop&q=80&w=800" alt="Components" className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                  <div className="transform transition duration-300 group-hover:translate-y-[-5px]">
                    <h3 className="text-2xl font-bold text-white mb-1">Emitters & Tubing</h3>
                    <p className="text-gray-300 text-sm">Customize and expand your system</p>
                  </div>
                </div>
             </Link>
             <Link to="/shop?category=control" className="group relative h-64 rounded-2xl overflow-hidden shadow-md opacity-0 animate-scale-in delay-300">
                <img src="https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80&w=800" alt="Controllers" className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                  <div className="transform transition duration-300 group-hover:translate-y-[-5px]">
                    <h3 className="text-2xl font-bold text-white mb-1">Automation & Filters</h3>
                    <p className="text-gray-300 text-sm">Timers and filtration for clean water</p>
                  </div>
                </div>
             </Link>
             <Link to="/shop?category=fertigation" className="group relative h-64 rounded-2xl overflow-hidden shadow-md opacity-0 animate-scale-in delay-400">
                <img src="https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&q=80&w=800" alt="Fertigation" className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                  <div className="transform transition duration-300 group-hover:translate-y-[-5px]">
                    <h3 className="text-2xl font-bold text-white mb-1">Fertigation Tools</h3>
                    <p className="text-gray-300 text-sm">Feed your crops directly at the root</p>
                  </div>
                </div>
             </Link>
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-charcoal-900 text-center mb-12 opacity-0 animate-fade-in-up">Trusted by Local Farmers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="bg-gray-50 p-8 rounded-2xl opacity-0 animate-fade-in-up delay-100 hover:shadow-lg transition duration-300">
                <p className="text-gray-600 italic mb-4">"The 1-acre kit saved my chilli crop during the drought. Easy to set up and the support team was very helpful."</p>
                <p className="font-bold text-charcoal-900">- Kamal Perera, Anuradhapura</p>
             </div>
             <div className="bg-gray-50 p-8 rounded-2xl opacity-0 animate-fade-in-up delay-200 hover:shadow-lg transition duration-300">
                <p className="text-gray-600 italic mb-4">"I use the home garden kit for my rooftop pots. My plants are healthier and I use much less water now."</p>
                <p className="font-bold text-charcoal-900">- Sarah De Silva, Colombo</p>
             </div>
             <div className="bg-gray-50 p-8 rounded-2xl opacity-0 animate-fade-in-up delay-300 hover:shadow-lg transition duration-300">
                <p className="text-gray-600 italic mb-4">"High quality PC emitters. I've installed them on my sloping land in Nuwara Eliya and the flow is perfect."</p>
                <p className="font-bold text-charcoal-900">- Raja Bandara, Nuwara Eliya</p>
             </div>
          </div>
        </div>
      </section>

    </div>
  );
};