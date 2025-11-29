import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { MessageCircle, X, Send, Bot, Loader2, User, Headset } from 'lucide-react';
import { ChatMessage } from '../types';

export const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hi! I am your Citigarden Assistant. Ask me about irrigation, crop water needs, or installation!' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAgentMode, setIsAgentMode] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Proactive Chat: Open after 8 seconds if user hasn't opened it
  useEffect(() => {
    const timer = setTimeout(() => {
      // Only open if it hasn't been opened before (simple check)
      if (messages.length === 1) {
        setIsOpen(true);
      }
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    if (isAgentMode) {
        // Simulate waiting for a human agent
        setTimeout(() => {
            setMessages(prev => [...prev, { 
                role: 'model', 
                text: "Thanks for holding. All our agents are currently busy helping other farmers. Please leave your email and phone number, and we will contact you via WhatsApp shortly." 
            }]);
            setIsLoading(false);
        }, 2000);
        return;
    }

    try {
      const apiKey = process.env.API_KEY || '';
      if (!apiKey) {
        throw new Error("API Key missing");
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userMessage,
        config: {
          systemInstruction: "You are a friendly, expert agricultural assistant for Citigarden Stores and 'The Urban Canopy' initiative. You help farmers and urban gardeners. You are knowledgeable about Sri Lankan crops, drip irrigation products, rooftop gardening safety (load bearing), and shade net selection (30%, 50%, 75%). Keep answers concise, helpful, and encourage buying Citigarden kits. If asked about prices, give approximate ranges in LKR.",
        }
      });

      const text = response.text;
      if (text) {
        setMessages(prev => [...prev, { role: 'model', text }]);
      } else {
        throw new Error("No response text");
      }

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting to the farm server right now. Please try again later.", isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleAgentMode = () => {
    setIsAgentMode(true);
    setMessages(prev => [...prev, { role: 'model', text: "Connecting you to a live support agent... Please wait a moment." }]);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-40 p-4 rounded-full shadow-lg transition-all duration-300 ${
          isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100 bg-earth-600 hover:bg-earth-700 text-white'
        }`}
      >
        <MessageCircle className="h-6 w-6" />
        <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 z-50 w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 transform border border-gray-100 ${
          isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-12 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-earth-600 p-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-white/20 rounded-full">
              {isAgentMode ? <Headset className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
            </div>
            <div>
              <h3 className="font-semibold text-sm">{isAgentMode ? 'Live Support' : 'Garden Genius AI'}</h3>
              <span className="text-xs text-earth-100 flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Online
              </span>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gray-50 no-scrollbar">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-earth-600 text-white rounded-br-none'
                    : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
                } ${msg.isError ? 'bg-red-50 text-red-600 border-red-200' : ''}`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm">
                <Loader2 className="h-4 w-4 animate-spin text-earth-600" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 bg-white border-t border-gray-100">
          <div className="flex items-center gap-2 bg-gray-50 rounded-full px-4 py-2 border border-gray-200 focus-within:border-earth-500 focus-within:ring-1 focus-within:ring-earth-500 transition-all">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder={isAgentMode ? "Type your message..." : "Ask about crops or kits..."}
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm outline-none text-charcoal-900 placeholder:text-gray-400"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="p-1.5 bg-earth-600 text-white rounded-full hover:bg-earth-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          
          <div className="flex justify-between items-center mt-2 px-1">
             {!isAgentMode && (
                <button onClick={toggleAgentMode} className="text-[10px] text-earth-600 hover:underline flex items-center gap-1">
                    <Headset className="h-3 w-3" /> Talk to Human Agent
                </button>
             )}
            <p className="text-[10px] text-gray-400 ml-auto">Powered by Google Gemini</p>
          </div>
        </div>
      </div>
    </>
  );
};