'use client';

import { motion } from 'framer-motion';
import { AlgorithmKey, algorithms } from '@/utils/algorithmEngine';
import IonIcon from './IonIcon';

interface AlgorithmSelectorProps {
  selected: AlgorithmKey;
  onChange: (algo: AlgorithmKey) => void;
}

const algoInfo: Record<AlgorithmKey, { icon: string; complexity: string; color: string }> = {
  bubble: { icon: 'water-outline', complexity: 'O(n²)', color: 'from-cyan-500 to-blue-500' },
  selection: { icon: 'hand-left-outline', complexity: 'O(n²)', color: 'from-pink-500 to-rose-500' },
  insertion: { icon: 'arrow-down-circle-outline', complexity: 'O(n²)', color: 'from-yellow-500 to-orange-500' },
  quick: { icon: 'flash-outline', complexity: 'O(n log n)', color: 'from-amber-500 to-red-500' },
  merge: { icon: 'git-merge-outline', complexity: 'O(n log n)', color: 'from-indigo-500 to-purple-500' },
};

export default function AlgorithmSelector({ selected, onChange }: AlgorithmSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {(Object.keys(algorithms) as AlgorithmKey[]).map((key) => {
        const algo = algorithms[key];
        const info = algoInfo[key];
        const isSelected = selected === key;

        return (
          <motion.button
            key={key}
            onClick={() => onChange(key)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`relative px-4 py-3 rounded-xl text-left transition-all border ${
              isSelected
                ? 'border-transparent shadow-lg'
                : 'border-gray-700/50 bg-gray-800/40 hover:bg-gray-800/70 hover:border-gray-600/50'
            }`}
          >
            {isSelected && (
              <motion.div
                layoutId="algo-bg"
                className={`absolute inset-0 rounded-xl bg-gradient-to-r ${info.color} opacity-20`}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <div className="relative z-10">
              <div className="flex items-center gap-2">
                <span className="text-lg"><IonIcon name={info.icon} /></span>
                <span className={`text-sm font-bold ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                  {algo.name}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] text-gray-500">{algo.description}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${
                  isSelected ? 'bg-white/10 text-white/80' : 'bg-gray-700/50 text-gray-500'
                }`}>
                  {info.complexity}
                </span>
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
