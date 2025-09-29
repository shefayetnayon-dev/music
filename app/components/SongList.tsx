// app/components/SongList.tsx
"use client";

import React from 'react';
import { Song } from '../types';
import { useMusicPlayer } from '../MusicPlayerContext';

interface SongListProps {
  songs: Song[];
  artistName: string;
}

const SongList: React.FC<SongListProps> = ({ songs, artistName }) => {
  const { playSong, playlist, currentSongIndex } = useMusicPlayer();

  const handlePlaySong = (song: Song, index: number) => {
    playSong(song, songs, index);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Songs by {artistName}</h2>
      <div className="space-y-4">
        {songs.map((song, index) => (
          <div 
            key={song.id}
            className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-colors duration-300 ${
              playlist[currentSongIndex]?.id === song.id 
                ? 'bg-purple-100 border-l-4 border-purple-500' 
                : 'hover:bg-gray-100'
            }`}
            onClick={() => handlePlaySong(song, index)}
          >
            <div className="flex items-center space-x-4">
              <div className="text-gray-500 font-medium">{index + 1}</div>
              <div>
                <h3 className="font-medium text-gray-900">{song.title}</h3>
                <p className="text-sm text-gray-500">{artistName}</p>
              </div>
            </div>
            <div className="text-gray-500">{song.duration}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SongList;