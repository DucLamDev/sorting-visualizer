'use client';

import { useState } from 'react';
import IonIcon from './IonIcon';

interface ArrayInputProps {
  onArrayChange: (arr: number[]) => void;
  currentArray: number[];
}

function generateRandomArray(size: number, max: number): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * max) + 1);
}

export default function ArrayInput({ onArrayChange, currentArray }: ArrayInputProps) {
  const [inputValue, setInputValue] = useState(currentArray.join(', '));
  const [size, setSize] = useState(currentArray.length);

  const handleCustomArray = () => {
    const arr = inputValue
      .split(/[,\s]+/)
      .map(Number)
      .filter((n) => !isNaN(n) && n > 0);
    if (arr.length >= 2) {
      onArrayChange(arr);
    }
  };

  const handleRandom = () => {
    const arr = generateRandomArray(size, 99);
    setInputValue(arr.join(', '));
    onArrayChange(arr);
  };

  const presets = [
    { label: 'Gần sắp xếp', arr: [2, 3, 5, 1, 8, 7, 9, 10, 12, 11] },
    { label: 'Ngược', arr: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1] },
    { label: 'Ít phần tử', arr: [5, 3, 8, 1, 4] },
    { label: '15 phần tử', arr: [38, 27, 43, 3, 9, 82, 10, 45, 17, 29, 56, 8, 33, 21, 64] },
    { label: '25 phần tử', arr: [15,42,8,23,4,67,31,19,55,3,72,11,48,36,60,27,5,88,14,51,9,33,76,22,45] },
    { label: '50 phần tử', arr: Array.from({length:50},(_,i)=>50-i) },
  ];

  return (
    <div className="space-y-3 p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
      <div className="flex items-center gap-2">
        <span className="text-sm text-violet-400"><IonIcon name="grid-outline" /></span>
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Mảng đầu vào</span>
        <span className="text-[10px] text-gray-600 ml-auto">{currentArray.length} phần tử</span>
      </div>

      {/* Custom input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="VD: 5, 3, 8, 1, 4"
          className="flex-1 px-3 py-2 bg-gray-900/60 border border-gray-700/50 rounded-lg text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30"
        />
        <button
          onClick={handleCustomArray}
          className="flex items-center gap-1.5 px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold rounded-lg transition-all"
        >
          <span className="text-sm"><IonIcon name="checkmark-outline" /></span>
          Áp dụng
        </button>
      </div>

      {/* Random generator */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500">Kích thước:</span>
        <input
          type="range"
          min="3"
          max="50"
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          className="flex-1 h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-violet-500"
        />
        <span className="text-xs text-gray-400 font-bold w-6 text-right">{size}</span>
        <button
          onClick={handleRandom}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-700 hover:bg-gray-600 text-gray-300 text-xs font-semibold rounded-lg transition-all border border-gray-600"
        >
          <span className="text-sm"><IonIcon name="dice-outline" /></span>
          Ngẫu nhiên
        </button>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-1.5">
        {presets.map((preset) => (
          <button
            key={preset.label}
            onClick={() => {
              setInputValue(preset.arr.join(', '));
              onArrayChange(preset.arr);
            }}
            className="px-2.5 py-1 bg-gray-700/50 hover:bg-gray-600/50 text-gray-400 hover:text-gray-200 text-[11px] font-medium rounded-md transition-all border border-gray-700/30"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}
