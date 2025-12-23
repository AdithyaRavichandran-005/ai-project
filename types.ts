
export type VideoType = 'youtube' | 'local';

export interface DetectionResult {
  category: string;
  clothingType: string; // Used as the primary name/label for the item
  brandSuggestion: string;
  description: string;
  shoppingLinks: {
    platform: string;
    url: string;
  }[];
  confidence: number;
}

export interface VideoState {
  playing: boolean;
  volume: number;
  muted: boolean;
  played: number;
  duration: number;
  playbackRate: number;
  fullScreen: boolean;
}

export interface AppState {
  currentVideoUrl: string;
  videoType: VideoType;
  isScanning: boolean;
  results: DetectionResult[] | null;
  error: string | null;
}
