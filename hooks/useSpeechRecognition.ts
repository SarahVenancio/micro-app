import { useState, useCallback } from 'react';

export const useSpeechRecognition = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  const startListening = useCallback(async () => {
    setIsListening(true);
    setTranscript('');
    console.log('Speech recognition started');
  }, []);

  const stopListening = useCallback(async () => {
    setIsListening(false);
    console.log('Speech recognition stopped');
  }, []);

  const analyzeLyricMatch = useCallback((spokenText: string, expectedLyric: string): number => {
    const spokenWords = spokenText.toLowerCase().split(/\s+/);
    const expectedWords = expectedLyric.toLowerCase().split(/\s+/);
    
    let matches = 0;
    spokenWords.forEach(word => {
      if (expectedWords.includes(word)) {
        matches++;
      }
    });
    
    return (matches / expectedWords.length) * 100;
  }, []);

  return {
    isListening,
    transcript,
    startListening,
    stopListening,
    analyzeLyricMatch,
  };
};