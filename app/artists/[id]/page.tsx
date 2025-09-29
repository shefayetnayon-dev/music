// app/artists/[id]/page.tsx
"use client";

import React, { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { Artist, Song } from '../../types';
import { useMusicPlayer } from '../../MusicPlayerContext';
import Image from 'next/image';

interface ArtistDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

const ArtistDetailPage: React.FC<ArtistDetailPageProps> = ({ params }) => {
  // Unwrap the params promise with React.use()
  const { id } = use(params);
  const router = useRouter();
  const [artist, setArtist] = useState<Artist | null>(null);
  const [loading, setLoading] = useState(true);
  const { playSong } = useMusicPlayer();

  useEffect(() => {
    const fetchArtist = async () => {
      try {
        const response = await fetch('/artists.json');
        const artists: Artist[] = await response.json();
        const foundArtist = artists.find(a => a.id === id);
        setArtist(foundArtist || null);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching artist:', error);
        setLoading(false);
      }
    };

    if (id) {
      fetchArtist();
    }
  }, [id]);

  const handlePlaySong = (song: Song, index: number) => {
    if (artist) {
      playSong(song, artist.songs, index);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!artist) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Artist not found</h1>
          <button 
            onClick={() => router.push('/')}
            className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Artist Header */}
        <div className="flex flex-col items-center mb-12">
          <div className="relative w-full h-[244px] rounded overflow-hidden shadow-2xl mb-6">
            <Image 
              className="w-full h-full object-contain" 
              src={artist.image} 
              alt={artist.name} 
              width={300}
              height={300}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6 text-center">
              <div className="text-white">
                <h1 className="text-3xl font-bold">{artist.name}</h1>
                <p className="text-lg">{artist.songs.length} songs</p>
              </div>
            </div>
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{artist.name}</h1>
          <p className="text-lg text-gray-600">{artist.songs.length} songs</p>
          <p className="mt-4 text-gray-700 max-w-2xl text-center">{artist.bio}</p>
        </div>

        {/* Songs Section */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">All Songs</h2>
            <div className="text-sm text-gray-500">
              {artist.songs.length} songs
            </div>
          </div>
          
          <div className="space-y-2">
            {artist.songs.map((song, index) => (
              <div 
                key={song.id}
                className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-300 group"
                onClick={() => handlePlaySong(song, index)}
              >
                <div className="flex items-center space-x-4">
                  <div className="text-gray-500 font-medium w-8">{index + 1}</div>
                  <div>
                    <h3 className="font-medium text-gray-900 group-hover:text-purple-600">{song.title}</h3>
                    <p className="text-sm text-gray-500">{artist.name}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-gray-500">{song.duration}</div>
                  <button 
                    className="opacity-0 group-hover:opacity-100 p-2 rounded-full hover:bg-purple-100 transition-all duration-300"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlaySong(song, index);
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtistDetailPage;