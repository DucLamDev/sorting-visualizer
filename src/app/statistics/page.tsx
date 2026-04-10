'use client';

import { useState, useCallback } from 'react';
import { AlgorithmKey, algorithms, SortStep } from '@/utils/algorithmEngine';
import Navbar from '@/components/Navbar';
import IonIcon from '@/components/IonIcon';

interface BenchmarkResult {
  algorithm: AlgorithmKey;
  name: string;
  totalSteps: number;
  comparisons: number;
  swaps: number;
  timeMs: number;
}

function generateRandomArray(size: number, max: number): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * max) + 1);
}

function runBenchmark(algoKey: AlgorithmKey, arr: number[]): BenchmarkResult {
  const gen = algorithms[algoKey].generator([...arr]);
  let totalSteps = 0;
  let comparisons = 0;
  let swaps = 0;
  const start = performance.now();

  let result = gen.next();
  while (!result.done) {
    const step: SortStep = result.value;
    totalSteps++;
    if (step.comparing) comparisons++;
    if (step.swapping) swaps++;
    result = gen.next();
  }

  const timeMs = performance.now() - start;
  return {
    algorithm: algoKey,
    name: algorithms[algoKey].name,
    totalSteps,
    comparisons,
    swaps,
    timeMs: Math.round(timeMs * 100) / 100,
  };
}

const arrayTypes = [
  { label: 'Ngẫu nhiên', generate: (n: number) => generateRandomArray(n, 99) },
  { label: 'Đã sắp xếp', generate: (n: number) => Array.from({ length: n }, (_, i) => i + 1) },
  { label: 'Ngược', generate: (n: number) => Array.from({ length: n }, (_, i) => n - i) },
  { label: 'Gần sắp xếp', generate: (n: number) => {
    const arr = Array.from({ length: n }, (_, i) => i + 1);
    for (let i = 0; i < Math.floor(n * 0.1); i++) {
      const a = Math.floor(Math.random() * n);
      const b = Math.floor(Math.random() * n);
      [arr[a], arr[b]] = [arr[b], arr[a]];
    }
    return arr;
  }},
];

