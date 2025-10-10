import { useState, useRef, useCallback } from 'react';
import { Song, LyricProgress } from '../types/karaoke';
import { useAudioRecording } from './useAudioRecording';

export const useKaraokeEngine = () => {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [currentLyricIndex, setCurrentLyricIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lyricProgress, setLyricProgress] = useState<LyricProgress[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const lyricTimerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const audioRecording = useAudioRecording();

  const initializeLyricProgress = useCallback((lyrics: any[]) => {
    setLyricProgress(
      lyrics.map(() => ({
        accuracy: 0,
        status: 'pending',
        timing: 0,
      }))
    );
  }, []);

  const simulateRealTimeAnalysis = useCallback((lyricIndex: number) => {
    setLyricProgress(prev => {
      const newProgress = [...prev];
      const accuracy = Math.random() * 100;
      
      let status: 'correct' | 'partial' | 'incorrect';
      if (accuracy > 80) status = 'correct';
      else if (accuracy > 50) status = 'partial';
      else status = 'incorrect';
      
      newProgress[lyricIndex] = {
        accuracy,
        status,
        timing: Date.now(),
      };
      
      return newProgress;
    });

    setScore(prev => prev + (Math.random() * 20));
  }, []);

  const startLyricSync = useCallback((song: Song) => {
    startTimeRef.current = Date.now();
    
    lyricTimerRef.current = setInterval(() => {
      const currentTime = Date.now() - startTimeRef.current;
      
      const currentLyric = song.lyrics.findIndex(
        (lyric, index) =>
          currentTime >= lyric.time &&
          currentTime < lyric.time + lyric.duration &&
          index >= currentLyricIndex
      );

      if (currentLyric !== -1 && currentLyric !== currentLyricIndex) {
        setCurrentLyricIndex(currentLyric);
        simulateRealTimeAnalysis(currentLyric);
      }

      if (currentTime >= song.duration && lyricTimerRef.current) {
        clearInterval(lyricTimerRef.current);
        lyricTimerRef.current = null;
      }
    }, 100);
  }, [currentLyricIndex, simulateRealTimeAnalysis]);

  const startRecording = useCallback(async (song: Song): Promise<boolean> => {
    try {
      setCurrentSong(song);
      setCurrentLyricIndex(0);
      setScore(0);
      initializeLyricProgress(song.lyrics);

      const success = await audioRecording.startRecording();
      if (success) {
        startLyricSync(song);
      }
      
      return success;
    } catch (error) {
      console.error('Error starting karaoke session:', error);
      return false;
    }
  }, [audioRecording, startLyricSync, initializeLyricProgress]);

  const stopRecording = useCallback(async (): Promise<void> => {
    if (lyricTimerRef.current) {
      clearInterval(lyricTimerRef.current);
      lyricTimerRef.current = null;
    }
    
    await audioRecording.stopRecording();
    setIsAnalyzing(true);
    
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 2000);
  }, [audioRecording]);

  const selectSong = useCallback((song: Song) => {
    setCurrentSong(song);
    setCurrentLyricIndex(0);
    setScore(0);
    initializeLyricProgress(song.lyrics);
  }, [initializeLyricProgress]);

  return {
    // State
    currentSong,
    isRecording: audioRecording.recordedAudio.status === 'recording',
    score,
    currentLyricIndex,
    lyricProgress,
    recordedAudio: audioRecording.recordedAudio,
    isAnalyzing,
    
    // Actions
    startRecording,
    stopRecording,
    selectSong,
    setCurrentSong,
  };
};