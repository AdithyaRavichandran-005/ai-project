
import React, { useState, useRef } from 'react';
import { VideoType } from '../types';

interface HomeProps {
  onStartWatching: (url: string, type: VideoType) => void;
}

const Home: React.FC<HomeProps> = ({ onStartWatching }) => {
  const [url, setUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onStartWatching(url, 'youtube');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const blobUrl = URL.createObjectURL(file);
      onStartWatching(blobUrl, 'local');
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const trendingVideos = [
    { title: "Summer Fashion 2024 Guide", url: "https://www.youtube.com/watch?v=ScMzIvxBSi4", thumbnail: "https://picsum.photos/seed/fashion1/600/400" },
    { title: "Streetwear Haul & Review", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", thumbnail: "https://picsum.photos/seed/fashion2/600/400" },
    { title: "Sustainable Style Tips", url: "https://www.youtube.com/watch?v=jNQXAC9IVRw", thumbnail: "https://picsum.photos/seed/fashion3/600/400" },
  ];

  return (
    <div className="px-6 py-12 md:py-24 max-w-7xl mx-auto">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
          Universal Object Recognition & Shopping
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
          Watch. Scan. <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-300">Purchase.</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          The first AI video player that identifies everything. Paste a YouTube link or upload your own video to find fashion, kitchenware, furniture, and tools instantly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mt-12">
          {/* YouTube Section */}
          <form onSubmit={handleSubmit} className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-400 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition-opacity"></div>
            <div className="relative flex flex-col h-full">
              <input 
                type="text" 
                placeholder="Paste YouTube Link..." 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-slate-900 border border-white/10 rounded-t-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 text-white placeholder-gray-500"
              />
              <button 
                type="submit"
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-b-xl shadow-lg shadow-emerald-500/20 transition-all active:scale-95"
              >
                Stream Now
              </button>
            </div>
          </form>

          {/* Upload Section */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition-opacity"></div>
            <div className="relative flex flex-col h-full">
              <div 
                onClick={triggerUpload}
                className="w-full bg-slate-900 border border-white/10 border-dashed rounded-t-xl px-6 py-4 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-800 transition-colors"
              >
                <svg className="w-6 h-6 text-emerald-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <span className="text-sm text-gray-400 font-medium">Click to upload video</span>
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="video/*" 
                onChange={handleFileChange} 
              />
              <button 
                onClick={triggerUpload}
                className="w-full py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-b-xl border border-white/5 transition-all active:scale-95"
              >
                Upload Local File
              </button>
            </div>
          </div>
        </div>

        <div className="pt-24">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Recommended for You</h2>
            <button className="text-emerald-400 text-sm font-medium hover:underline">Explore More</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingVideos.map((video, idx) => (
              <div 
                key={idx} 
                className="group cursor-pointer rounded-2xl overflow-hidden glass border border-white/5 hover:border-emerald-500/30 transition-all text-left"
                onClick={() => onStartWatching(video.url, 'youtube')}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-950 shadow-2xl">
                      <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <h3 className="font-semibold text-gray-200 truncate pr-4">{video.title}</h3>
                  <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20 shrink-0">AI READY</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
