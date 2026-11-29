import { useState, useEffect, useRef, useCallback } from 'react';

export type TimerPhase = 'warmup' | 'fight' | 'rest' | 'completed';

export interface TimerConfig {
  roundTime: number;
  restTime: number;
  rounds: number;
  warmupTime?: number;
  onPhaseChange?: (phase: TimerPhase, currentRound: number) => void;
  onWarningCountdown?: (phase: TimerPhase) => void;
  onComplete?: () => void;
}

export interface TimerResult {
  phase: TimerPhase;
  isRunning: boolean;
  isRest: boolean;
  isCompleted: boolean;
  currentRound: number;
  totalRounds: number;
  timeLeft: number;
  progress: number;
  setIsRunning: (running: boolean) => void;
  toggleRunning: () => void;
  skipToNext: () => void;
  restart: () => void;
  formatTime: (seconds: number) => { minutes: number; seconds: number };
}

export const useTimer = (config: TimerConfig): TimerResult => {
  const {
    roundTime,
    restTime,
    rounds,
    warmupTime = 5,
    onPhaseChange,
    onWarningCountdown,
    onComplete,
  } = config;

  const initialPhase: TimerPhase = warmupTime > 0 ? 'warmup' : 'fight';
  const initialRound = warmupTime > 0 ? 0 : 1;
  const initialSeconds = warmupTime > 0 ? warmupTime : roundTime;

  const [phase, setPhase] = useState<TimerPhase>(initialPhase);
  const [currentRound, setCurrentRound] = useState<number>(initialRound);
  const [timeLeft, setTimeLeft] = useState<number>(initialSeconds);
  const [isRunning, setIsRunningState] = useState<boolean>(true);

  const remainingMsRef = useRef<number>(initialSeconds * 1000);
  const phaseEndRef = useRef<number>(Date.now() + initialSeconds * 1000);
  const phaseRef = useRef<TimerPhase>(initialPhase);
  const roundRef = useRef<number>(initialRound);
  const lastWarningPhaseKeyRef = useRef<string>('');

  const callbacksRef = useRef({ onPhaseChange, onWarningCountdown, onComplete });
  callbacksRef.current = { onPhaseChange, onWarningCountdown, onComplete };

  const getPhaseDuration = useCallback(
    (targetPhase: TimerPhase): number => {
      if (targetPhase === 'warmup') return warmupTime;
      if (targetPhase === 'fight') return roundTime;
      if (targetPhase === 'rest') return restTime;
      return 0;
    },
    [warmupTime, roundTime, restTime]
  );

  // Fire initial phase callback on mount
  useEffect(() => {
    callbacksRef.current.onPhaseChange?.(initialPhase, initialRound);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const enterPhase = useCallback(
    (nextPhase: TimerPhase, nextRound: number, keepRunning: boolean) => {
      phaseRef.current = nextPhase;
      roundRef.current = nextRound;
      lastWarningPhaseKeyRef.current = '';

      if (nextPhase === 'completed') {
        remainingMsRef.current = 0;
        setPhase('completed');
        setCurrentRound(rounds);
        setTimeLeft(0);
        setIsRunningState(false);
        callbacksRef.current.onComplete?.();
        return;
      }

      const nextSeconds = getPhaseDuration(nextPhase);
      remainingMsRef.current = nextSeconds * 1000;
      phaseEndRef.current = Date.now() + nextSeconds * 1000;

      setPhase(nextPhase);
      setCurrentRound(nextRound);
      setTimeLeft(nextSeconds);
      setIsRunningState(keepRunning);
      callbacksRef.current.onPhaseChange?.(nextPhase, nextRound);
    },
    [getPhaseDuration, rounds]
  );

  const advancePhase = useCallback(
    (keepRunning: boolean) => {
      const activePhase = phaseRef.current;
      const activeRound = roundRef.current;

      if (activePhase === 'warmup') {
        enterPhase('fight', 1, keepRunning);
      } else if (activePhase === 'fight') {
        if (activeRound >= rounds) {
          enterPhase('completed', rounds, false);
        } else if (restTime > 0) {
          enterPhase('rest', activeRound, keepRunning);
        } else {
          enterPhase('fight', activeRound + 1, keepRunning);
        }
      } else if (activePhase === 'rest') {
        if (activeRound >= rounds) {
          enterPhase('completed', rounds, false);
        } else {
          enterPhase('fight', activeRound + 1, keepRunning);
        }
      }
    },
    [enterPhase, restTime, rounds]
  );

  const setIsRunning = useCallback((running: boolean) => {
    if (phaseRef.current === 'completed') {
      setIsRunningState(false);
      return;
    }
    if (running) {
      phaseEndRef.current = Date.now() + remainingMsRef.current;
    } else {
      remainingMsRef.current = Math.max(0, phaseEndRef.current - Date.now());
    }
    setIsRunningState(running);
  }, []);

  const toggleRunning = useCallback(() => {
    setIsRunning(!isRunning);
  }, [isRunning, setIsRunning]);

  const skipToNext = useCallback(() => {
    if (phaseRef.current === 'completed') return;
    advancePhase(isRunning);
  }, [advancePhase, isRunning]);

  const restart = useCallback(() => {
    enterPhase(initialPhase, initialRound, true);
  }, [enterPhase, initialPhase, initialRound]);

  // Drift-free 100ms ticker
  useEffect(() => {
    if (!isRunning || phase === 'completed') return;

    phaseEndRef.current = Date.now() + remainingMsRef.current;

    const interval = setInterval(() => {
      const remainingMs = phaseEndRef.current - Date.now();
      remainingMsRef.current = Math.max(0, remainingMs);

      if (remainingMs <= 0) {
        advancePhase(true);
        return;
      }

      const secondsLeft = Math.ceil(remainingMs / 1000);
      setTimeLeft((prev) => (prev !== secondsLeft ? secondsLeft : prev));

      // Trigger last-3-seconds sound once per phase when hitting 3s
      if (secondsLeft === 3) {
        const phaseKey = `${phaseRef.current}-${roundRef.current}`;
        if (lastWarningPhaseKeyRef.current !== phaseKey) {
          lastWarningPhaseKeyRef.current = phaseKey;
          callbacksRef.current.onWarningCountdown?.(phaseRef.current);
        }
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isRunning, phase, advancePhase]);

  const formatTime = useCallback((seconds: number) => {
    const safe = Math.max(0, Math.floor(seconds));
    return {
      minutes: Math.floor(safe / 60),
      seconds: safe % 60,
    };
  }, []);

  const totalPhaseSeconds = getPhaseDuration(phase);
  const progress =
    totalPhaseSeconds > 0 ? Math.max(0, Math.min(1, timeLeft / totalPhaseSeconds)) : 0;

  return {
    phase,
    isRunning,
    isRest: phase === 'rest',
    isCompleted: phase === 'completed',
    currentRound,
    totalRounds: rounds,
    timeLeft,
    progress,
    setIsRunning,
    toggleRunning,
    skipToNext,
    restart,
    formatTime,
  };
};
