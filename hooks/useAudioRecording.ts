import { useState, useRef, useCallback } from 'react';
import { Audio } from 'expo-av';
import { AudioRecording } from '../types/audio';

export const useAudioRecording = () => {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [recordedAudio, setRecordedAudio] = useState<AudioRecording>({
    uri: null,
    status: 'idle',
    duration: 0,
  });
  const [permissionGranted, setPermissionGranted] = useState(false);
  
  const recordingRef = useRef<Audio.Recording | null>(null);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      const granted = status === 'granted';
      setPermissionGranted(granted);
      
      if (granted) {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: true,
          playsInSilentModeIOS: true,
          shouldDuckAndroid: true,
          playThroughEarpieceAndroid: false,
          staysActiveInBackground: false,
        });
      }
      
      return granted;
    } catch (error) {
      console.error('Error requesting audio permission:', error);
      return false;
    }
  }, []);

  const startRecording = useCallback(async (): Promise<boolean> => {
    try {
      if (!permissionGranted) {
        const granted = await requestPermission();
        if (!granted) return false;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording: newRecording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      setRecording(newRecording);
      recordingRef.current = newRecording;
      setRecordedAudio(prev => ({ ...prev, status: 'recording' }));
      
      return true;
    } catch (error) {
      console.error('Error starting recording:', error);
      return false;
    }
  }, [permissionGranted, requestPermission]);

  const stopRecording = useCallback(async (): Promise<string | null> => {
    try {
      if (!recordingRef.current) return null;

      await recordingRef.current.stopAndUnloadAsync();
      const uri = recordingRef.current.getURI();
      
      setRecording(null);
      recordingRef.current = null;
      setRecordedAudio({
        uri,
        status: 'stopped',
        duration: 0,
      });

      return uri;
    } catch (error) {
      console.error('Error stopping recording:', error);
      return null;
    }
  }, []);

  const playRecording = useCallback(async (uri: string): Promise<void> => {
    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri },
        { shouldPlay: true }
      );

      setRecordedAudio(prev => ({ ...prev, status: 'playing' }));

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          setRecordedAudio(prev => ({ ...prev, status: 'stopped' }));
        }
      });

      await sound.playAsync();
    } catch (error) {
      console.error('Error playing recording:', error);
    }
  }, []);

  return {
    recording,
    recordedAudio,
    permissionGranted,
    startRecording,
    stopRecording,
    playRecording,
    requestPermission,
  };
};