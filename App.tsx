
import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import PlayerPage from './pages/PlayerPage';
import { VideoType } from './types';

const App: React.FC = () => {
  const [route, setRoute] = useState<string>(window.location.hash || '#/');
  const [videoUrl, setVideoUrl] = useState<string>('');
  const [videoType, setVideoType] = useState<VideoType>('youtube');

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToPlayer = (url: string, type: VideoType = 'youtube') => {
    setVideoUrl(url);
    setVideoType(type);
    window.location.hash = '#/watch';
  };

  const renderRoute = () => {
    if (route.startsWith('#/watch')) {
      return (
        <PlayerPage 
          videoUrl={videoUrl} 
          videoType={videoType} 
          onBack={() => {
            if (videoType === 'local') URL.revokeObjectURL(videoUrl);
            window.location.hash = '#/';
          }} 
        />
      );
    }
    return <Home onStartWatching={navigateToPlayer} />;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-emerald-500/30 flex flex-col">
      <nav className="fixed top-0 left-0 right-0 z-40 h-16 glass border-b border-white/5 px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => window.location.hash = '#/'}
        >
          <div className="w-10 h-10 bg-gradient-to-tr from-emerald-600 to-teal-400 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">TrendVision AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <a href="#/" className="hover:text-white transition-colors">Home</a>
          <a href="#" className="hover:text-white transition-colors">Discover</a>
          <a href="#" className="hover:text-white transition-colors">My Styles</a>
          <div className="h-8 w-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center hover:border-emerald-500 cursor-pointer transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
          </div>
        </div>
      </nav>

      <main className="pt-16 flex-grow">
        {renderRoute()}
      </main>

      <footer className="py-12 px-6 border-t border-white/5 bg-slate-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h4 className="font-bold text-lg">TrendVision AI</h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Experience the future of video shopping. Our AI analyzes what you see on screen and finds the perfect style matches instantly.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-gray-200">Resources</h4>
            <ul className="text-gray-500 text-sm space-y-2">
              <li><a href="#" className="hover:text-emerald-400">Documentation</a></li>
              <li><a href="#" className="hover:text-emerald-400">API Reference</a></li>
              <li><a href="#" className="hover:text-emerald-400">Style Guides</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-gray-200">Company</h4>
            <ul className="text-gray-500 text-sm space-y-2">
              <li><a href="#" className="hover:text-emerald-400">About Us</a></li>
              <li><a href="#" className="hover:text-emerald-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-400">Terms of Service</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-gray-200">Connect</h4>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 cursor-pointer">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs">© 2024 TrendVision AI. Built for the modern shopper.</p>
          <div className="flex gap-4 text-xs text-gray-600">
            <span>Powered by Gemini 2.5 Flash</span>
            <span>Made with React & Tailwind</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
