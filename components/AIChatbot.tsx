import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { TranslationSchema, Locale } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface AIChatbotProps {
  t: TranslationSchema;
  locale: Locale;
  contextProduct?: any;
  onClearContext?: () => void;
}

export const AIChatbot: React.FC<AIChatbotProps> = ({ t, locale, contextProduct, onClearContext }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Triggered when a product context is passed from the products page
  useEffect(() => {
    if (contextProduct) {
      setIsOpen(true);
      const initialQuestion = `I'm interested in ${contextProduct.name} (${contextProduct.size}). Can you tell me more about its suitability for construction and its main benefits?`;
      handleSend(initialQuestion);
      if (onClearContext) onClearContext();
    }
  }, [contextProduct]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (overrideInput?: string) => {
    const userMsg = (overrideInput || input).trim();
    if (!userMsg || isTyping) return;

    if (!overrideInput) setInput('');
    
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const apiKey = (process.env as any).API_KEY;
      if (!apiKey) throw new Error("API Key missing");
      const ai = new GoogleGenAI({ apiKey });
      
      const contents = messages.map(m => ({ 
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }] 
      }));
      contents.push({ role: 'user', parts: [{ text: userMsg }] });

      const response = await ai.models.generateContent({
        model: 'gemini-1.5-flash',
        contents: contents,
        config: {
          systemInstruction: `You are the Joloti Investments AI Assistant. You help customers with timber inquiries.
          Joloti Investments is a Malawi-based company specializing in Pine, Blue Gums, and Gmelina planks.
          Contacts: 
          - Rose Phiri (+265 991 88 16 86) for Sales & Quotes.
          - Chimwemwe Phiri (+265 885 30 09 45) for Operations.
          Locations: Luwinga Stage, Tchengautuwa (Bishop), pa 5 (Mzimba), Luwawa Forest.
          Pricing: Not public. Tell customers to contact Rose on WhatsApp for formal quotes.
          Technical: Provide detailed answers about structural grades (e.g., S7), kiln drying, and durability.
          Language: Respond in ${locale} or the language the user speaks. Be professional, helpful, and concise.`
        }
      });

      const aiText = response.text || "I'm sorry, I couldn't process that.";
      setMessages(prev => [...prev, { role: 'assistant', content: aiText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-80 sm:w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-100 mb-4"
          >
            <div className="bg-[#1b4332] p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#52b788]" />
                <span className="font-bold text-sm">{t.ai.assistantTitle}</span>
              </div>
              <button onClick={() => setIsOpen(false)} aria-label="Close Chat" className="hover:bg-white/10 p-1 rounded">
                <X size={20} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-10 px-6"
                >
                  <div className="bg-[#d8f3dc] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bot className="text-[#1b4332]" />
                  </div>
                  <p className="text-sm text-gray-600 font-medium">{t.ai.welcomeMessage}</p>
                </motion.div>
              )}
              {messages.map((m, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: m.role === 'user' ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                    m.role === 'user' 
                      ? 'bg-[#1b4332] text-white rounded-tr-none' 
                      : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'
                  }`}>
                    {m.content}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 rounded-tl-none">
                    <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-white border-t border-gray-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={t.ai.inputPlaceholder}
                  className="flex-1 text-sm border border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#52b788]"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isTyping}
                  aria-label="Send Message"
                  className="bg-[#1b4332] text-white p-2 rounded-xl hover:bg-[#081c15] disabled:opacity-50 transition-colors"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={!isOpen ? {
          scale: [1, 1.05, 1],
          transition: { repeat: Infinity, duration: 3 }
        } : {}}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#1b4332] text-white p-4 rounded-full shadow-xl hover:bg-[#081c15] transition-all group relative"
      >
        {isOpen ? <X /> : <MessageSquare />}
        {!isOpen && (
           <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white text-[#1b4332] text-xs font-bold py-1 px-3 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            {t.ai.assistantTitle}
           </span>
        )}
      </motion.button>
    </div>
  );
};
