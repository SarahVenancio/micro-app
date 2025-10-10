export interface AudioRecording {
  uri: string | null;
  status: 'idle' | 'recording' | 'stopped' | 'playing';
  duration: number;
}