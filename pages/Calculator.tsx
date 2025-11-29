import React, { useState } from 'react';
import { Calculator as CalcIcon, Sprout, Droplets, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Calculator: React.FC = () => {
  const [area, setArea] = useState<string>('');
  const [crop, setCrop] = useState<string>('vegetables');
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const areaNum = parseFloat(area);
    if (!areaNum) return;

    let recommendation = "";
    let kitSize = "";
    
    if (areaNum <= 50) {
       recommendation = "Home Garden Kit";
       kitSize = "Small";
    } else if (areaNum <= 1000) {
       recommendation = "Small Farm Kit (1/4 Acre)";
       kitSize = "Medium";
    } else {
       recommendation = "Commercial Row Crop System";
       kitSize = "Large";
    }

    setResult({
      recommendation,
      kitSize,
      emitters: Math.floor(areaNum * 4), // Rough estimate
      waterUsage: Math.floor(areaNum * 4 * 2) // 2 Liters per emitter per day approx
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-earth-100 rounded-full mb-4">
            <CalcIcon className="h-8 w-8 text-earth-600" />
          </div>
          <h1 className="text-3xl font-bold text-charcoal-900">Irrigation Calculator</h1>
          <p className="mt-4 text-gray-600">Find out exactly what you need for your land size and crop type.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Land Size (Square Meters)
                </label>
                <input
                  type="number"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g. 50"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-earth-500 focus:border-earth-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Crop Type
                </label>
                <select 
                  value={crop}
                  onChange={(e) => setCrop(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-earth-500 focus:border-earth-500 bg-white"
                >
                  <option value="vegetables">Vegetables (Chili, Tomato, Brinjal)</option>
                  <option value="fruit">Fruit Trees (Mango, Papaya)</option>
                  <option value="leafy">Leafy Greens</option>
                  <option value="flowers">Flowers/Ornamental</option>
                </select>
              </div>

              <button
                onClick={calculate}
                className="w-full bg-charcoal-900 hover:bg-charcoal-800 text-white font-bold py-4 rounded-xl transition-colors"
              >
                Calculate Requirements
              </button>
            </div>
          </div>

          {result && (
            <div className="bg-earth-50 p-8 border-t border-earth-100">
              <h3 className="text-xl font-bold text-charcoal-900 mb-6">Your Recommended Setup</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white p-4 rounded-xl shadow-sm">
                   <div className="flex items-center gap-3 mb-2">
                      <Sprout className="h-5 w-5 text-earth-600" />
                      <span className="font-semibold text-gray-900">System Type</span>
                   </div>
                   <p className="text-earth-700 text-lg">{result.recommendation}</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm">
                   <div className="flex items-center gap-3 mb-2">
                      <Droplets className="h-5 w-5 text-blue-500" />
                      <span className="font-semibold text-gray-900">Est. Daily Water</span>
                   </div>
                   <p className="text-gray-600 text-lg">{result.waterUsage} Liters / Day</p>
                </div>
              </div>

              <div className="text-center">
                <Link to="/shop" className="inline-flex items-center text-earth-700 font-bold hover:text-earth-900">
                  Shop Suggested Kits <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
