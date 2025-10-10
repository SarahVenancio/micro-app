import { Song } from '../types/karaoke';

export const SONGS: Song[] = [
  {
    id: '1',
    title: 'Twinkle Twinkle Little Star',
    artist: 'Nursery Rhyme',
    duration: 18000,
    bpm: 120,
    difficulty: 'easy',
    lyrics: [
      { id: '1-1', text: 'Twinkle twinkle little star', time: 0, duration: 3000 },
      { id: '1-2', text: 'How I wonder what you are', time: 3000, duration: 3000 },
      { id: '1-3', text: 'Up above the world so high', time: 6000, duration: 3000 },
      { id: '1-4', text: 'Like a diamond in the sky', time: 9000, duration: 3000 },
      { id: '1-5', text: 'Twinkle twinkle little star', time: 12000, duration: 3000 },
      { id: '1-6', text: 'How I wonder what you are', time: 15000, duration: 3000 },
    ],
  },
  {
    id: '2',
    title: 'Happy Birthday',
    artist: 'Traditional',
    duration: 12000,
    bpm: 100,
    difficulty: 'easy',
    lyrics: [
      { id: '2-1', text: 'Happy birthday to you', time: 0, duration: 3000 },
      { id: '2-2', text: 'Happy birthday to you', time: 3000, duration: 3000 },
      { id: '2-3', text: 'Happy birthday dear friend', time: 6000, duration: 3000 },
      { id: '2-4', text: 'Happy birthday to you', time: 9000, duration: 3000 },
    ],
  },
  {
    id: '3',
    title: 'Imagine',
    artist: 'John Lennon',
    duration: 24000,
    bpm: 75,
    difficulty: 'medium',
    lyrics: [
      { id: '3-1', text: 'Imagine there\'s no heaven', time: 0, duration: 4000 },
      { id: '3-2', text: 'It\'s easy if you try', time: 4000, duration: 4000 },
      { id: '3-3', text: 'No hell below us', time: 8000, duration: 4000 },
      { id: '3-4', text: 'Above us only sky', time: 12000, duration: 4000 },
      { id: '3-5', text: 'Imagine all the people', time: 16000, duration: 4000 },
      { id: '3-6', text: 'Living for today', time: 20000, duration: 4000 },
    ],
  },
];

export const getSongById = (id: string): Song | undefined => {
  return SONGS.find(song => song.id === id);
};