import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Animated,
  PermissionsAndroid,
  Alert,
} from 'react-native';
import Voice from '@react-native-voice/voice';

const { width } = Dimensions.get('window');

// Interfaces TypeScript
interface LyricLine {
  time: number;
  text: string;
  note: string;
  duration: number;
}

interface Song {
  id: string;
  title: string;
  artist: string;
  lyrics: LyricLine[];
  duration: number;
}

interface KaraokeState {
  isRecording: boolean;
  isPlaying: boolean;
  currentLine: number;
  score: number;
  volume: number;
  pitch: number;
  songProgress: number;
}

// Dados da Rita Lee
const ritaLeeSongs: Song[] = [
  {
    id: '1',
    title: 'Mania de Você',
    artist: 'Rita Lee',
    duration: 60,
    lyrics: [
      { time: 0, text: "Todo dia era dia de índio", note: 'C4', duration: 4 },
      { time: 4, text: "Antes que o homem aqui chegasse", note: 'D4', duration: 4 },
      { time: 8, text: "As tribos perfumadas", note: 'E4', duration: 3 },
      { time: 11, text: "Pelo cheiro da mata", note: 'F4', duration: 3 },
      { time: 14, text: "Mania de você", note: 'G4', duration: 2 },
      { time: 16, text: "Desse jeito que tem", note: 'A4', duration: 3 },
    ]
  },
  {
    id: '2',
    title: 'Lança Perfume',
    artist: 'Rita Lee',
    duration: 50,
    lyrics: [
      { time: 0, text: "Lança perfume pela sala", note: 'D4', duration: 4 },
      { time: 4, text: "E o cheiro invade o ar", note: 'E4', duration: 3 },
      { time: 7, text: "Todo mundo fica alegre", note: 'F4', duration: 3 },
      { time: 10, text: "Ninguém pode reclamar", note: 'G4', duration: 3 },
      { time: 13, text: "Lança perfume", note: 'A4', duration: 2 },
    ]
  }
];

