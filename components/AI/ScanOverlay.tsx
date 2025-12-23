
import React from 'react';
import { DetectionResult } from '../../types';

interface ScanOverlayProps {
  results: DetectionResult[];
  onClose: () => void;
  isLoading: boolean;
}

const getCategoryStyles = (category: string) => {
  const cat = category.toLowerCase();
  if (cat.includes('kitchen')) return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
  if (cat.includes('living')) return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
  if (cat.includes('fashion') || cat.includes('clothing')) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
  if (cat.includes('bathroom')) return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
  if (cat.includes('utility') || cat.includes('cleaning')) return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
  return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
};

const ScanOverlay: React.FC<ScanOverlayProps> = ({ results, onClose, isLoading }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-2xl overflow-hidden glass rounded-3xl shadow-2xl border border-white/10 animate-in fade-in zoom-in duration-300">
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            AI Smart Scan Results
          </h2>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
              <p className="text-gray-400 font-medium text-center">Identifying items, furniture, and appliances...</p>
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400">No recognizable items detected in this frame. Try another scene!</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {results.map((item, idx) => (
                <div key={idx} className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-all group">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex flex-col">
                      <span className={`inline-block w-fit px-2 py-0.5 rounded text-[10px] font-bold border mb-1 uppercase tracking-wider ${getCategoryStyles(item.category)}`}>
                        {item.category}
                      </span>
                      <h3 className="text-lg font-semibold text-white">{item.clothingType}</h3>
                    </div>
                    <span className="px-2 py-1 text-xs font-bold rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {Math.round(item.confidence * 100)}% Match
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mb-1">Style/Model: <span className="text-gray-200">{item.brandSuggestion}</span></p>
                  <p className="text-sm text-gray-300 mb-4 leading-relaxed">{item.description}</p>
                  
                  <div className="flex flex-wrap gap-3">
                    {item.shoppingLinks.map((link, lIdx) => (
                      <a 
                        key={lIdx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-emerald-500 hover:text-white text-xs font-bold rounded-xl transition-all border border-white/5"
                      >
                        Find on {link.platform}
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 bg-white/5 text-center">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest">Powered by Gemini Multi-Modal AI</p>
        </div>
      </div>
    </div>
  );
};

export default ScanOverlay;
