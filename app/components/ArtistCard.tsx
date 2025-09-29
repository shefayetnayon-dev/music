// app/components/ArtistCard.tsx
"use client";

import React from 'react';
import Link from 'next/link';
import { Artist } from '../types';
import Image from 'next/image';

interface ArtistCardProps {
  artist: Artist;
}

const ArtistCard: React.FC<ArtistCardProps> = ({ artist }) => {
  return (
    <Link href={`/artists/${artist.id}`}>
      <div className="flex flex-col items-center cursor-pointer transform transition-transform duration-300 hover:scale-105">
        {/* Circular Card Container */}
        <div className="relative w-[200px] h-[200px] rounded-full overflow-hidden shadow-lg mb-4">
          {/* Background Image */}
          <Image 
            className="w-full h-full object-cover" 
            src={artist.image} 
            alt={artist.name} 
            width={500}
            height={500}
          />
          
          {/* Overlay with Artist Info */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4 text-center">
            <h3 className="text-lg font-bold text-white truncate">{artist.name}</h3>
            <p className="text-sm text-gray-300">{artist.songs.length} songs</p>
          </div>
        </div>
        
        {/* Artist Name Below Card */}
        <h3 className="text-lg font-bold text-gray-900 text-center">{artist.name}</h3>
      </div>
    </Link>
  );
};

export default ArtistCard;