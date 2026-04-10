'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { SortStep, AlgorithmKey, algorithms } from '@/utils/algorithmEngine';

export type EngineStatus = 'idle' | 'playing' | 'paused' | 'done';

export function useSortingEngine(initialArray: number[]) {
  const [array, setArray] = useState<number[]>(initialArray);
  const [currentStep, setCurrentStep] = useState<SortStep | null>(null);
  const [status, setStatus] = useState<EngineStatus>('idle');
  const [speed, setSpeed] = useState<number>(1);
  const [algorithm, setAlgorithm] = useState<AlgorithmKey>('bubble');
  const [stepCount, setStepCount] = useState(0);
  const [history, setHistory] = useState<SortStep[]>([]);

  const generatorRef = useRef<Generator<SortStep> | null>(null);
  const playingRef = useRef(false);
  const speedRef = useRef(speed);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  const getDelay = useCallback(() => {
    return Math.max(50, 500 / speedRef.current);
  }, []);

  const reset = useCallback((newArray?: number[]) => {
    playingRef.current = false;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    generatorRef.current = null;
    const arr = newArray || initialArray;
    setArray(arr);
    setCurrentStep(null);
    setStatus('idle');
    setStepCount(0);
    setHistory([]);
  }, [initialArray]);

  const initGenerator = useCallback(() => {
    const gen = algorithms[algorithm].generator([...array]);
    generatorRef.current = gen;
    return gen;
  }, [algorithm, array]);

  const executeStep = useCallback((): boolean => {
    let gen = generatorRef.current;
    if (!gen) {
      gen = initGenerator();
    }

    const result = gen.next();
    if (result.done) {
      setStatus('done');
      playingRef.current = false;
      return false;
    }

    const step = result.value;
    setCurrentStep(step);
    setStepCount((prev) => prev + 1);
    setHistory((prev) => [...prev, step]);
    return true;
  }, [initGenerator]);

  const play = useCallback(() => {
    if (status === 'done') return;
    playingRef.current = true;
    setStatus('playing');

    const tick = () => {
      if (!playingRef.current) return;
      const hasMore = executeStep();
      if (hasMore && playingRef.current) {
        timeoutRef.current = setTimeout(tick, getDelay());
      }
    };

    tick();
  }, [status, executeStep, getDelay]);

  const pause = useCallback(() => {
    playingRef.current = false;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setStatus('paused');
  }, []);

  const step = useCallback(() => {
    if (status === 'done') return;
    if (status === 'playing') {
      pause();
    }
    executeStep();
    setStatus('paused');
  }, [status, executeStep, pause]);

  const changeAlgorithm = useCallback((algo: AlgorithmKey) => {
    playingRef.current = false;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    generatorRef.current = null;
    setAlgorithm(algo);
    setCurrentStep(null);
    setStatus('idle');
    setStepCount(0);
    setHistory([]);
  }, []);

  const changeArray = useCallback((newArray: number[]) => {
    playingRef.current = false;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    generatorRef.current = null;
    setArray(newArray);
    setCurrentStep(null);
    setStatus('idle');
    setStepCount(0);
    setHistory([]);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      playingRef.current = false;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return {
    array,
    currentStep,
    status,
    speed,
    algorithm,
    stepCount,
    history,
    setSpeed,
    play,
    pause,
    step,
    reset,
    changeAlgorithm,
    changeArray,
  };
}
