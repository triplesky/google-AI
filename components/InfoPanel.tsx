import React, { useState } from 'react';
import { LocationData } from '../types';
import { askGeminiAboutLocation } from '../services/geminiService';

interface InfoPanelProps {
  location: LocationData | null;
  isLoading: boolean;
  onClose: () => void;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ location, isLoading, onClose }) => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [isAsking, setIsAsking] = useState(false);

  if (!location && !isLoading) return null;

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !location) return;

    setIsAsking(true);
    const result = await askGeminiAboutLocation(location.name, question);
    setAnswer(result);
    setIsAsking(false);
    setQuestion('');
  };

  return (
    <div className="absolute top-4 right-4 w-80 md:w-96 max-h-[90vh] overflow-y-auto bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl text-white transition-all duration-300 z-10">
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-8 space-y-4">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-blue-300 animate-pulse">Analyzing Satellite Data...</p>
        </div>
      ) : location ? (
        <div className="space-y-5">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                {location.name}
              </h2>
              <p className="text-xs text-gray-400 mt-1 font-mono">
                {location.coordinates.lat.toFixed(4)}° N, {location.coordinates.lng.toFixed(4)}° E
              </p>
            </div>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="bg-white/5 rounded-lg p-3 border border-white/5">
            <p className="text-sm leading-relaxed text-gray-200">
              {location.description}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Key Facts</h3>
            <ul className="space-y-2">
              {location.facts.map((fact, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="text-blue-400 mt-1">•</span>
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-white/10">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Ask Gemini</h3>
            
            {answer && (
               <div className="mb-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                 <p className="text-sm text-blue-100">{answer}</p>
                 <button onClick={() => setAnswer(null)} className="text-xs text-blue-400 mt-2 hover:underline">Clear</button>
               </div>
            )}

            <form onSubmit={handleAsk} className="relative">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={`Ask about ${location.name}...`}
                className="w-full bg-black/40 border border-white/20 rounded-lg py-2 px-3 pr-10 text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button 
                type="submit" 
                disabled={isAsking || !question.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-blue-400 disabled:opacity-50 hover:text-blue-300"
              >
                {isAsking ? (
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default InfoPanel;
