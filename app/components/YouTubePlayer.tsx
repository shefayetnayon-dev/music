// app/components/YouTubePlayer.tsx
"use client";

import React, { useState, useEffect, useRef } from 'react';

// Define types for YouTube API
interface YouTubePlayerAPI {
  Player: new (
    elementId: string,
    config: YouTubePlayerConfig,
  ) => YouTubePlayerInstance;
}

interface YouTubePlayerConfig {
  height: number;
  width: number;
  videoId: string;
  playerVars: {
    playsinline: number;
    controls: number;
    disablekb: number;
    fs: number;
    modestbranding: number;
  };
  events: {
    onReady: (event: { target: YouTubePlayerInstance }) => void;
    onStateChange: (event: { data: number }) => void;
  };
}

interface YouTubePlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
}

interface YouTubeWindow extends Window {
  YT?: YouTubePlayerAPI;
  onYouTubeIframeAPIReady?: () => void;
}

// Define YouTube player states
enum PlayerState {
  UNSTARTED = -1,
  ENDED = 0,
  PLAYING = 1,
  PAUSED = 2,
  BUFFERING = 3,
  CUED = 5,
}

interface YouTubePlayerProps {
  videoId: string;
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onEnded: () => void;
  onTimeUpdate: (currentTime: number, duration: number) => void;
}

const YouTubePlayer: React.FC<YouTubePlayerProps> = ({
  videoId,
  isPlaying,
  onPlay,
  onPause,
  onEnded,
  onTimeUpdate
}) => {
  const [player, setPlayer] = useState<YouTubePlayerInstance | null>(null);
  const [isReady, setIsReady] = useState(false);
  const apiLoaded = useRef(false);

  // Load YouTube IFrame API
  useEffect(() => {
    if (apiLoaded.current) return;
    
    const loadYouTubeAPI = () => {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      if (firstScriptTag.parentNode) {
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      }
      
      // Safely assign the callback function
      const win = window as unknown as YouTubeWindow;
      win.onYouTubeIframeAPIReady = () => {
        apiLoaded.current = true;
      };
    };

    loadYouTubeAPI();

    return () => {
      // Clean up
      const win = window as unknown as YouTubeWindow;
      if (win.onYouTubeIframeAPIReady) {
        win.onYouTubeIframeAPIReady = undefined;
      }
    };
  }, []);

  // Initialize player when API is ready and videoId changes
  useEffect(() => {
    const win = window as unknown as YouTubeWindow;
    if (!apiLoaded.current || !win.YT) return;
    
    const ytPlayer = new win.YT.Player('youtube-player', {
      height: 1,
      width: 1,
      videoId,
      playerVars: {
        playsinline: 1,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
      },
      events: {
        onReady: (event) => {
          setPlayer(event.target);
          setIsReady(true);
        },
        onStateChange: (event) => {
          switch (event.data) {
            case PlayerState.PLAYING:
              onPlay();
              break;
            case PlayerState.PAUSED:
              onPause();
              break;
            case PlayerState.ENDED:
              onEnded();
              break;
            default:
              break;
          }
        },
      },
    });

    return () => {
      ytPlayer.destroy();
    };
  }, [videoId, onPlay, onPause, onEnded]);

  // Handle play/pause state changes
  useEffect(() => {
    if (!player || !isReady) return;

    let interval: NodeJS.Timeout;
    
    if (isPlaying) {
      player.playVideo();
      // Update time every second
      interval = setInterval(() => {
        const currentTime = player.getCurrentTime();
        const duration = player.getDuration();
        onTimeUpdate(currentTime, duration);
      }, 1000);
    } else {
      player.pauseVideo();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, player, isReady, onTimeUpdate]);

  return (
    <div>
      <div id="youtube-player" style={{ display: 'none' }}></div>
    </div>
  );
};

export default YouTubePlayer;