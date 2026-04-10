'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { SortStep } from '@/utils/algorithmEngine';
import IonIcon from './IonIcon';

interface StepDescriptionProps {
  currentStep: SortStep | null;
  stepCount: number;
}

function getPhaseIcon(phase?: string): string {
  switch (phase) {
    case 'comparing':
    case 'merge-compare':
      return 'search-outline';
    case 'swapping':
      return 'swap-horizontal-outline';
    case 'pivot-select':
      return 'pin-outline';
    case 'lifting':
      return 'arrow-up-outline';
    case 'shifting':
    case 'shifted':
      return 'arrow-forward-outline';
    case 'inserted':
      return 'checkmark-circle-outline';
    case 'splitting':
      return 'cut-outline';
    case 'merging':
    case 'merge-place':
    case 'merge-remaining':
      return 'git-merge-outline';
    case 'merge-done':
      return 'checkmark-circle-outline';
    case 'new-min':
      return 'star-outline';
    case 'pivot-placed':
      return 'location-outline';
    case 'done':
      return 'trophy-outline';
    default:
      return 'bulb-outline';
  }
}

function getPhaseColor(phase?: string): string {
  switch (phase) {
    case 'comparing':
    case 'merge-compare':
      return 'border-violet-500/50 bg-violet-500/10';
    case 'swapping':
      return 'border-rose-500/50 bg-rose-500/10';
    case 'done':
      return 'border-emerald-500/50 bg-emerald-500/10';
    case 'pivot-select':
    case 'pivot-placed':
      return 'border-amber-500/50 bg-amber-500/10';
    case 'lifting':
    case 'inserted':
      return 'border-yellow-500/50 bg-yellow-500/10';
    case 'new-min':
      return 'border-pink-500/50 bg-pink-500/10';
    case 'splitting':
    case 'merging':
      return 'border-indigo-500/50 bg-indigo-500/10';
    default:
      return 'border-gray-600/50 bg-gray-700/30';
  }
}

export default function StepDescription({ currentStep, stepCount }: StepDescriptionProps) {
  return (
    <div className="min-h-[80px]">
      <AnimatePresence mode="wait">
        {currentStep ? (
          <motion.div
            key={stepCount}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`p-4 rounded-xl border ${getPhaseColor(currentStep.phase)}`}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl"><IonIcon name={getPhaseIcon(currentStep.phase)} /></span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Bước {stepCount}
                  </span>
                  {currentStep.phase && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-700/50 text-gray-400 font-medium">
                      {currentStep.phase}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-200 font-medium leading-relaxed">
                  {currentStep.description}
                </p>
              </div>
            </div>

            {/* Array state preview */}
            <div className="mt-3 flex flex-wrap gap-1">
              {currentStep.array.map((val, idx) => {
                const isActive = currentStep.active.length === 2 &&
                  (currentStep.active[0] === idx || currentStep.active[1] === idx);
                const isSorted = currentStep.sorted.includes(idx);
                const isPivot = currentStep.pivot === idx;

                return (
                  <span
                    key={idx}
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-md text-xs font-bold transition-all ${
                      isSorted
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : isPivot
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : isActive
                        ? currentStep.swapping
                          ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                          : 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                        : 'bg-gray-700/30 text-gray-400 border border-gray-600/20'
                    }`}
                  >
                    {val}
                  </span>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-4 rounded-xl border border-gray-700/30 bg-gray-800/30 text-center"
          >
            <p className="text-sm text-gray-500">
              Nhấn <span className="font-bold text-gray-400">Chạy</span> hoặc{' '}
              <span className="font-bold text-gray-400">Bước tiếp</span> để bắt đầu
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