const Karaoke: React.FC = () => {
  const [songs] = useState<Song[]>(ritaLeeSongs);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [karaokeState, setKaraokeState] = useState<KaraokeState>({
    isRecording: false,
    isPlaying: false,
    currentLine: 0,
    score: 0,
    volume: 0,
    pitch: 0,
    songProgress: 0,
  });
  const [showSongList, setShowSongList] = useState<boolean>(true);
  const [recognizedText, setRecognizedText] = useState<string>('');

  const progressAnim = useRef(new Animated.Value(0)).current;
  const volumeAnim = useRef(new Animated.Value(0)).current;
  const progressInterval = useRef<NodeJS.Timeout | null>(null);

  // Configuração do Voice
  useEffect(() => {
    Voice.onSpeechStart = onSpeechStart;
    Voice.onSpeechEnd = onSpeechEnd;
    Voice.onSpeechError = onSpeechError;
    Voice.onSpeechVolumeChanged = onSpeechVolumeChanged;
    Voice.onSpeechResults = onSpeechResults;

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
      cleanup();
    };
  }, []);

  const cleanup = () => {
    if (progressInterval.current) {
      clearInterval(progressInterval.current);
    }
  };

  const onSpeechStart = () => {
    console.log('Gravação iniciada');
  };

  const onSpeechEnd = () => {
    console.log('Gravação finalizada');
  };

  const onSpeechError = (e: any) => {
    console.log('Erro:', e);
  };

  const onSpeechVolumeChanged = (e: any) => {
    const currentVolume = e.value;
    setKaraokeState(prev => ({ ...prev, volume: currentVolume }));
    
    Animated.spring(volumeAnim, {
      toValue: currentVolume * 100,
      useNativeDriver: false,
    }).start();
  };

  const onSpeechResults = (e: any) => {
    if (e.value?.[0]) {
      const recognizedText = e.value[0];
      setRecognizedText(recognizedText);

      // Use functional update to access the latest state
      setKaraokeState(prev => {
        if (!currentSong) return prev;

        const currentLineText = currentSong.lyrics[prev.currentLine]?.text || '';
        const targetTime = currentSong.lyrics[prev.currentLine]?.time || 0;

        const volumeScore = calculateVolumeScore(prev.volume);
        const timingScore = calculateTimingScore(prev.songProgress, targetTime);
        const accuracyScore = calculateAccuracyScore(recognizedText, currentLineText);

        const lineScore = (volumeScore + timingScore + accuracyScore) / 3;
        showLineFeedback(lineScore);

        return {
          ...prev,
          score: prev.score + lineScore,
        };
      });
    }
  };

  const calculateVolumeScore = (userVolume: number): number => {
    // Ideal volume is between 0.3 and 0.8
    if (userVolume >= 0.3 && userVolume <= 0.8) return 100;
    // Score decreases if too low or too high
    if (userVolume < 0.3) return userVolume * 300;
    return Math.max(0, 100 - (userVolume - 0.8) * 200);
  };

  const calculateTimingScore = (currentTime: number, targetTime: number): number => {
    const timeDiff = Math.abs(currentTime - targetTime);
    if (timeDiff <= 1) return 100; // Perfect
    if (timeDiff <= 2) return 80;  // Good
    if (timeDiff <= 3) return 60;  // Ok
    return 40; // Bad
  };

  const calculateAccuracyScore = (recognizedText: string, targetText: string): number => {
    if (!targetText) return 0;
    const targetWords = targetText.toLowerCase().split(' ');
    const recognizedWords = recognizedText.toLowerCase().split(' ');
    
    let matches = 0;
    recognizedWords.forEach(word => {
      if (targetWords.includes(word)) matches++;
    });
    
    // Avoid division by zero
    return targetWords.length > 0 ? (matches / targetWords.length) * 100 : 0;
  };

  const showLineFeedback = (score: number) => {
    let feedback = '';
    if (score >= 90) feedback = '🎵 PERFEITO!';
    else if (score >= 80) feedback = '👏 ÓTIMO!';
    else if (score >= 70) feedback = '👍 BOM!';
    else if (score >= 60) feedback = '😐 REGULAR';
    else feedback = '💤 TENTE NOVAMENTE';
    
    // In a real app, you'd show this in the UI
    console.log(feedback);
  };

  const requestAudioPermission = async (): Promise<boolean> => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        {
          title: "Permissão de Microfone",
          message: "O karaoke precisa acessar o microfone",
          buttonNeutral: "Perguntar depois",
          buttonNegative: "Cancelar",
          buttonPositive: "OK"
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn(err);
      return false;
    }
  };

  const startKaraoke = async () => {
    const hasPermission = await requestAudioPermission();
    if (!hasPermission) {
      Alert.alert('Permissão negada', 'Sem permissão de microfone');
      return;
    }

    resetKaraoke(); // Reset state before starting

    try {
      await Voice.start('pt-BR');
      setKaraokeState(prev => ({ ...prev, isRecording: true }));
      startSongPlayback();
    } catch (error) {
      console.log('Erro ao iniciar:', error);
    }
  };

  const stopKaraoke = async () => {
    try {
      await Voice.stop();
      stopSongPlayback();
    } catch (error) {
      console.log('Erro ao parar:', error);
    }
  };

  const startSongPlayback = () => {
    if (!currentSong) return;
    
    setKaraokeState(prev => ({ ...prev, isPlaying: true }));
    const totalDuration = currentSong.duration;
    
    progressInterval.current = setInterval(() => {
      // Use functional updates to get the latest state and prevent bugs
      setKaraokeState(prev => {
        const newTime = prev.songProgress + 0.1;

        if (newTime >= totalDuration) {
          if (progressInterval.current) clearInterval(progressInterval.current);
          showResults(prev.score);
          return { ...prev, isPlaying: false, isRecording: false };
        }

        const newCurrentLine = currentSong.lyrics.findIndex(
          (line, index) =>
            newTime >= line.time &&
            (index === currentSong.lyrics.length - 1 || newTime < currentSong.lyrics[index + 1].time)
        );

        progressAnim.setValue((newTime / totalDuration) * (width - 40));

        return {
          ...prev,
          songProgress: newTime,
          currentLine: newCurrentLine !== -1 ? newCurrentLine : prev.currentLine,
        };
      });
    }, 100);
  };

  const stopSongPlayback = () => {
    setKaraokeState(prev => ({ ...prev, isPlaying: false, isRecording: false }));
    if (progressInterval.current) {
      clearInterval(progressInterval.current);
    }
  };

  const showResults = (finalScore: number) => {
    Alert.alert(
      'Performance Finalizada!',
      `Sua pontuação: ${Math.round(finalScore)} pontos\n\n${
        finalScore >= 400 ? '🎉 Excelente!' :
        finalScore >= 300 ? '👏 Muito bom!' :
        finalScore >= 200 ? '👍 Bom trabalho!' :
        '💪 Continue praticando!'
      }`,
      [
        { text: 'OK', onPress: () => {
          setShowSongList(true);
          resetKaraoke();
        }},
        { text: 'Tentar Novamente', onPress: () => startKaraoke() }
      ]
    );
  };

  const resetKaraoke = () => {
    stopSongPlayback();
    setKaraokeState({
      isRecording: false,
      isPlaying: false,
      currentLine: 0,
      score: 0,
      volume: 0,
      pitch: 0,
      songProgress: 0,
    });
    progressAnim.setValue(0);
    setRecognizedText('');
  };

  const selectSong = (song: Song) => {
    setCurrentSong(song);
    setShowSongList(false);
    resetKaraoke();
  };

  // Tela de Seleção de Músicas
  const renderSongList = () => (
    <View style={styles.container}>
      <Text style={styles.title}>🎤 Karaoke Rita Lee</Text>
      <Text style={styles.subtitle}>Escolha uma música:</Text>
      
      <ScrollView style={styles.songList}>
        {songs.map((song) => (
          <TouchableOpacity 
            key={song.id}
            style={styles.songItem}
            onPress={() => selectSong(song)}
          >
            <Text style={styles.songTitle}>{song.title}</Text>
            <Text style={styles.songArtist}>{song.artist}</Text>
            <Text style={styles.songInfoText}>
              {song.lyrics.length} linhas • {Math.round(song.duration / 60)}min
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  // Tela do Karaoke
  const renderKaraoke = () => (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => {
            stopKaraoke();
            setShowSongList(true);
          }}
        >
          <Text style={styles.backButtonText}>← Voltar</Text>
        </TouchableOpacity>
        
        <View style={styles.headerSongInfoContainer}>
          <Text style={styles.currentSongTitle}>{currentSong?.title}</Text>
          <Text style={styles.currentSongArtist}>{currentSong?.artist}</Text>
        </View>
        
        <Text style={styles.score}>Pontuação: {Math.round(karaokeState.score)}</Text>
      </View>

      {/* Visualizador de Volume */}
      <View style={styles.audioVisualizer}>
        <Text style={styles.meterLabel}>Volume: {Math.round(karaokeState.volume * 100)}%</Text>
        <View style={styles.meterBar}>
          <Animated.View 
            style={[
              styles.meterFill,
              { 
                width: volumeAnim.interpolate({
                  inputRange: [0, 100],
                  outputRange: ['0%', '100%']
                })
              }
            ]} 
          />
        </View>
      </View>

      {/* Letra da Música */}
      <ScrollView style={styles.lyricsContainer}>
        {currentSong?.lyrics.map((line, index) => (
          <View key={index} style={[
            styles.lyricLine,
            index === karaokeState.currentLine && styles.currentLyricLine
          ]}>
            <Text style={[
              styles.lyricText,
              index === karaokeState.currentLine && styles.currentLyricText
            ]}>
              {line.text}
            </Text>
            {index === karaokeState.currentLine && (
              <Text style={styles.noteText}>Nota: {line.note}</Text>
            )}
          </View>
        ))}
      </ScrollView>

      {/* Texto Reconhecido */}
      {recognizedText ? (
        <View style={styles.recognizedTextContainer}>
          <Text style={styles.recognizedTextLabel}>Você cantou:</Text>
          <Text style={styles.recognizedText}>{recognizedText}</Text>
        </View>
      ) : null}

      {/* Barra de Progresso */}
      <View style={styles.progressContainer}>
        <Animated.View 
          style={[
            styles.progressBar,
            { width: progressAnim }
          ]} 
        />
      </View>

      {/* Controles */}
      <View style={styles.controls}>
        <TouchableOpacity 
          style={[
            styles.controlButton,
            karaokeState.isRecording ? styles.stopButton : styles.startButton
          ]}
          onPress={karaokeState.isRecording ? stopKaraoke : startKaraoke}
        >
          <Text style={styles.controlButtonText}>
            {karaokeState.isRecording ? '🎤 Parar' : '🎤 Começar'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.controlButton}
          onPress={resetKaraoke}
        >
          <Text style={styles.controlButtonText}>🔄 Reiniciar</Text>
        </TouchableOpacity>
      </View>

      {/* Status */}
      <View style={styles.status}>
        <Text style={styles.statusText}>
          {karaokeState.isRecording ? '🎵 Cantando...' : '⏸️ Pausado'}
        </Text>
        <Text style={styles.statusText}>
          Linha: {karaokeState.currentLine + 1}/{currentSong?.lyrics.length}
        </Text>
      </View>
    </View>
  );

  return showSongList ? renderSongList() : renderKaraoke();
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4ECDC4',
    textAlign: 'center',
    marginBottom: 10,
    marginTop: 20,
  },
  subtitle: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
    marginBottom: 20,
  },
  songList: {
    flex: 1,
  },
  songItem: {
    backgroundColor: '#16213e',
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
  },
  songTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  songArtist: {
    fontSize: 14,
    color: '#4ECDC4',
    marginBottom: 5,
  },
  songInfoText: {
    fontSize: 12,
    color: '#888',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    padding: 10,
  },
  backButtonText: {
    color: '#4ECDC4',
    fontSize: 16,
  },
  headerSongInfoContainer: {
    flex: 1,
    alignItems: 'center',
  },
  currentSongTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  currentSongArtist: {
    fontSize: 14,
    color: '#888',
  },
  score: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4ECDC4',
  },
  audioVisualizer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  meterLabel: {
    color: 'white',
    marginBottom: 10,
    fontSize: 16,
  },
  meterBar: {
    width: width - 40,
    height: 20,
    backgroundColor: '#333',
    borderRadius: 10,
    overflow: 'hidden',
  },
  meterFill: {
    height: '100%',
    backgroundColor: '#4ECDC4',
    borderRadius: 10,
  },
  lyricsContainer: {
    flex: 1,
    marginBottom: 20,
  },
  lyricLine: {
    padding: 15,
    marginVertical: 5,
    borderRadius: 10,
    backgroundColor: '#16213e',
  },
  currentLyricLine: {
    backgroundColor: '#0f3460',
    borderLeftWidth: 4,
    borderLeftColor: '#4ECDC4',
  },
  lyricText: {
    fontSize: 18,
    color: '#ccc',
    textAlign: 'center',
  },
  currentLyricText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 20,
  },
  noteText: {
    color: '#4ECDC4',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 5,
  },
  recognizedTextContainer: {
    backgroundColor: '#0f3460',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  recognizedTextLabel: {
    color: '#4ECDC4',
    fontSize: 14,
    marginBottom: 5,
  },
  recognizedText: {
    color: 'white',
    fontSize: 16,
    fontStyle: 'italic',
  },
  progressContainer: {
    height: 4,
    backgroundColor: '#333',
    borderRadius: 2,
    marginBottom: 20,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4ECDC4',
    borderRadius: 2,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  controlButton: {
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 25,
    backgroundColor: '#333',
  },
  startButton: {
    backgroundColor: '#4ECDC4',
  },
  stopButton: {
    backgroundColor: '#FF6B6B',
  },
  controlButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  status: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusText: {
    color: '#888',
    fontSize: 14,
  },
});

export default Karaoke;