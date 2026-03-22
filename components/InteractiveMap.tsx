
import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Loader2, Sparkles, ExternalLink } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { TranslationSchema } from '../types';

interface InteractiveMapProps {
  t: TranslationSchema;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ t }) => {
  const [coords, setCoords] = useState<{ lat: number, lng: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [aiFinding, setAiFinding] = useState(false);
  const [aiResult, setAiResult] = useState<{ text: string, urls: string[] } | null>(null);

  const requestLocation = () => {
    setLoading(true);
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLoading(false);
      },
      (err) => {
        console.error("Location error:", err);
        setLoading(false);
      },
      { enableHighAccuracy: true }
    );
  };

  const findNearestWithAI = async () => {
    if (!coords) {
      requestLocation();
      return;
    }

    setAiFinding(true);
    setAiResult(null);

    try {
      // Fix: Initialize GoogleGenAI using process.env.API_KEY directly
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Find the nearest Joloti Investments timber branch or stock point near me in Malawi. Our locations are Luwinga Stage (Mzuzu), Tchengautuwa (Mzuzu), pa 5 (Mzimba), and Luwawa Forest.",
        config: {
          tools: [{ googleMaps: {} }],
          toolConfig: {
            retrievalConfig: {
              latLng: {
                latitude: coords.lat,
                longitude: coords.lng
              }
            }
          }
        },
      });

      // Fix: Extract and list all links from groundingChunks as required by the guidelines
      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const mapLinks = groundingChunks
        .map((chunk: any) => chunk.maps?.uri)
        .filter((uri: string | undefined): uri is string => !!uri);

      setAiResult({
        text: response.text || "I found our nearest locations for you.",
        urls: mapLinks
      });
    } catch (error) {
      console.error("AI Maps Error:", error);
      setAiResult({ 
        text: "I couldn't locate the exact nearest branch right now, but our main hubs are in Mzuzu and Mzimba.",
        urls: []
      });
    } finally {
      setAiFinding(false);
    }
  };

  // Center on Mzuzu if no location
  const displayLat = coords?.lat || -11.4584;
  const displayLng = coords?.lng || 34.0151;
  const zoom = coords ? 13 : 7;
  const searchUrl = `https://maps.google.com/maps?q=${displayLat},${displayLng}&z=${zoom}&output=embed`;

  return (
    <div className="relative w-full h-full min-h-[500px] rounded-[3rem] overflow-hidden bg-[#081c15] shadow-2xl border border-white/10 group">
      {/* Map Iframe */}
      <iframe
        title="Joloti Locations Map"
        width="100%"
        height="100%"
        frameBorder="0"
        style={{ border: 0, filter: 'contrast(1.1) brightness(0.9)' }}
        src={searchUrl}
        allowFullScreen
        className="absolute inset-0 z-0"
      ></iframe>

      {/* Overlays */}
      {!coords && !loading && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#081c15]/60 backdrop-blur-sm transition-opacity duration-500">
          <div className="bg-white/10 p-8 rounded-[2.5rem] border border-white/20 text-center max-w-sm">
            <MapPin size={48} className="text-[#52b788] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Interactive Map</h3>
            <p className="text-sm text-gray-300 mb-6">Enable your device location to see our strategic hubs across Malawi and find the nearest one to you.</p>
            <button 
              onClick={requestLocation}
              className="w-full bg-[#52b788] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#40916c] transition-all transform hover:scale-105 active:scale-95 shadow-xl"
            >
              <Navigation size={20} /> Enable Location
            </button>
          </div>
        </div>
      )}

      {loading && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#081c15]/80">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin text-[#52b788] mx-auto mb-4" />
            <p className="text-white font-bold animate-pulse">Locating you in Malawi...</p>
          </div>
        </div>
      )}

      {coords && (
        <>
          {/* AI Controls Overlay */}
          <div className="absolute top-6 left-6 right-6 z-30 pointer-events-none">
            <div className="max-w-md pointer-events-auto">
              <div className="bg-white/95 backdrop-blur shadow-2xl rounded-2xl p-4 border border-gray-100 animate-in slide-in-from-left-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-[#1b4332]">
                    <Sparkles size={16} className="text-[#52b788]" />
                    <span className="text-xs font-black uppercase tracking-widest">AI Location Finder</span>
                  </div>
                  {aiFinding && <Loader2 size={14} className="animate-spin text-[#52b788]" />}
                </div>
                
                {aiResult ? (
                  <div className="space-y-3">
                    <p className="text-xs text-gray-700 leading-relaxed font-medium">{aiResult.text}</p>
                    <div className="flex flex-col gap-2">
                      {/* Fix: List all extracted URLs from grounding chunks as required links */}
                      {aiResult.urls.map((url, index) => (
                        <a 
                          key={index}
                          href={url} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="w-full bg-[#1b4332] text-white py-2 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 hover:bg-[#081c15]"
                        >
                          <ExternalLink size={12} /> View on Maps: {index + 1}
                        </a>
                      ))}
                      <button 
                        onClick={() => setAiResult(null)}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-[10px] font-bold text-gray-500 hover:bg-gray-50"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                ) : (
                  <button 
                    onClick={findNearestWithAI}
                    disabled={aiFinding}
                    className="w-full bg-[#52b788] text-white py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#40916c] transition-all disabled:opacity-50"
                  >
                    <Sparkles size={14} /> Find My Nearest Branch
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Location Badge */}
          <div className="absolute bottom-6 right-6 z-30 pointer-events-auto">
             <div className="bg-[#1b4332] text-white px-4 py-2 rounded-full text-[10px] font-bold flex items-center gap-2 shadow-xl border border-white/10">
               <div className="w-2 h-2 bg-[#52b788] rounded-full animate-ping" />
               GPS Active: {coords.lat.toFixed(3)}°S, {coords.lng.toFixed(3)}°E
             </div>
          </div>
        </>
      )}
    </div>
  );
};
