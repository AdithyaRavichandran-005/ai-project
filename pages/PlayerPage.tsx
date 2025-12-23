
import React, { useState, useRef, useEffect } from 'react';
import { getYouTubeID, captureScreen } from '../utils/helpers';
import { detectClothingFromImage } from '../services/gemini';
import { DetectionResult, VideoType } from '../types';
import ScanOverlay from '../components/AI/ScanOverlay';
import { 
  PlayIcon, PauseIcon, FastForwardIcon, RewindIcon, 
  ScanIcon, FullscreenIcon, PipIcon 
} from '../components/Icons';

interface PlayerPageProps {
  videoUrl: string;
  videoType: VideoType;
  onBack: () => void;
}

const PlayerPage: React.FC<PlayerPageProps> = ({ videoUrl, videoType, onBack }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [showScanResults, setShowScanResults] = useState(false);
  const [scanResults, setScanResults] = useState<DetectionResult[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const videoId = videoType === 'youtube' ? getYouTubeID(videoUrl) : null;
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoType === 'local' && videoRef.current) {
      if (videoRef.current.paused) videoRef.current.play();
      else videoRef.current.pause();
      setIsPlaying(!videoRef.current.paused);
    } else {
      const command = isPlaying ? 'pauseVideo' : 'playVideo';
      iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: command, args: [] }), '*');
      setIsPlaying(!isPlaying);
    }
  };

  const handleScan = async () => {
    // PAUSE VIDEO FIRST
    if (videoType === 'local' && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else if (videoType === 'youtube' && iframeRef.current) {
      iframeRef.current.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), '*');
      setIsPlaying(false);
    }

    setIsAnalyzing(true);
    setShowScanResults(true);
    setError(null);

    try {
      let frameData: string | null = null;

      if (videoType === 'local' && videoRef.current) {
        // High quality direct capture for local files
        const canvas = document.createElement('canvas');
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(videoRef.current, 0, 0);
        frameData = canvas.toDataURL('image/jpeg', 0.8);
      } else {
        // Fallback to screen capture for YouTube
        frameData = await captureScreen();
      }

      if (!frameData) {
        throw new Error("Screen capture cancelled or failed.");
      }

      const results = await detectClothingFromImage(frameData);
      setScanResults(results);
    } catch (err: any) {
      setError(err.message || "An error occurred during scan.");
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const enterPiP = async () => {
    try {
      if (videoType === 'local' && videoRef.current) {
        await videoRef.current.requestPictureInPicture();
      } else if (document.pictureInPictureEnabled && iframeRef.current) {
        alert("Standard PiP triggered for streaming content.");
      }
    } catch (e) {
      console.error("PiP error", e);
    }
  };

  if (videoType === 'youtube' && !videoId) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
        <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mb-6">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
        </div>
        <h2 className="text-2xl font-bold mb-2">Invalid Video URL</h2>
        <p className="text-gray-400 mb-8">We couldn't recognize that YouTube link. Please check the URL and try again.</p>
        <button onClick={onBack} className="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-bold transition-all">Go Back Home</button>
      </div>
    );
  }

  return (
    <div className="px-4 py-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <button 
            onClick={onBack}
            className="text-gray-400 hover:text-white flex items-center gap-1 text-sm font-medium mb-2 group"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            Back to Home
          </button>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
            {videoType === 'local' ? 'Local Video Studio' : 'AI-Powered Stream'}
            <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] rounded-full uppercase tracking-widest font-bold">
              {videoType}
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleScan}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-2xl shadow-lg shadow-emerald-500/20 transition-all active:scale-95 group"
          >
            <ScanIcon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            AI Smart Scan
          </button>
        </div>
      </div>

      <div className="relative group aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/5">
        {videoType === 'youtube' ? (
          <iframe
            ref={iframeRef}
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&controls=0&modestbranding=1&rel=0&enablejsapi=1`}
            title="Video Player"
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : (
          <video
            ref={videoRef}
            src={videoUrl}
            className="w-full h-full"
            autoPlay
            controls={false}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />
        )}

        {/* Custom Controls Layer */}
        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-full h-1.5 bg-white/20 rounded-full mb-6 cursor-pointer relative group/progress overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-1/3 bg-emerald-500 group-hover/progress:bg-emerald-400 transition-all"></div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <button className="text-white hover:text-emerald-400 transition-colors" onClick={() => { if(videoRef.current) videoRef.current.currentTime -= 10; }}>
                <RewindIcon className="w-7 h-7" />
              </button>
              <button 
                className="w-12 h-12 bg-white text-slate-950 rounded-full flex items-center justify-center hover:scale-110 transition-transform" 
                onClick={togglePlay}
              >
                {isPlaying ? <PauseIcon className="w-6 h-6" /> : <PlayIcon className="w-6 h-6 ml-1" />}
              </button>
              <button className="text-white hover:text-emerald-400 transition-colors" onClick={() => { if(videoRef.current) videoRef.current.currentTime += 10; }}>
                <FastForwardIcon className="w-7 h-7" />
              </button>
            </div>

            <div className="flex items-center gap-6">
              <button 
                className="text-white hover:text-emerald-400 transition-all group flex flex-col items-center gap-1"
                onClick={handleScan}
              >
                <ScanIcon className="w-6 h-6 group-hover:scale-110" />
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Smart Scan</span>
              </button>
              <button className="text-white hover:text-emerald-400 transition-colors" onClick={enterPiP}>
                <PipIcon className="w-6 h-6" />
              </button>
              <button className="text-white hover:text-emerald-400 transition-colors" onClick={() => videoRef.current?.requestFullscreen()}>
                <FullscreenIcon className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass p-6 rounded-3xl border border-white/5">
            <h2 className="text-xl font-bold mb-4">Smart Object Detection</h2>
            <p className="text-gray-400 leading-relaxed">
              TrendVision AI analysis works for both online streams and uploaded videos. Capture any frame to detect appliances, furniture, fashion, and tools. Our multi-modal AI cross-references thousands of product databases to find the exact match for what's on screen.
            </p>
            <div className="flex flex-wrap gap-4 mt-6">
              <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400 border border-white/5">Local Playback</span>
              <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400 border border-white/5">Direct Capture</span>
              <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400 border border-white/5">Visual Search</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass p-6 rounded-3xl border border-white/5">
            <h3 className="font-bold mb-4">Supported Detection</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-sm text-gray-300">Kitchen & Appliances</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-sm text-gray-300">Furniture & Living</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                <span className="text-sm text-gray-300">Fashion & Utility</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showScanResults && (
        <ScanOverlay 
          results={scanResults} 
          isLoading={isAnalyzing} 
          onClose={() => setShowScanResults(false)} 
        />
      )}
    </div>
  );
};

export default PlayerPage;
