import React, { useState } from 'react';
import { 
  Droplets, 
  Sun, 
  Sprout, 
  ShieldAlert, 
  Wrench, 
  ArrowRight, 
  Scale, 
  Thermometer, 
  CloudRain, 
  LayoutGrid,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const UrbanCanopy: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'irrigation' | 'greenhouse' | 'crops' | 'safety' | 'troubleshoot'>('irrigation');

  // Calculator States
  const [roofArea, setRoofArea] = useState('');
  const [waterResult, setWaterResult] = useState<number | null>(null);
  const [climate, setClimate] = useState('moderate');
  const [shadeRecommendation, setShadeRecommendation] = useState<string | null>(null);

  const calculateWaterLoad = () => {
    const area = parseFloat(roofArea);
    if (!area) return;
    // Estimate: 4.5kg per sqm for growing medium + 5L water saturation margin
    // This is a rough educational estimate
    setWaterResult(area * 5); 
  };

  const getShadeRecommendation = (climateType: string) => {
    switch (climateType) {
      case 'cool': return "30-40% Shade Net (Black/Green). Allows sufficient light while breaking wind.";
      case 'moderate': return "50% Shade Net (Green/White). Ideal for general vegetables like beans and tomatoes.";
      case 'hot': return "75% Shade Net (Black/Aluminet). Critical for leafy greens and nursery stages.";
      case 'arid': return "50-75% Aluminet. Reflects heat while diffusing light. Use misting systems.";
      default: return "";
    }
  };

  const cropData = [
    { name: 'Tomatoes', depth: '12-18 inches', substrate: 'Coco Peat + Compost', shade: '50% in afternoon', icon: '🍅' },
    { name: 'Leafy Greens', depth: '6-8 inches', substrate: 'Light Potting Mix', shade: '50-75%', icon: '🥬' },
    { name: 'Chili / Peppers', depth: '12 inches', substrate: 'Well Draining Mix', shade: '30-50%', icon: '🌶️' },
    { name: 'Herbs (Mint/Basil)', depth: '6-8 inches', substrate: 'General Mix', shade: '50%', icon: '🌿' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=2000" 
          alt="Rooftop Garden" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/80 to-charcoal-900/60"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 animate-fade-in-up">
            The Urban Canopy
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto animate-fade-in-up delay-100">
            A complete guide to Rooftop Gardening, Shade Nets, and Structural Safety for the modern urban farmer.
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="sticky top-20 z-30 bg-white border-b border-gray-200 shadow-sm overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 min-w-max">
            {[
              { id: 'irrigation', label: 'Irrigation Planner', icon: Droplets },
              { id: 'greenhouse', label: 'Greenhouse & Shade', icon: Sun },
              { id: 'crops', label: 'Crop Selector', icon: Sprout },
              { id: 'safety', label: 'Structural Safety', icon: ShieldAlert },
              { id: 'troubleshoot', label: 'Troubleshooting', icon: Wrench },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 py-4 border-b-2 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-earth-600 text-earth-600'
                    : 'border-transparent text-gray-500 hover:text-charcoal-900 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* TAB: IRRIGATION */}
        {activeTab === 'irrigation' && (
          <div className="animate-fade-in-up space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold text-charcoal-900 mb-4">Rooftop Irrigation Systems</h2>
                <p className="text-gray-600 mb-6">
                  On a rooftop, water efficiency is critical not just for cost, but for weight management. 
                  Drip irrigation minimizes runoff and keeps the structural load consistent.
                </p>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <div className="p-2 bg-earth-100 rounded-lg text-earth-600"><Droplets className="h-5 w-5"/></div>
                    <div>
                      <h4 className="font-bold">Drip System (Recommended)</h4>
                      <p className="text-sm text-gray-500">Low pressure, low weight. delivers water to roots.</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><CloudRain className="h-5 w-5"/></div>
                    <div>
                      <h4 className="font-bold">Misting/Fogging</h4>
                      <p className="text-sm text-gray-500">For temperature control in shade houses. High evaporation.</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-charcoal-900 mb-4 flex items-center gap-2">
                  <Scale className="h-5 w-5 text-earth-600" />
                  Water Weight Calculator
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Total Grow Area (Sq. Meters)</label>
                    <input 
                      type="number" 
                      value={roofArea}
                      onChange={(e) => setRoofArea(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-earth-500 focus:border-earth-500"
                      placeholder="e.g. 20"
                    />
                  </div>
                  <button 
                    onClick={calculateWaterLoad}
                    className="w-full bg-charcoal-900 text-white py-2 rounded-lg font-bold hover:bg-earth-600 transition"
                  >
                    Calculate Consumption
                  </button>
                  {waterResult && (
                    <div className="bg-earth-50 p-4 rounded-lg border border-earth-100">
                      <p className="text-sm text-earth-800">
                        <strong>Estimated Daily Water Need:</strong> {waterResult.toFixed(1)} Liters
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        *Note: This adds approx {waterResult.toFixed(1)} kg of transient load to your roof daily.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: GREENHOUSE */}
        {activeTab === 'greenhouse' && (
          <div className="animate-fade-in-up space-y-8">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-8 rounded-3xl border border-green-100">
              <h2 className="text-2xl font-bold text-charcoal-900 mb-4">Shade Net Selector</h2>
              <p className="text-gray-600 mb-8 max-w-2xl">
                Choosing the right shade percentage is crucial. Too much shade leads to leggy plants; too little causes sunburn.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <label className="block text-sm font-bold text-gray-700 mb-3">Select Your Climate</label>
                  <select 
                    value={climate}
                    onChange={(e) => {
                      setClimate(e.target.value);
                      setShadeRecommendation(getShadeRecommendation(e.target.value));
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-earth-500"
                  >
                    <option value="cool">Cool / Hill Country</option>
                    <option value="moderate">Moderate / Wet Zone</option>
                    <option value="hot">Hot / Dry Zone</option>
                    <option value="arid">Arid / Coastal</option>
                  </select>
                  <div className="mt-6 pt-6 border-t border-gray-100">
                     <h4 className="font-bold text-earth-600 mb-2">Recommendation:</h4>
                     <p className="text-sm text-gray-700">{shadeRecommendation || getShadeRecommendation('moderate')}</p>
                  </div>
                </div>

                <div className="md:col-span-2 grid grid-cols-2 gap-4">
                   <div className="p-4 bg-white/60 rounded-xl">
                      <span className="text-2xl font-bold text-gray-400">30%</span>
                      <p className="text-sm font-medium mt-1">Light Shade</p>
                      <p className="text-xs text-gray-500">Heat loving crops, hill country.</p>
                   </div>
                   <div className="p-4 bg-white/60 rounded-xl border-2 border-earth-200">
                      <span className="text-2xl font-bold text-earth-600">50%</span>
                      <p className="text-sm font-medium mt-1">Medium Shade</p>
                      <p className="text-xs text-gray-500">General vegetables, nursery.</p>
                   </div>
                   <div className="p-4 bg-white/60 rounded-xl">
                      <span className="text-2xl font-bold text-gray-800">75%</span>
                      <p className="text-sm font-medium mt-1">Heavy Shade</p>
                      <p className="text-xs text-gray-500">Ferns, orchids, extreme heat.</p>
                   </div>
                   <div className="p-4 bg-white/60 rounded-xl">
                      <span className="text-2xl font-bold text-blue-400">90%</span>
                      <p className="text-sm font-medium mt-1">Dense Shade</p>
                      <p className="text-xs text-gray-500">People areas, storage, not for crops.</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: CROPS */}
        {activeTab === 'crops' && (
          <div className="animate-fade-in-up">
            <h2 className="text-2xl font-bold text-charcoal-900 mb-6">Container Crop Selector</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {cropData.map((crop, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
                  <div className="text-4xl mb-4">{crop.icon}</div>
                  <h3 className="text-xl font-bold text-charcoal-900 mb-2">{crop.name}</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between border-b border-gray-50 pb-1">
                      <span>Soil Depth</span>
                      <span className="font-medium text-charcoal-900">{crop.depth}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-50 pb-1">
                      <span>Substrate</span>
                      <span className="font-medium text-charcoal-900">{crop.substrate}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-50 pb-1">
                      <span>Shade</span>
                      <span className="font-medium text-charcoal-900">{crop.shade}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 bg-earth-50 p-8 rounded-2xl">
              <h3 className="text-lg font-bold text-charcoal-900 mb-4">Planting Calendar</h3>
              <div className="overflow-x-auto">
                 <div className="min-w-[600px] grid grid-cols-12 gap-1 text-xs text-center font-medium text-gray-500 mb-2">
                    <span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span>
                    <span>JUL</span><span>AUG</span><span>SEP</span><span>OCT</span><span>NOV</span><span>DEC</span>
                 </div>
                 {/* Mock Gantt Chart */}
                 <div className="space-y-3 min-w-[600px]">
                    <div className="grid grid-cols-12 gap-1 items-center">
                        <div className="col-span-12 relative h-8 bg-gray-200 rounded-full overflow-hidden">
                           <div className="absolute left-[0%] width-[25%] h-full bg-green-400 opacity-50 flex items-center justify-center text-xs text-green-900 font-bold w-3/12">Maha Season</div>
                           <div className="absolute left-[41%] width-[33%] h-full bg-yellow-400 opacity-50 flex items-center justify-center text-xs text-yellow-900 font-bold w-4/12">Yala Season</div>
                           <div className="absolute left-[83%] width-[16%] h-full bg-green-400 opacity-50 flex items-center justify-center text-xs text-green-900 font-bold w-2/12">Maha</div>
                        </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: SAFETY */}
        {activeTab === 'safety' && (
          <div className="animate-fade-in-up max-w-4xl mx-auto">
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl mb-12">
               <div className="flex gap-4">
                  <AlertTriangle className="h-8 w-8 text-red-600 shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold text-red-900 mb-2">Structural Warning</h3>
                    <p className="text-red-800">
                      Before installing any rooftop garden, you <strong>MUST</strong> consult a structural engineer. 
                      Wet soil can weigh up to 2000kg per cubic meter. Concrete slabs typically support 150-300kg per sq meter (Live Load).
                    </p>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div>
                  <h3 className="text-xl font-bold text-charcoal-900 mb-6">Load Management Checklist</h3>
                  <ul className="space-y-4">
                     {[
                        "Position heavy pots over beams/columns, not mid-slab.",
                        "Use lightweight potting mixes (Coco peat/Perlite) instead of garden soil.",
                        "Ensure drainage outlets are clear to prevent water accumulation.",
                        "Use raised beds with legs to distribute weight.",
                        "Secure shade net structures against high winds."
                     ].map((item, i) => (
                        <li key={i} className="flex gap-3 items-start">
                           <CheckCircle2 className="h-5 w-5 text-earth-600 shrink-0 mt-0.5" />
                           <span className="text-gray-700">{item}</span>
                        </li>
                     ))}
                  </ul>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <h3 className="text-lg font-bold text-charcoal-900 mb-4">Weight Reference</h3>
                  <div className="space-y-3 text-sm">
                     <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span>Dry Garden Soil (1 m³)</span>
                        <span className="font-bold">~1,200 kg</span>
                     </div>
                     <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-red-600 font-medium">Wet Garden Soil (1 m³)</span>
                        <span className="font-bold text-red-600">~2,000 kg</span>
                     </div>
                     <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span>Coco Peat Mix (Wet, 1 m³)</span>
                        <span className="font-bold text-green-600">~400-500 kg</span>
                     </div>
                     <div className="flex justify-between pt-2">
                        <span>Water (1000 Liters)</span>
                        <span className="font-bold">1,000 kg</span>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        )}

        {/* TAB: TROUBLESHOOT */}
        {activeTab === 'troubleshoot' && (
           <div className="animate-fade-in-up grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                 { q: "Water is leaking through the roof", a: "Stop irrigation immediately. Check if waterproofing membrane was installed (Bitumen/Epoxy). Use drain cells under pots to allow airflow." },
                 { q: "Plants are wilting despite watering", a: "Rooftops get extremely hot (Heat Island Effect). The roots might be boiling. Raise pots off the concrete and mulch heavily." },
                 { q: "Structure is swaying in wind", a: "Shade nets act like sails. You need to allow air gaps. Use zigzag lacing or install wind flaps in the net." },
                 { q: "Drippers are clogging", a: "Algae growth is common in warm rooftop tanks. Paint your water tank black to block light and clean your disc filter weekly." }
              ].map((item, idx) => (
                 <div key={idx} className="bg-white p-6 rounded-xl border border-gray-100 hover:border-earth-300 transition-colors">
                    <h4 className="font-bold text-charcoal-900 mb-2 flex gap-2">
                       <Wrench className="h-5 w-5 text-earth-500" /> {item.q}
                    </h4>
                    <p className="text-gray-600 text-sm ml-7">{item.a}</p>
                 </div>
              ))}
              
              <div className="md:col-span-2 bg-earth-50 p-6 rounded-xl text-center mt-6">
                 <h3 className="font-bold text-charcoal-900 mb-2">Still have questions?</h3>
                 <p className="text-gray-600 mb-4">Our AI Assistant is trained on rooftop specific issues.</p>
                 <button 
                    onClick={() => (document.querySelector('button[class*="fixed bottom-6 right-6"]') as HTMLElement)?.click()}
                    className="inline-flex items-center text-earth-700 font-bold hover:underline"
                 >
                    Ask the AI Assistant <ArrowRight className="ml-2 h-4 w-4" />
                 </button>
              </div>
           </div>
        )}

      </div>
    </div>
  );
};
