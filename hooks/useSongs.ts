import { useState, useCallback } from 'react';
import { Song } from '../types/karaoke';
import { SONGS, getSongById } from '../constants/songs';

export const useSongs = () => {
  const [songs, setSongs] = useState<Song[]>(SONGS);
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);

  const selectSong = useCallback((songId: string) => {
    const song = getSongById(songId);
    setSelectedSong(song || null);
    return song;
  }, []);

  const getSongsByDifficulty = useCallback((difficulty: Song['difficulty']) => {
    return songs.filter(song => song.difficulty === difficulty);
  }, [songs]);

  const searchSongs = useCallback((query: string) => {
    if (!query) return songs;
    
    const lowerQuery = query.toLowerCase();
    return songs.filter(song => 
      song.title.toLowerCase().includes(lowerQuery) ||
      song.artist.toLowerCase().includes(lowerQuery)
    );
  }, [songs]);

  return {
    songs,
    selectedSong,
    selectSong,
    getSongsByDifficulty,
    searchSongs,
  };
};