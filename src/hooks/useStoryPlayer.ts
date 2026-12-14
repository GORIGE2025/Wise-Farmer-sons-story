import { useCallback, useEffect, useRef, useState } from 'react';
import { CharacterId, STORY_BEATS, StoryBeat } from '../data/storyData';

interface AudioFetchResult {
  url: string;
  voiceName: string;
}

export interface StoryPlayerState {
  currentBeatIndex: number;
  currentBeat: StoryBeat;
  isPlaying: boolean;
  isAutoPlay: boolean;
  isLoadingAudio: boolean;
  waitingForStudent: boolean;
  audioLevel: number; // 0..1 live lip-sync amplitude
  wordProgress: number; // 0..1 playback progress for karaoke highlighting
  playbackRate: number;
  error: string | null;
  mutedCharacters: Set<CharacterId>;
  cachedBeatIds: Set<string>;
}

export function useStoryPlayer() {
  const [currentBeatIndex, setCurrentBeatIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [waitingForStudent, setWaitingForStudent] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [wordProgress, setWordProgress] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [error, setError] = useState<string | null>(null);
  const [mutedCharacters, setMutedCharacters] = useState<Set<CharacterId>>(new Set());
  const [cachedBeatIds, setCachedBeatIds] = useState<Set<string>>(new Set());

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceConnectedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const playbackSessionRef = useRef(0);
  const isAutoPlayRef = useRef(false);
  const playbackRateRef = useRef(1.0);
  const mutedRef = useRef<Set<CharacterId>>(new Set());
  const audioUrlCacheRef = useRef<Map<string, AudioFetchResult>>(new Map());
  const inFlightCacheRef = useRef<Map<string, Promise<AudioFetchResult>>>(new Map());

  useEffect(() => {
    isAutoPlayRef.current = isAutoPlay;
  }, [isAutoPlay]);

  useEffect(() => {
    playbackRateRef.current = playbackRate;
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  useEffect(() => {
    mutedRef.current = mutedCharacters;
  }, [mutedCharacters]);

  const stopAnimationLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setAudioLevel(0);
  }, []);

  const ensureAudioElement = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio();
      audio.crossOrigin = 'anonymous';
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const ensureAnalyser = useCallback((audio: HTMLAudioElement) => {
    try {
      if (!audioCtxRef.current) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        void audioCtxRef.current.resume();
      }
      if (!sourceConnectedRef.current && audioCtxRef.current) {
        const source = audioCtxRef.current.createMediaElementSource(audio);
        const analyser = audioCtxRef.current.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.65;
        source.connect(analyser);
        analyser.connect(audioCtxRef.current.destination);
        analyserRef.current = analyser;
        sourceConnectedRef.current = true;
      }
    } catch {
      // Fallback safely if Web Audio graph is unavailable
    }
  }, []);

  const fetchAudioClip = useCallback(
    async (
      text: string,
      characterId: CharacterId,
      mode: 'story' | 'vocab' = 'story',
      beatId?: string
    ): Promise<AudioFetchResult> => {
      const cacheKey = `${mode}::${characterId}::${text}`;
      const existing = audioUrlCacheRef.current.get(cacheKey);
      if (existing) {
        return existing;
      }

      const inFlight = inFlightCacheRef.current.get(cacheKey);
      if (inFlight) {
        return inFlight;
      }

      const requestPromise = (async () => {
        const res = await fetch('/api/tts/speak', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, characterId, mode }),
        });

        const data = (await res.json()) as {
          audioBase64?: string;
          mimeType?: string;
          voiceName?: string;
          error?: string;
        };

        if (!res.ok || !data.audioBase64) {
          throw new Error(data.error || 'Failed to generate Telugu voice audio.');
        }

        // Unary Gemini 3.8 TTS returns a complete audio/wav file directly.
        const binaryStr = atob(data.audioBase64);
        const bytes = new Uint8Array(binaryStr.length);
        for (let i = 0; i < binaryStr.length; i++) {
          bytes[i] = binaryStr.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: data.mimeType || 'audio/wav' });
        const url = URL.createObjectURL(blob);
        const result: AudioFetchResult = {
          url,
          voiceName: data.voiceName || 'Kore',
        };
        audioUrlCacheRef.current.set(cacheKey, result);
        if (beatId) {
          setCachedBeatIds((prev) => {
            const next = new Set(prev);
            next.add(beatId);
            return next;
          });
        }
        return result;
      })();

      inFlightCacheRef.current.set(cacheKey, requestPromise);
      try {
        return await requestPromise;
      } finally {
        inFlightCacheRef.current.delete(cacheKey);
      }
    },
    []
  );

  const stopPlayback = useCallback(() => {
    playbackSessionRef.current += 1;
    setIsPlaying(false);
    setIsAutoPlay(false);
    setIsLoadingAudio(false);
    setWaitingForStudent(false);
    stopAnimationLoop();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [stopAnimationLoop]);

  const startLiveSyncLoop = useCallback(
    (audio: HTMLAudioElement, sessionId: number) => {
      stopAnimationLoop();
      const dataArray = analyserRef.current
        ? new Uint8Array(analyserRef.current.frequencyBinCount)
        : null;

      const tick = () => {
        if (playbackSessionRef.current !== sessionId || audio.paused) {
          setAudioLevel(0);
          return;
        }

        if (audio.duration && Number.isFinite(audio.duration) && audio.duration > 0) {
          setWordProgress(Math.min(1, audio.currentTime / audio.duration));
        }

        if (analyserRef.current && dataArray) {
          analyserRef.current.getByteTimeDomainData(dataArray);
          let sumSquares = 0;
          for (let i = 0; i < dataArray.length; i++) {
            const normalized = (dataArray[i] - 128) / 128;
            sumSquares += normalized * normalized;
          }
          const rms = Math.sqrt(sumSquares / dataArray.length);
          const scaled = Math.min(1, rms * 4.5);
          setAudioLevel(scaled);
        } else {
          // Gentle natural speaking oscillation fallback
          const t = performance.now() / 110;
          setAudioLevel(0.25 + 0.45 * Math.abs(Math.sin(t)));
        }

        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
    },
    [stopAnimationLoop]
  );

  const playBeat = useCallback(
    async (index: number, autoContinue: boolean) => {
      if (index < 0 || index >= STORY_BEATS.length) {
        stopPlayback();
        return;
      }

      const sessionId = ++playbackSessionRef.current;
      const beat = STORY_BEATS[index];

      setCurrentBeatIndex(index);
      setIsAutoPlay(autoContinue);
      setError(null);
      setWordProgress(0);
      setWaitingForStudent(false);

      if (audioRef.current) {
        audioRef.current.pause();
      }
      stopAnimationLoop();

      // Classroom Role-Play Mode: if teacher muted this character, pause for student live reading!
      if (mutedRef.current.has(beat.characterId)) {
        setIsPlaying(false);
        setIsLoadingAudio(false);
        setWaitingForStudent(true);
        setWordProgress(1);
        // Still prefetch next beat while student speaks
        const nextBeat = STORY_BEATS[index + 1];
        if (nextBeat && !mutedRef.current.has(nextBeat.characterId)) {
          void fetchAudioClip(
            nextBeat.teluguText,
            nextBeat.characterId,
            'story',
            nextBeat.id
          ).catch(() => {});
        }
        return;
      }

      setIsLoadingAudio(true);

      try {
        const clip = await fetchAudioClip(
          beat.teluguText,
          beat.characterId,
          'story',
          beat.id
        );

        if (playbackSessionRef.current !== sessionId) return;

        // Prefetch the very next beat seamlessly in background
        const nextBeat = STORY_BEATS[index + 1];
        if (nextBeat && !mutedRef.current.has(nextBeat.characterId)) {
          void fetchAudioClip(
            nextBeat.teluguText,
            nextBeat.characterId,
            'story',
            nextBeat.id
          ).catch(() => {});
        }

        const audio = ensureAudioElement();
        ensureAnalyser(audio);

        audio.src = clip.url;
        audio.playbackRate = playbackRateRef.current;
        audio.currentTime = 0;

        audio.onended = () => {
          if (playbackSessionRef.current !== sessionId) return;
          stopAnimationLoop();
          setWordProgress(1);
          setIsPlaying(false);

          if (isAutoPlayRef.current && index + 1 < STORY_BEATS.length) {
            window.setTimeout(() => {
              if (playbackSessionRef.current === sessionId && isAutoPlayRef.current) {
                void playBeat(index + 1, true);
              }
            }, 420);
          } else {
            setIsAutoPlay(false);
          }
        };

        audio.onerror = () => {
          if (playbackSessionRef.current !== sessionId) return;
          stopAnimationLoop();
          setIsPlaying(false);
          setIsLoadingAudio(false);
          setError('Audio playback failed. Please try playing the line again.');
        };

        await audio.play();
        if (playbackSessionRef.current !== sessionId) {
          audio.pause();
          return;
        }

        setIsLoadingAudio(false);
        setIsPlaying(true);
        startLiveSyncLoop(audio, sessionId);
      } catch (err: unknown) {
        if (playbackSessionRef.current !== sessionId) return;
        setIsLoadingAudio(false);
        setIsPlaying(false);
        setIsAutoPlay(false);
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to synthesize Telugu voice right now.'
        );
      }
    },
    [ensureAnalyser, ensureAudioElement, fetchAudioClip, startLiveSyncLoop, stopAnimationLoop, stopPlayback]
  );

  // Standalone one-shot Telugu audio playback (for Vocabulary words, Character Voice Samples, and Q&A answers)
  const speakStandalone = useCallback(
    async (
      text: string,
      characterId: CharacterId,
      mode: 'story' | 'vocab' = 'story',
      onAmplitude?: (level: number) => void
    ): Promise<void> => {
      const sessionId = ++playbackSessionRef.current;
      setIsAutoPlay(false);
      setIsPlaying(false);
      setWaitingForStudent(false);
      setError(null);
      stopAnimationLoop();

      if (audioRef.current) {
        audioRef.current.pause();
      }

      const clip = await fetchAudioClip(text, characterId, mode);
      if (playbackSessionRef.current !== sessionId) return;

      const audio = ensureAudioElement();
      ensureAnalyser(audio);
      audio.src = clip.url;
      audio.playbackRate = playbackRateRef.current;
      audio.currentTime = 0;

      return new Promise<void>((resolve, reject) => {
        const dataArray = analyserRef.current
          ? new Uint8Array(analyserRef.current.frequencyBinCount)
          : null;

        const tick = () => {
          if (playbackSessionRef.current !== sessionId || audio.paused) {
            onAmplitude?.(0);
            return;
          }
          if (analyserRef.current && dataArray) {
            analyserRef.current.getByteTimeDomainData(dataArray);
            let sum = 0;
            for (let i = 0; i < dataArray.length; i++) {
              const n = (dataArray[i] - 128) / 128;
              sum += n * n;
            }
            onAmplitude?.(Math.min(1, Math.sqrt(sum / dataArray.length) * 4.5));
          }
          rafRef.current = requestAnimationFrame(tick);
        };

        audio.onended = () => {
          stopAnimationLoop();
          onAmplitude?.(0);
          resolve();
        };
        audio.onerror = () => {
          stopAnimationLoop();
          onAmplitude?.(0);
          reject(new Error('Audio playback failed.'));
        };

        audio
          .play()
          .then(() => {
            if (playbackSessionRef.current === sessionId) {
              rafRef.current = requestAnimationFrame(tick);
            }
          })
          .catch((e) => {
            stopAnimationLoop();
            onAmplitude?.(0);
            reject(e);
          });
      });
    },
    [ensureAnalyser, ensureAudioElement, fetchAudioClip, stopAnimationLoop]
  );

  const toggleCharacterMute = useCallback((charId: CharacterId) => {
    setMutedCharacters((prev) => {
      const next = new Set(prev);
      if (next.has(charId)) {
        next.delete(charId);
      } else {
        next.add(charId);
      }
      return next;
    });
  }, []);

  const selectBeat = useCallback(
    (index: number) => {
      if (index < 0 || index >= STORY_BEATS.length) return;
      stopPlayback();
      setCurrentBeatIndex(index);
      setWordProgress(0);
      setError(null);
    },
    [stopPlayback]
  );

  const continueAfterStudent = useCallback(() => {
    setWaitingForStudent(false);
    if (currentBeatIndex + 1 < STORY_BEATS.length) {
      void playBeat(currentBeatIndex + 1, true);
    } else {
      setIsAutoPlay(false);
    }
  }, [currentBeatIndex, playBeat]);

  useEffect(() => {
    return () => {
      stopAnimationLoop();
      if (audioRef.current) {
        audioRef.current.pause();
      }
      audioUrlCacheRef.current.forEach((v) => URL.revokeObjectURL(v.url));
    };
  }, [stopAnimationLoop]);

  return {
    state: {
      currentBeatIndex,
      currentBeat: STORY_BEATS[currentBeatIndex],
      isPlaying,
      isAutoPlay,
      isLoadingAudio,
      waitingForStudent,
      audioLevel,
      wordProgress,
      playbackRate,
      error,
      mutedCharacters,
      cachedBeatIds,
    } satisfies StoryPlayerState,
    playBeat,
    stopPlayback,
    selectBeat,
    setPlaybackRate,
    toggleCharacterMute,
    continueAfterStudent,
    speakStandalone,
  };
}
