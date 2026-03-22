
import React, { useState } from 'react';
import { Camera, Upload, Loader2, CheckCircle2, Search, Zap } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { TranslationSchema } from '../types';

interface TimberAnalyzerProps {
  t: TranslationSchema;
}

export const TimberAnalyzer: React.FC<TimberAnalyzerProps> = ({ t }) => {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        analyzeImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async (base64: string) => {
    setIsAnalyzing(true);
    setResult(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const imagePart = {
        inlineData: {
          mimeType: 'image/jpeg',
          data: base64.split(',')[1],
        },
      };

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            imagePart,
            { text: "Act as a professional forestry engineer. Analyze this timber image. Identify species (Pine, Blue Gum, Gmelina or other), estimate quality grade (Structural A, B, or Industrial), and check for visible knots, moisture stains or defects. Be precise and technical." }
          ]
        },
      });

      setResult(response.text || "Diagnostic failed.");
    } catch (error) {
      console.error(error);
      setResult("Diagnostic system error.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="bg-white rounded-[3rem] shadow-[0_32px_80px_-16px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden">
      <div className="p-10 text-center bg-[#081c15] text-white">
        <div className="bg-[#52b788]/10 h-20 w-20 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-[#52b788]/20">
          <Zap className="h-10 w-10 text-[#52b788]" />
        </div>
        <h3 className="text-2xl font-black mb-3 tracking-tight">{t.ai.analyzeTitle}</h3>
        <p className="text-xs text-white/90 font-medium uppercase tracking-widest">{t.ai.analyzeDesc}</p>
      </div>

      <div className="p-10">
        {!image ? (
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-100 rounded-[2.5rem] h-60 cursor-pointer hover:bg-[#f9fafb] hover:border-[#52b788] transition-all group">
            <Upload className="h-10 w-10 text-gray-200 mb-4 group-hover:text-[#52b788] transition-colors" />
            <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest group-hover:text-[#081c15] transition-colors">Select Specimen</span>
            <input type="file" className="hidden" accept="image/*" onChange={handleUpload} />
          </label>
        ) : (
          <div className="space-y-8">
            <div className="relative h-60 rounded-[2.5rem] overflow-hidden group shadow-xl">
              <img src={image} alt="Wood specimen" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-[#081c15]/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <button 
                  onClick={() => {setImage(null); setResult(null);}} 
                  className="bg-white text-[#081c15] px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#52b788] transition-all"
                >
                  Rescan Specimen
                </button>
              </div>
            </div>

            {isAnalyzing ? (
              <div className="flex flex-col items-center justify-center py-10">
                <Loader2 className="h-10 w-10 animate-spin text-[#52b788] mb-4" />
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#081c15] animate-pulse">Running Diagnostic...</p>
              </div>
            ) : result ? (
              <div className="bg-[#f9fafb] p-8 rounded-[2rem] border border-gray-100">
                <div className="flex items-center gap-3 mb-6 text-[#52b788]">
                  <Search size={18} />
                  <span className="font-black text-[10px] uppercase tracking-widest text-[#081c15]">Analysis Report</span>
                </div>
                <div className="prose prose-sm prose-emerald">
                  <p className="text-sm text-gray-600 leading-relaxed font-medium whitespace-pre-wrap">{result}</p>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};
