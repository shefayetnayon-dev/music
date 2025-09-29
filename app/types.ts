// app/types.ts
export interface Artist {
  id: string;
  name: string;
  image: string;
  bio: string;
  songs: Song[];
}

export interface Song {
  id: string;
  title: string;
  duration: string;
  audioUrl: string;
  source?: 'direct' | 'youtube';
  videoId?: string;
  artist?: string; // Add this property
}