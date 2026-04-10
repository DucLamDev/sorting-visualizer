'use client';

import { useState } from 'react';
import { useSortingEngine } from '@/hooks/useSortingEngine';
import BarVisualizer from '@/components/BarVisualizer';
import AbstractVisualizer from '@/components/AbstractVisualizer';
import Controller from '@/components/Controller';
import AlgorithmSelector from '@/components/AlgorithmSelector';
import StepDescription from '@/components/StepDescription';
import ColorLegend from '@/components/ColorLegend';
import ArrayInput from '@/components/ArrayInput';
import Navbar from '@/components/Navbar';
import SortingSummary from '@/components/SortingSummary';
import IonIcon from '@/components/IonIcon';

const DEFAULT_ARRAY = [38, 27, 43, 3, 9, 82, 10];

type ViewMode = 'basic' | 'advanced';

export default function Home() {
  const [viewMode, setViewMode] = useState<ViewMode>('advanced');

  const {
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
  } = useSortingEngine(DEFAULT_ARRAY);

  const maxValue = Math.max(...(currentStep?.array || array));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-5">
        {/* Top bar: Algorithm Selector + View Mode */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <section className="flex-1">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span className="text-sm"><IonIcon name="flask-outline" /></span>
              Chọn thuật toán
            </h2>
            <AlgorithmSelector selected={algorithm} onChange={changeAlgorithm} />
          </section>

          <div className="flex items-center gap-1 p-1 bg-gray-800/60 rounded-lg border border-gray-700/50 self-start sm:self-end">
            <button
              onClick={() => setViewMode('basic')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                viewMode === 'basic'
                  ? 'bg-violet-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <span className="text-sm"><IonIcon name="bar-chart-outline" /></span>
              Cột cơ bản
            </button>
            <button
              onClick={() => setViewMode('advanced')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                viewMode === 'advanced'
                  ? 'bg-violet-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <span className="text-sm"><IonIcon name="color-palette-outline" /></span>
              Trừu tượng
            </button>
          </div>
        </div>

        <ArrayInput onArrayChange={changeArray} currentArray={array} />

        {/* Visualization Area */}
        <section>
          {viewMode === 'basic' ? (
            <BarVisualizer array={array} currentStep={currentStep} maxValue={maxValue} />
          ) : (
            <AbstractVisualizer
              array={array}
              currentStep={currentStep}
              maxValue={maxValue}
              algorithm={algorithm}
            />
          )}
        </section>

        <ColorLegend />

        <Controller
          status={status}
          speed={speed}
          stepCount={stepCount}
          onPlay={play}
          onPause={pause}
          onStep={step}
          onReset={() => reset(array)}
          onSpeedChange={setSpeed}
        />

        <StepDescription currentStep={currentStep} stepCount={stepCount} />

        {/* Sorting Summary - shows after completion */}
        <SortingSummary
          algorithm={algorithm}
          history={history}
          originalArray={array}
          visible={status === 'done'}
        />
      </main>

      <footer className="border-t border-gray-800/50 mt-8">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-xs text-gray-600">
          Phần mềm mô phỏng thuật toán sắp xếp — Hỗ trợ dạy học Tin học THPT
        </div>
      </footer>
    </div>
  );
}
