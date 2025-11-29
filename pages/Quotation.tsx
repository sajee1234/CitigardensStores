import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { BrainCircuit, Loader2, ArrowRight, CheckCircle2, AlertCircle, FileDown, Printer, Save, History, Trash2, Eye, PenTool, LayoutList, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Quotation: React.FC = () => {
  const [step, setStep] = useState<'form' | 'loading' | 'result'>('form');
  const [inputMode, setInputMode] = useState<'guided' | 'free'>('guided');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const pdfRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    area: '',
    unit: 'sq_meters',
    crop: 'vegetables',
    waterSource: 'well',
    slope: 'flat',
  });

  const [freeText, setFreeText] = useState('');
  
  interface QuoteComponent {
    item: string;
    qty: string;
    price: number;
    subtotal: number;
  }

  interface QuoteResult {
    summary: string;
    components: QuoteComponent[];
    totalEstimate: number;
    recommendation: string;
  }

  interface SavedQuote {
    id: string;
    date: string;
    projectName: string;
    formData: typeof formData;
    freeText?: string;
    result: QuoteResult;
  }

  const [result, setResult] = useState<QuoteResult | null>(null);
  const [savedQuotes, setSavedQuotes] = useState<SavedQuote[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('citigarden_saved_quotes');
    if (saved) {
      try {
        setSavedQuotes(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved quotes", e);
      }
    }
  }, []);

  const handleSaveQuote = () => {
    if (!result) return;
    
    let projectName = "Custom Project";
    if (inputMode === 'guided') {
        const cropName = formData.crop.charAt(0).toUpperCase() + formData.crop.slice(1);
        projectName = `${cropName} - ${formData.area} ${formData.unit}`;
    } else {
        projectName = `AI Design - ${new Date().toLocaleTimeString()}`;
    }

    const newQuote: SavedQuote = {
        id: Date.now().toString(),
        date: new Date().toLocaleDateString(),
        projectName: projectName,
        formData: { ...formData },
        freeText: inputMode === 'free' ? freeText : undefined,
        result: result
    };

    const updatedQuotes = [newQuote, ...savedQuotes];
    setSavedQuotes(updatedQuotes);
    localStorage.setItem('citigarden_saved_quotes', JSON.stringify(updatedQuotes));
    alert("Quote saved successfully!");
  };

  const handleLoadQuote = (quote: SavedQuote) => {
    if (quote.freeText) {
        setInputMode('free');
        setFreeText(quote.freeText);
    } else {
        setInputMode('guided');
        setFormData(quote.formData);
    }
    setResult(quote.result);
    setStep('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteQuote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this saved quote?")) {
        const updatedQuotes = savedQuotes.filter(q => q.id !== id);
        setSavedQuotes(updatedQuotes);
        localStorage.setItem('citigarden_saved_quotes', JSON.stringify(updatedQuotes));
    }
  };

  const handleSubmit = async () => {
    if (inputMode === 'guided' && !formData.area) {
        alert("Please enter the land area.");
        return;
    }
    if (inputMode === 'free' && !freeText.trim()) {
        alert("Please describe your project requirements.");
        return;
    }
    
    setStep('loading');

    try {
      const apiKey = process.env.API_KEY || '';
      if (!apiKey) throw new Error("API Key missing");

      const ai = new GoogleGenAI({ apiKey });

      let promptContext = "";

      if (inputMode === 'guided') {
        promptContext = `
            User Requirements:
            - Area: ${formData.area} ${formData.unit}
            - Crop: ${formData.crop}
            - Water Source: ${formData.waterSource}
            - Land Slope: ${formData.slope}
        `;
      } else {
        promptContext = `
            User Natural Language Request: "${freeText}"

            Instruction for processing unstructured text:
            1. Analyze the text to extract area, crop, water source, and terrain details.
            2. If specific details (like exact area) are missing, make reasonable assumptions for a typical Sri Lankan small/medium scale project and explicitly state these assumptions in the 'summary'.
            3. Prioritize "Super Products" brand components in your selection.
        `;
      }

      const prompt = `
        You are an expert Agricultural Engineer specializing in Drip Irrigation System Design for the Sri Lankan climate and Citigarden Stores.
        
        ${promptContext}

        Task:
        1. Calculate approximate material quantity needed for a complete system using Super Products components where applicable.
        2. Select correct components (e.g., Super B-DRIP for versatile flow, Super LDPE for lines, PC emitters for steep slope).
        3. Estimate price in LKR (Sri Lankan Rupees). Use realistic market rates for Sri Lanka.

        Output Rules:
        - Return ONLY valid JSON.
        - Ensure component names look like real products (e.g., "Super LDPE Pipe 16mm", "Super B-DRIP Adjustable", "Screen Filter 120 Mesh").
      `;

      const responseSchema: Schema = {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING, description: "Professional summary of the design strategy and any assumptions made." },
          components: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                item: { type: Type.STRING },
                qty: { type: Type.STRING },
                price: { type: Type.NUMBER, description: "Unit price in LKR" },
                subtotal: { type: Type.NUMBER, description: "Total price for this line item in LKR" }
              }
            }
          },
          totalEstimate: { type: Type.NUMBER, description: "Sum of all subtotals" },
          recommendation: { type: Type.STRING, description: "Technical recommendation note explaining choices." }
        },
        required: ["summary", "components", "totalEstimate", "recommendation"]
      };

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema,
        }
      });

      const text = response.text;
      if (text) {
        setResult(JSON.parse(text));
        setStep('result');
      } else {
        throw new Error("No response generated");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to generate quote. Please try again.");
      setStep('form');
    }
  };

  const handleDownloadPDF = () => {
    if (!pdfRef.current) return;
    setIsGeneratingPdf(true);

    setTimeout(() => {
      const element = pdfRef.current;
      const opt = {
        margin: [0.5, 0.5],
        filename: `Citigarden_Quote_${new Date().toISOString().split('T')[0]}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
      };

      // @ts-ignore
      if (window.html2pdf) {
        // @ts-ignore
        window.html2pdf().set(opt).from(element).save().then(() => {
          setIsGeneratingPdf(false);
        });
      } else {
        alert("PDF generator is initializing. Please try again in a moment.");
        setIsGeneratingPdf(false);
      }
    }, 100);
  };

  return (
    <div className={`min-h-screen bg-gray-50 py-12 ${isGeneratingPdf ? 'generating-pdf' : ''}`}>
      {/* Styles for Print and PDF Generation */}
      <style>{`
        @media print {
          @page { margin: 1cm; size: A4; }
          nav, footer, .no-print { display: none !important; }
          body { background-color: white !important; -webkit-print-color-adjust: exact; }
          .print-only { display: block !important; }
          .shadow-xl, .shadow-lg, .shadow-sm { box-shadow: none !important; }
          .bg-gray-50 { background-color: white !important; }
          .border { border: 1px solid #e5e7eb !important; }
        }
        
        .print-only { display: none; }
        
        .generating-pdf .print-only { display: block !important; }
        .generating-pdf .no-print-pdf { display: none !important; }
        .generating-pdf .shadow-xl { box-shadow: none !important; }
      `}</style>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Web Header */}
        <div className="text-center mb-10 no-print no-print-pdf opacity-0 animate-fade-in-up">
          <div className="inline-flex items-center justify-center p-3 bg-charcoal-900 rounded-2xl mb-4 shadow-lg animate-float">
            <BrainCircuit className="h-8 w-8 text-earth-500" />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-charcoal-900 mb-2">
            AI Quotation Generator
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Tell our AI Assistant about your project to get an instant quote and a list of recommended components designed specifically for your land.
          </p>
        </div>

        {/* Content Wrapper for PDF Generation */}
        <div ref={pdfRef} className="w-full">
            
            {/* Print/PDF Only Header */}
            <div className="print-only mb-8">
                <div className="flex justify-between items-start border-b-2 border-earth-600 pb-6 mb-6">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="bg-earth-600 text-white p-2 rounded-lg">
                                <BrainCircuit className="h-6 w-6" />
                            </div>
                            <h1 className="text-3xl font-bold text-charcoal-900">Citigarden Stores</h1>
                        </div>
                        <p className="text-sm text-gray-600 font-medium">Precision Irrigation Systems</p>
                    </div>
                    <div className="text-right text-sm text-gray-500">
                        <p className="font-bold text-charcoal-900">Quotation</p>
                        <p>123 Agri Tech Park, Dambulla</p>
                        <p>+94 77 123 4567</p>
                        <p>support@citigarden.lk</p>
                        <p className="mt-2 text-xs">Generated: {new Date().toLocaleDateString()}</p>
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-8 mb-8 text-sm">
                    <div>
                        <h4 className="font-bold text-charcoal-900 mb-1">Customer Project Details:</h4>
                        {inputMode === 'guided' ? (
                            <>
                            <p>Area: {formData.area} {formData.unit}</p>
                            <p>Crop: {formData.crop}</p>
                            </>
                        ) : (
                            <p className="italic">"Custom Request via AI"</p>
                        )}
                    </div>
                    <div>
                         {inputMode === 'guided' && (
                            <>
                            <p>Water Source: {formData.waterSource}</p>
                            <p>Slope: {formData.slope}</p>
                            </>
                         )}
                    </div>
                </div>
            </div>

            {/* Results Section */}
            {step === 'result' && result && (
            <div className="space-y-6 animate-scale-in">
                
                {/* Recommendation Card */}
                <div className="bg-white rounded-2xl shadow-sm border-l-4 border-earth-500 p-6 md:p-8">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-earth-50 rounded-full text-earth-600 shrink-0 no-print no-print-pdf animate-pulse-soft">
                            <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-charcoal-900 mb-2">System Proposal Summary</h3>
                            <p className="text-gray-600 leading-relaxed mb-4">{result.summary}</p>
                            <div className="bg-blue-50 p-4 rounded-lg flex gap-3 items-start border border-blue-100">
                                <AlertCircle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                                <p className="text-sm text-blue-800"><strong>Engineer's Note:</strong> {result.recommendation}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bill of Materials */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 print:border-gray-200">
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center print:bg-white print:border-b-2 print:border-charcoal-900">
                        <h3 className="font-bold text-charcoal-900">Detailed Component List</h3>
                        <span className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Estimate</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-white border-b border-gray-100 text-gray-500 text-sm print:text-black">
                                <th className="px-6 py-4 font-medium">Component</th>
                                <th className="px-6 py-4 font-medium">Quantity</th>
                                <th className="px-6 py-4 font-medium text-right">Unit Price</th>
                                <th className="px-6 py-4 font-medium text-right">Subtotal</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {result.components.map((comp, idx) => (
                                <tr key={idx} className="hover:bg-gray-50 transition-colors print:hover:bg-transparent">
                                    <td className="px-6 py-4 font-medium text-charcoal-900">{comp.item}</td>
                                    <td className="px-6 py-4 text-gray-600">{comp.qty}</td>
                                    <td className="px-6 py-4 text-gray-600 text-right">LKR {comp.price.toLocaleString()}</td>
                                    <td className="px-6 py-4 font-bold text-charcoal-900 text-right">LKR {comp.subtotal.toLocaleString()}</td>
                                </tr>
                                ))}
                            </tbody>
                            <tfoot className="bg-gray-50 print:bg-white print:border-t-2 print:border-charcoal-900">
                                <tr>
                                <td colSpan={3} className="px-6 py-4 text-right font-bold text-gray-900">Total Estimated Cost</td>
                                <td className="px-6 py-4 text-right font-extrabold text-2xl text-earth-600">
                                    LKR {result.totalEstimate.toLocaleString()}
                                </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                    
                    {/* Footer Buttons */}
                    <div className="p-6 md:p-8 bg-white border-t border-gray-100 flex flex-col md:flex-row gap-4 justify-end items-center no-print no-print-pdf">
                        <p className="text-sm text-gray-500 md:mr-auto">
                            *Prices are estimates based on standard rates. Final price may vary.
                        </p>
                        <button 
                            onClick={() => setStep('form')}
                            className="px-6 py-3 text-gray-600 font-medium hover:text-charcoal-900 transition"
                        >
                            Start Over
                        </button>
                        <button 
                            onClick={handleSaveQuote}
                            className="px-6 py-3 border border-gray-300 rounded-lg font-bold text-earth-600 hover:bg-earth-50 transition flex items-center gap-2"
                        >
                            <Save className="h-5 w-5" />
                            Save Quote
                        </button>
                        <button 
                            onClick={handleDownloadPDF}
                            disabled={isGeneratingPdf}
                            className="px-6 py-3 border border-gray-300 rounded-lg font-bold text-charcoal-900 hover:bg-gray-50 transition flex items-center gap-2 disabled:opacity-50"
                        >
                            {isGeneratingPdf ? <Loader2 className="h-5 w-5 animate-spin" /> : <FileDown className="h-5 w-5" />}
                            {isGeneratingPdf ? 'Generating...' : 'Download PDF'}
                        </button>
                        <Link 
                            to="/shop" 
                            className="px-8 py-3 bg-earth-600 text-white rounded-lg font-bold hover:bg-earth-700 shadow-lg hover:shadow-xl transition flex items-center gap-2"
                        >
                            Browse Shop & Order <ArrowRight className="h-5 w-5" />
                        </Link>
                    </div>
                </div>
            </div>
            )}
        </div>

        {step === 'form' && (
          <div className="animate-fade-in-up delay-100 no-print no-print-pdf">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-12">
              <div className="bg-charcoal-900 px-6 py-4 border-b border-charcoal-800 flex justify-between items-center">
                <h3 className="text-white font-bold text-lg">Project Details</h3>
                <div className="flex bg-charcoal-800 p-1 rounded-lg">
                    <button 
                        onClick={() => setInputMode('guided')}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${inputMode === 'guided' ? 'bg-earth-600 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
                    >
                        <LayoutList className="h-4 w-4 inline mr-1" /> Guided
                    </button>
                    <button 
                        onClick={() => setInputMode('free')}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${inputMode === 'free' ? 'bg-earth-600 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
                    >
                        <Sparkles className="h-4 w-4 inline mr-1" /> Free Text
                    </button>
                </div>
              </div>

              <div className="p-8 space-y-6">
                
                {inputMode === 'guided' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                  <div>
                    <label className="block text-sm font-bold text-charcoal-900 mb-2">Total Land Area</label>
                    <div className="flex rounded-lg shadow-sm">
                      <input
                        type="number"
                        value={formData.area}
                        onChange={(e) => setFormData({...formData, area: e.target.value})}
                        placeholder="e.g. 500"
                        className="flex-1 min-w-0 block w-full px-4 py-3 rounded-none rounded-l-lg border border-gray-300 focus:ring-earth-500 focus:border-earth-500"
                      />
                      <select
                        value={formData.unit}
                        onChange={(e) => setFormData({...formData, unit: e.target.value})}
                        className="inline-flex items-center px-4 py-3 rounded-r-lg border border-l-0 border-gray-300 bg-gray-50 text-gray-500 text-sm focus:ring-earth-500 focus:border-earth-500"
                      >
                        <option value="sq_meters">Sq. Meters</option>
                        <option value="acres">Acres</option>
                        <option value="perch">Perch</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-charcoal-900 mb-2">Crop Type</label>
                    <select
                      value={formData.crop}
                      onChange={(e) => setFormData({...formData, crop: e.target.value})}
                      className="block w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-earth-500 focus:border-earth-500 bg-white"
                    >
                      <option value="vegetables">Mixed Vegetables (Chili, Brinjal)</option>
                      <option value="leafy">Leafy Greens</option>
                      <option value="coconut">Coconut / Fruit Trees</option>
                      <option value="paddy">Paddy / Field Crops</option>
                      <option value="greenhouse">Greenhouse / Hydroponic</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-charcoal-900 mb-2">Water Source</label>
                    <select
                      value={formData.waterSource}
                      onChange={(e) => setFormData({...formData, waterSource: e.target.value})}
                      className="block w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-earth-500 focus:border-earth-500 bg-white"
                    >
                      <option value="well">Well Water (Needs Sand/Disc Filter)</option>
                      <option value="tank">Tank/River (Needs Screen Filter)</option>
                      <option value="municipal">Tap Line / Municipal</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-charcoal-900 mb-2">Land Slope</label>
                    <select
                      value={formData.slope}
                      onChange={(e) => setFormData({...formData, slope: e.target.value})}
                      className="block w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-earth-500 focus:border-earth-500 bg-white"
                    >
                      <option value="flat">Flat Land</option>
                      <option value="gentle">Gentle Slope</option>
                      <option value="steep">Steep Slope (Needs PC Emitters)</option>
                    </select>
                  </div>
                </div>
                ) : (
                <div className="animate-fade-in">
                    <label className="block text-sm font-bold text-charcoal-900 mb-2">
                        Describe your project in your own words
                    </label>
                    <textarea 
                        value={freeText}
                        onChange={(e) => setFreeText(e.target.value)}
                        placeholder="e.g. I have a half-acre coconut land in Kurunegala. The land is slightly sloping and I use well water. I want a drip system that is easy to maintain."
                        className="w-full h-48 px-4 py-3 rounded-lg border border-gray-300 focus:ring-earth-500 focus:border-earth-500 resize-none text-gray-700"
                    ></textarea>
                    <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                        <Sparkles className="h-3 w-3" /> AI will automatically detect crop, area, and technical needs from your description.
                    </p>
                </div>
                )}

                <div className="pt-4">
                  <button
                    onClick={handleSubmit}
                    className="w-full flex items-center justify-center gap-2 bg-charcoal-900 hover:bg-earth-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all transform active:scale-[0.99] hover:shadow-xl"
                  >
                    <BrainCircuit className="h-5 w-5" /> 
                    {inputMode === 'guided' ? 'Generate My Quote' : 'Analyze & Generate Quote'}
                  </button>
                </div>
              </div>
            </div>

            {/* Saved Quotes Section */}
            {savedQuotes.length > 0 && (
              <div className="mt-12 opacity-0 animate-fade-in-up delay-200">
                <div className="flex items-center gap-2 mb-6">
                  <History className="h-6 w-6 text-earth-600" />
                  <h3 className="text-2xl font-bold text-charcoal-900">Saved Quotes</h3>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {savedQuotes.map(quote => (
                    <div 
                        key={quote.id} 
                        onClick={() => handleLoadQuote(quote)} 
                        className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 cursor-pointer hover:border-earth-500 hover:shadow-md transition-all group relative transform hover:-translate-y-1"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-lg text-charcoal-900">{quote.projectName}</h4>
                            <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">{quote.date}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{quote.result.summary}</p>
                        <div className="flex justify-between items-center">
                            <span className="font-bold text-earth-600">LKR {quote.result.totalEstimate.toLocaleString()}</span>
                            <div className="flex gap-2">
                                <button
                                    onClick={(e) => handleDeleteQuote(quote.id, e)}
                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                    title="Delete Quote"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                                <div className="p-2 text-earth-600 bg-earth-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Eye className="h-4 w-4" />
                                </div>
                            </div>
                        </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {step === 'loading' && (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl shadow-xl no-print no-print-pdf animate-scale-in">
             <div className="relative">
                <div className="absolute inset-0 bg-earth-200 rounded-full animate-ping opacity-75"></div>
                <Loader2 className="h-16 w-16 text-earth-600 animate-spin relative z-10" />
             </div>
             <h3 className="mt-8 text-xl font-bold text-charcoal-900">AI Engineer is designing your system...</h3>
             <p className="text-gray-500 mt-2">Calculating pressure losses and component requirements.</p>
          </div>
        )}
      </div>
    </div>
  );
};