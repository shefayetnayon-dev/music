// app/MusicPlayerContext.tsx
"use client";

import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import { Song } from './types';
import YouTubePlayer from './components/YouTubePlayer';
import { extractVideoId } from './utils/youtubeParser';

interface MusicPlayerContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  playlist: Song[];
  currentSongIndex: number;
  currentTime: number;
  duration: number;
  playSong: (song: Song, playlist: Song[], index: number) => void;
  togglePlayPause: () => void;
  playNext: () => void;
  playPrevious: () => void;
  seekTo: (time: number) => void;
  addYouTubeSong: (url: string, title: string, artist?: string) => void;
}

const MusicPlayerContext = createContext<MusicPlayerContextType | undefined>(undefined);

export const MusicPlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playlist, setPlaylist] = useState<Song[]>([]);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  // First, define all the main functions with useCallback
  const playNext = useCallback(() => {
    if (playlist.length === 0) return;
    
    const nextIndex = (currentSongIndex + 1) % playlist.length;
    setCurrentSong(playlist[nextIndex]);
    setCurrentSongIndex(nextIndex);
    setIsPlaying(true);
    setCurrentTime(0);
  }, [playlist, currentSongIndex]);

  const playPrevious = useCallback(() => {
    if (playlist.length === 0) return;
    
    const prevIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
    setCurrentSong(playlist[prevIndex]);
    setCurrentSongIndex(prevIndex);
    setIsPlaying(true);
    setCurrentTime(0);
  }, [playlist, currentSongIndex]);

  const playSong = useCallback((song: Song, newPlaylist: Song[], index: number) => {
    setCurrentSong(song);
    setPlaylist(newPlaylist);
    setCurrentSongIndex(index);
    setIsPlaying(true);
    setCurrentTime(0);
  }, []);

  const togglePlayPause = useCallback(() => {
    setIsPlaying(!isPlaying);
  }, [isPlaying]);

  const seekTo = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  }, []);

  const addYouTubeSong = useCallback((url: string, title: string, artist?: string) => {
    const videoId = extractVideoId(url);
    if (!videoId) return;

    const newSong: Song = {
      id: `youtube-${Date.now()}`,
      title: title || `YouTube Song ${videoId}`,
      duration: "0:00",
      audioUrl: url,
      source: 'youtube',
      videoId: videoId,
      artist: artist || 'Unknown Artist'
    };

    // Add to playlist
    const newPlaylist = [...playlist, newSong];
    setPlaylist(newPlaylist);
    
    // If no song is playing, play this one
    if (!currentSong) {
      playSong(newSong, newPlaylist, newPlaylist.length - 1);
    }
  }, [playlist, currentSong, playSong]);

  // Now define the YouTube event handlers that depend on the above functions
  const handleYouTubePlay = useCallback(() => {
    setIsPlaying(true);
  }, []);

  const handleYouTubePause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const handleYouTubeEnded = useCallback(() => {
    playNext();
  }, [playNext]);

  const handleYouTubeTimeUpdate = useCallback((time: number, dur: number) => {
    setCurrentTime(time);
    setDuration(dur);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSong]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      playNext();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentSong, playNext]);

  return (
    <MusicPlayerContext.Provider
      value={{
        currentSong,
        isPlaying,
        playlist,
        currentSongIndex,
        currentTime,
        duration,
        playSong,
        togglePlayPause,
        playNext,
        playPrevious,
        seekTo,
        addYouTubeSong,
      }}
    >
      {children}
      {currentSong && currentSong.source === 'youtube' && currentSong.videoId && (
        <YouTubePlayer
          videoId={currentSong.videoId}
          isPlaying={isPlaying}
          onPlay={handleYouTubePlay}
          onPause={handleYouTubePause}
          onEnded={handleYouTubeEnded}
          onTimeUpdate={handleYouTubeTimeUpdate}
        />
      )}
      {currentSong && currentSong.source !== 'youtube' && (
        <audio ref={audioRef} src={currentSong.audioUrl} />
      )}
    </MusicPlayerContext.Provider>
  );
};

export const useMusicPlayer = () => {
  const context = useContext(MusicPlayerContext);
  if (!context) {
    throw new Error('useMusicPlayer must be used within a MusicPlayerProvider');
  }
  return context;
};