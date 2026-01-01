import React, { createContext, useContext, useState, useCallback } from 'react';
import { Episode } from '@/types';

interface AudioContextType {
  currentEpisode: Episode | null;
  isPlaying: boolean;
  playEpisode: (episode: Episode) => void;
  pauseEpisode: () => void;
  stopEpisode: () => void;
  togglePlayPause: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playEpisode = useCallback((episode: Episode) => {
    setCurrentEpisode(episode);
    setIsPlaying(true);
  }, []);

  const pauseEpisode = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const stopEpisode = useCallback(() => {
    setCurrentEpisode(null);
    setIsPlaying(false);
  }, []);

  const togglePlayPause = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const value: AudioContextType = {
    currentEpisode,
    isPlaying,
    playEpisode,
    pauseEpisode,
    stopEpisode,
    togglePlayPause,
  };

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