export default function StatisticsPage() {
  const [size, setSize] = useState(15);
  const [arrayType, setArrayType] = useState(0);
  const [results, setResults] = useState<BenchmarkResult[]>([]);
  const [currentArray, setCurrentArray] = useState<number[]>([]);
  const [running, setRunning] = useState(false);

  const runAll = useCallback(() => {
    setRunning(true);
    const arr = arrayTypes[arrayType].generate(size);
    setCurrentArray(arr);

    setTimeout(() => {
      const algoKeys = Object.keys(algorithms) as AlgorithmKey[];
      const benchmarks = algoKeys.map(key => runBenchmark(key, arr));
      benchmarks.sort((a, b) => a.totalSteps - b.totalSteps);
      setResults(benchmarks);
      setRunning(false);
    }, 50);
  }, [size, arrayType]);

  const maxSteps = Math.max(...results.map(r => r.totalSteps), 1);
  const maxComparisons = Math.max(...results.map(r => r.comparisons), 1);
  const maxSwaps = Math.max(...results.map(r => r.swaps), 1);

  const getColor = (idx: number) => {
    const colors = ['bg-emerald-500', 'bg-cyan-500', 'bg-violet-500', 'bg-amber-500', 'bg-rose-500'];
    return colors[idx % colors.length];
  };

  const getTextColor = (idx: number) => {
    const colors = ['text-emerald-400', 'text-cyan-400', 'text-violet-400', 'text-amber-400', 'text-rose-400'];
    return colors[idx % colors.length];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-5">
        <div className="flex items-center gap-2">
          <span className="text-xl text-violet-400"><IonIcon name="stats-chart-outline" /></span>
          <h2 className="text-lg font-bold">Thống kê & So sánh hiệu quả thuật toán</h2>
        </div>

        {/* Config */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
          <div>
            <label className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1 block">Kích thước mảng</label>
            <div className="flex items-center gap-2">
              <input type="range" min="5" max="50" value={size} onChange={(e) => setSize(Number(e.target.value))}
                className="flex-1 h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-violet-500" />
              <span className="text-sm font-bold text-violet-400 w-8 text-right">{size}</span>
            </div>
          </div>
          <div>
            <label className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1 block">Loại mảng</label>
            <div className="flex gap-1 flex-wrap">
              {arrayTypes.map((t, i) => (
                <button key={i} onClick={() => setArrayType(i)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-bold transition-all ${arrayType === i ? 'bg-violet-600 text-white' : 'bg-gray-700 text-gray-400 hover:bg-gray-600'}`}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-end">
            <button onClick={runAll} disabled={running}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg disabled:opacity-50 w-full justify-center">
              <span className="text-base"><IonIcon name={running ? 'hourglass-outline' : 'rocket-outline'} /></span>
              {running ? 'Đang chạy...' : 'Chạy benchmark'}
            </button>
          </div>
        </div>

        {/* Current array display */}
        {currentArray.length > 0 && (
          <div className="p-3 bg-gray-800/40 rounded-xl border border-gray-700/30">
            <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-2">Mảng đầu vào ({currentArray.length} phần tử)</div>
            <div className="flex gap-1 flex-wrap">
              {currentArray.map((v, i) => (
                <span key={i} className="inline-flex items-center justify-center min-w-[24px] h-6 px-1 rounded bg-gray-700/50 text-[10px] font-bold text-gray-400 border border-gray-600/20">
                  {v}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {results.length > 0 && (
          <>
            {/* Ranking Table */}
            <div className="p-5 bg-gray-800/40 rounded-xl border border-gray-700/30">
              <h3 className="text-sm font-bold text-gray-300 mb-4 flex items-center gap-2">
                <span className="text-base text-amber-400"><IonIcon name="trophy-outline" /></span>
                Bảng xếp hạng
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-gray-700/50">
                      <th className="py-2 px-3 text-left text-gray-500 font-bold">#</th>
                      <th className="py-2 px-3 text-left text-gray-500 font-bold">Thuật toán</th>
                      <th className="py-2 px-3 text-right text-gray-500 font-bold">Tổng bước</th>
                      <th className="py-2 px-3 text-right text-gray-500 font-bold">So sánh</th>
                      <th className="py-2 px-3 text-right text-gray-500 font-bold">Hoán đổi</th>
                      <th className="py-2 px-3 text-right text-gray-500 font-bold">Thời gian</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((r, i) => (
                      <tr key={r.algorithm} className={`border-b border-gray-700/20 ${i === 0 ? 'bg-emerald-500/5' : ''}`}>
                        <td className="py-2.5 px-3">
                          {i === 0 ? (
                            <span className="text-lg text-amber-400"><IonIcon name="trophy" /></span>
                          ) : (
                            <span className="text-gray-500 font-bold">{i + 1}</span>
                          )}
                        </td>
                        <td className={`py-2.5 px-3 font-bold ${getTextColor(i)}`}>{r.name}</td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-white">{r.totalSteps}</td>
                        <td className="py-2.5 px-3 text-right font-mono text-violet-400">{r.comparisons}</td>
                        <td className="py-2.5 px-3 text-right font-mono text-rose-400">{r.swaps}</td>
                        <td className="py-2.5 px-3 text-right font-mono text-cyan-400">{r.timeMs}ms</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bar Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Total Steps Chart */}
              <div className="p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <span className="text-sm"><IonIcon name="footsteps-outline" /></span>
                  Tổng số bước
                </h4>
                <div className="space-y-2">
                  {results.map((r, i) => (
                    <div key={r.algorithm}>
                      <div className="flex justify-between text-[10px] mb-0.5">
                        <span className={`font-bold ${getTextColor(i)}`}>{r.name}</span>
                        <span className="text-gray-400 font-mono">{r.totalSteps}</span>
                      </div>
                      <div className="h-4 bg-gray-800 rounded-full overflow-hidden">
                        <div className={`h-full ${getColor(i)} rounded-full transition-all duration-500`}
                          style={{ width: `${(r.totalSteps / maxSteps) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Comparisons Chart */}
              <div className="p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <span className="text-sm"><IonIcon name="search-outline" /></span>
                  Số phép so sánh
                </h4>
                <div className="space-y-2">
                  {results.map((r, i) => (
                    <div key={r.algorithm}>
                      <div className="flex justify-between text-[10px] mb-0.5">
                        <span className={`font-bold ${getTextColor(i)}`}>{r.name}</span>
                        <span className="text-gray-400 font-mono">{r.comparisons}</span>
                      </div>
                      <div className="h-4 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-violet-500 rounded-full transition-all duration-500"
                          style={{ width: `${(r.comparisons / maxComparisons) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Swaps Chart */}
              <div className="p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <span className="text-sm"><IonIcon name="swap-horizontal-outline" /></span>
                  Số phép hoán đổi
                </h4>
                <div className="space-y-2">
                  {results.map((r, i) => (
                    <div key={r.algorithm}>
                      <div className="flex justify-between text-[10px] mb-0.5">
                        <span className={`font-bold ${getTextColor(i)}`}>{r.name}</span>
                        <span className="text-gray-400 font-mono">{r.swaps}</span>
                      </div>
                      <div className="h-4 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-rose-500 rounded-full transition-all duration-500"
                          style={{ width: `${(r.swaps / maxSwaps) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="p-4 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-xl border border-emerald-500/30">
              <h3 className="text-sm font-bold text-emerald-400 mb-2 flex items-center gap-2">
                <span className="text-lg"><IonIcon name="bulb" /></span>
                Nhận xét
              </h3>
              <div className="text-xs text-gray-300 space-y-1 leading-relaxed">
                <p>
                  Với mảng <strong>{arrayTypes[arrayType].label.toLowerCase()}</strong> gồm <strong>{size} phần tử</strong>:
                </p>
                <p>
                  <span className="text-emerald-400 font-bold">{results[0]?.name}</span> là thuật toán hiệu quả nhất với chỉ <strong>{results[0]?.totalSteps} bước</strong>,
                  trong khi <span className="text-rose-400 font-bold">{results[results.length - 1]?.name}</span> cần tới <strong>{results[results.length - 1]?.totalSteps} bước</strong>.
                </p>
                <p>
                  Tỷ lệ chênh lệch: <strong>{results.length > 1 ? Math.round(((results[results.length - 1]?.totalSteps || 0) / (results[0]?.totalSteps || 1)) * 100) / 100 : 1}x</strong> (thuật toán chậm nhất so với nhanh nhất).
                </p>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
