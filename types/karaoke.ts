export interface Lyric {
  id: string;
  text: string;
  time: number;
  duration: number;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  lyrics: Lyric[];
  duration: number;
  bpm: number;
  difficulty: 'easy' | 'medium' | 'hard';
  albumArt?: string;
}

export interface LyricProgress {
  accuracy: number;
  status: 'pending' | 'correct' | 'partial' | 'incorrect';
  timing: number;
}

export interface KaraokeSession {
  id: string;
  song: Song;
  score: number;
  accuracy: number;
  recordingUri: string | null;
  date: Date;
  duration: number;
}