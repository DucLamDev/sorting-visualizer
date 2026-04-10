'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { SortStep, AlgorithmKey, algorithms } from '@/utils/algorithmEngine';
import Navbar from '@/components/Navbar';
import BarVisualizer from '@/components/BarVisualizer';
import IonIcon from '@/components/IonIcon';

const DEFAULT_ARRAY = [38, 27, 43, 3, 9, 82, 10];

interface EngineState {
  currentStep: SortStep | null;
  status: 'idle' | 'playing' | 'paused' | 'done';
  stepCount: number;
  comparisons: number;
  swaps: number;
  history: SortStep[];
}

function generateRandomArray(size: number, max: number): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * max) + 1);
}

export default function ComparePage() {
  const [algoLeft, setAlgoLeft] = useState<AlgorithmKey>('bubble');
  const [algoRight, setAlgoRight] = useState<AlgorithmKey>('quick');
  const [array, setArray] = useState<number[]>(DEFAULT_ARRAY);
  const [speed, setSpeed] = useState(1);
  const [size, setSize] = useState(DEFAULT_ARRAY.length);

  const [leftState, setLeftState] = useState<EngineState>({
    currentStep: null, status: 'idle', stepCount: 0, comparisons: 0, swaps: 0, history: [],
  });
  const [rightState, setRightState] = useState<EngineState>({
    currentStep: null, status: 'idle', stepCount: 0, comparisons: 0, swaps: 0, history: [],
  });

  const leftGenRef = useRef<Generator<SortStep> | null>(null);
  const rightGenRef = useRef<Generator<SortStep> | null>(null);
  const playingRef = useRef(false);
  const speedRef = useRef(speed);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => { speedRef.current = speed; }, [speed]);

  const resetAll = useCallback(() => {
    playingRef.current = false;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    leftGenRef.current = null;
    rightGenRef.current = null;
    setLeftState({ currentStep: null, status: 'idle', stepCount: 0, comparisons: 0, swaps: 0, history: [] });
    setRightState({ currentStep: null, status: 'idle', stepCount: 0, comparisons: 0, swaps: 0, history: [] });
  }, []);

  const stepBoth = useCallback(() => {
    let leftDone = false;
    let rightDone = false;

    // Left
    if (!leftGenRef.current) {
      leftGenRef.current = algorithms[algoLeft].generator([...array]);
    }
    const lr = leftGenRef.current.next();
    if (lr.done) {
      leftDone = true;
      setLeftState(prev => ({ ...prev, status: 'done' }));
    } else {
      const s = lr.value;
      setLeftState(prev => ({
        currentStep: s,
        status: 'playing',
        stepCount: prev.stepCount + 1,
        comparisons: prev.comparisons + (s.comparing ? 1 : 0),
        swaps: prev.swaps + (s.swapping ? 1 : 0),
        history: [...prev.history, s],
      }));
    }

    // Right
    if (!rightGenRef.current) {
      rightGenRef.current = algorithms[algoRight].generator([...array]);
    }
    const rr = rightGenRef.current.next();
    if (rr.done) {
      rightDone = true;
      setRightState(prev => ({ ...prev, status: 'done' }));
    } else {
      const s = rr.value;
      setRightState(prev => ({
        currentStep: s,
        status: 'playing',
        stepCount: prev.stepCount + 1,
        comparisons: prev.comparisons + (s.comparing ? 1 : 0),
        swaps: prev.swaps + (s.swapping ? 1 : 0),
        history: [...prev.history, s],
      }));
    }

    return !(leftDone && rightDone);
  }, [algoLeft, algoRight, array]);

  const play = useCallback(() => {
    playingRef.current = true;
    const tick = () => {
      if (!playingRef.current) return;
      const hasMore = stepBoth();
      if (hasMore && playingRef.current) {
        timeoutRef.current = setTimeout(tick, Math.max(50, 500 / speedRef.current));
      } else {
        playingRef.current = false;
      }
    };
    tick();
  }, [stepBoth]);

  const pause = useCallback(() => {
    playingRef.current = false;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setLeftState(prev => prev.status === 'playing' ? { ...prev, status: 'paused' } : prev);
    setRightState(prev => prev.status === 'playing' ? { ...prev, status: 'paused' } : prev);
  }, []);

  const isPlaying = playingRef.current;
  const bothDone = leftState.status === 'done' && rightState.status === 'done';

  const handleRandomArray = () => {
    const arr = generateRandomArray(size, 99);
    setArray(arr);
    resetAll();
  };

  const maxValue = Math.max(...array, 1);

  useEffect(() => { return () => { playingRef.current = false; if (timeoutRef.current) clearTimeout(timeoutRef.current); }; }, []);

  const algoKeys = Object.keys(algorithms) as AlgorithmKey[];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-5">
        <div className="flex items-center gap-2">
          <span className="text-xl text-violet-400"><IonIcon name="git-compare-outline" /></span>
          <h2 className="text-lg font-bold">So sánh song song 2 thuật toán</h2>
        </div>

        {/* Config Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
          {/* Left Algorithm */}
          <div>
            <label className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1 block">Thuật toán trái</label>
            <select
              value={algoLeft}
              onChange={(e) => { setAlgoLeft(e.target.value as AlgorithmKey); resetAll(); }}
              className="w-full px-3 py-2 bg-gray-900/60 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:outline-none focus:border-violet-500/50"
            >
              {algoKeys.map(k => <option key={k} value={k}>{algorithms[k].name}</option>)}
            </select>
          </div>

          {/* Array Config */}
          <div>
            <label className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1 block">Mảng ({size} phần tử)</label>
            <div className="flex gap-2">
              <input type="range" min="3" max="50" value={size} onChange={(e) => setSize(Number(e.target.value))}
                className="flex-1 h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-violet-500 mt-2" />
              <button onClick={handleRandomArray}
                className="flex items-center gap-1 px-3 py-1.5 bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold rounded-lg">
                <span className="text-sm"><IonIcon name="dice-outline" /></span>
                Tạo mới
              </button>
            </div>
          </div>

          {/* Right Algorithm */}
          <div>
            <label className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1 block">Thuật toán phải</label>
            <select
              value={algoRight}
              onChange={(e) => { setAlgoRight(e.target.value as AlgorithmKey); resetAll(); }}
              className="w-full px-3 py-2 bg-gray-900/60 border border-gray-700/50 rounded-lg text-sm text-gray-200 focus:outline-none focus:border-violet-500/50"
            >
              {algoKeys.map(k => <option key={k} value={k}>{algorithms[k].name}</option>)}
            </select>
          </div>
        </div>

        {/* Controller */}
        <div className="flex flex-wrap items-center gap-3 p-4 bg-gray-800/60 rounded-xl border border-gray-700/50">
          <button onClick={isPlaying ? pause : play} disabled={bothDone}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg disabled:opacity-40">
            <span className="text-base"><IonIcon name={isPlaying ? 'pause' : 'play'} /></span>
            {isPlaying ? 'Tạm dừng' : bothDone ? 'Hoàn tất' : 'Chạy'}
          </button>
          <button onClick={() => { stepBoth(); }} disabled={bothDone}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600 disabled:opacity-40">
            <span className="text-base"><IonIcon name="play-skip-forward" /></span>
            Bước tiếp
          </button>
          <button onClick={() => { resetAll(); }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600">
            <span className="text-base"><IonIcon name="refresh" /></span>
            Đặt lại
          </button>
          <div className="w-px h-8 bg-gray-600 mx-1" />
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">Tốc độ:</span>
            {[0.5, 1, 2, 4].map(s => (
              <button key={s} onClick={() => setSpeed(s)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-bold transition-all ${speed === s ? 'bg-violet-600 text-white' : 'bg-gray-700 text-gray-400 hover:bg-gray-600'}`}>
                {s}x
              </button>
            ))}
          </div>
        </div>

        {/* Side by Side Visualization */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-cyan-400 flex items-center gap-1.5">
                <span className="text-base"><IonIcon name="arrow-back-circle-outline" /></span>
                {algorithms[algoLeft].name}
              </h3>
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${leftState.status === 'done' ? 'bg-emerald-500/20 text-emerald-400' : leftState.status === 'playing' ? 'bg-violet-500/20 text-violet-400' : 'bg-gray-700/50 text-gray-400'}`}>
                {leftState.status === 'done' ? 'Hoàn tất' : leftState.status === 'playing' ? 'Đang chạy' : leftState.status === 'paused' ? 'Tạm dừng' : 'Sẵn sàng'}
              </span>
            </div>
            <BarVisualizer array={array} currentStep={leftState.currentStep} maxValue={maxValue} />
            {leftState.currentStep && (
              <div className="p-3 bg-gray-800/40 rounded-lg border border-gray-700/30 text-xs text-gray-300">
                <span className="text-gray-500">Bước {leftState.stepCount}:</span> {leftState.currentStep.description}
              </div>
            )}
          </div>

          {/* Right */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-amber-400 flex items-center gap-1.5">
                <span className="text-base"><IonIcon name="arrow-forward-circle-outline" /></span>
                {algorithms[algoRight].name}
              </h3>
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${rightState.status === 'done' ? 'bg-emerald-500/20 text-emerald-400' : rightState.status === 'playing' ? 'bg-violet-500/20 text-violet-400' : 'bg-gray-700/50 text-gray-400'}`}>
                {rightState.status === 'done' ? 'Hoàn tất' : rightState.status === 'playing' ? 'Đang chạy' : rightState.status === 'paused' ? 'Tạm dừng' : 'Sẵn sàng'}
              </span>
            </div>
            <BarVisualizer array={array} currentStep={rightState.currentStep} maxValue={maxValue} />
            {rightState.currentStep && (
              <div className="p-3 bg-gray-800/40 rounded-lg border border-gray-700/30 text-xs text-gray-300">
                <span className="text-gray-500">Bước {rightState.stepCount}:</span> {rightState.currentStep.description}
              </div>
            )}
          </div>
        </div>

        {/* Comparison Stats */}
        {(leftState.stepCount > 0 || rightState.stepCount > 0) && (
          <div className="p-5 bg-gray-800/40 rounded-xl border border-gray-700/30">
            <h3 className="text-sm font-bold text-gray-300 mb-4 flex items-center gap-2">
              <span className="text-base text-violet-400"><IonIcon name="analytics-outline" /></span>
              So sánh hiệu suất
            </h3>
            <div className="space-y-4">
              {/* Steps comparison */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-cyan-400 font-bold">{algorithms[algoLeft].name}: {leftState.stepCount} bước</span>
                  <span className="text-amber-400 font-bold">{algorithms[algoRight].name}: {rightState.stepCount} bước</span>
                </div>
                <div className="flex h-3 rounded-full overflow-hidden bg-gray-800">
                  <div className="bg-cyan-500 transition-all" style={{ width: `${(leftState.stepCount / Math.max(leftState.stepCount + rightState.stepCount, 1)) * 100}%` }} />
                  <div className="bg-amber-500 transition-all" style={{ width: `${(rightState.stepCount / Math.max(leftState.stepCount + rightState.stepCount, 1)) * 100}%` }} />
                </div>
              </div>
              {/* Comparisons */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-violet-400">So sánh: {leftState.comparisons}</span>
                  <span className="text-violet-400">So sánh: {rightState.comparisons}</span>
                </div>
                <div className="flex h-2 rounded-full overflow-hidden bg-gray-800">
                  <div className="bg-violet-500 transition-all" style={{ width: `${(leftState.comparisons / Math.max(leftState.comparisons + rightState.comparisons, 1)) * 100}%` }} />
                  <div className="bg-violet-300 transition-all" style={{ width: `${(rightState.comparisons / Math.max(leftState.comparisons + rightState.comparisons, 1)) * 100}%` }} />
                </div>
              </div>
              {/* Swaps */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-rose-400">Hoán đổi: {leftState.swaps}</span>
                  <span className="text-rose-400">Hoán đổi: {rightState.swaps}</span>
                </div>
                <div className="flex h-2 rounded-full overflow-hidden bg-gray-800">
                  <div className="bg-rose-500 transition-all" style={{ width: `${(leftState.swaps / Math.max(leftState.swaps + rightState.swaps, 1)) * 100}%` }} />
                  <div className="bg-rose-300 transition-all" style={{ width: `${(rightState.swaps / Math.max(leftState.swaps + rightState.swaps, 1)) * 100}%` }} />
                </div>
              </div>

              {/* Winner */}
              {bothDone && (
                <div className="p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/30 text-center">
                  <span className="text-emerald-400 text-sm font-bold flex items-center justify-center gap-2">
                    <span className="text-lg"><IonIcon name="trophy" /></span>
                    {leftState.stepCount < rightState.stepCount
                      ? `${algorithms[algoLeft].name} nhanh hơn (${rightState.stepCount - leftState.stepCount} bước ít hơn)`
                      : leftState.stepCount > rightState.stepCount
                      ? `${algorithms[algoRight].name} nhanh hơn (${leftState.stepCount - rightState.stepCount} bước ít hơn)`
                      : 'Cả hai hoàn thành cùng số bước!'}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
