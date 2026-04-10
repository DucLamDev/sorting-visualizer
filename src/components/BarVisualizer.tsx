'use client';

import { motion } from 'framer-motion';
import { SortStep } from '@/utils/algorithmEngine';

interface BarVisualizerProps {
  array: number[];
  currentStep: SortStep | null;
  maxValue: number;
}

function isActive(step: SortStep, index: number): boolean {
  return step.active.length === 2 && (step.active[0] === index || step.active[1] === index);
}

function getBarColor(index: number, step: SortStep | null): string {
  if (!step) return 'bg-sky-500';

  if (step.sorted.includes(index)) return 'bg-emerald-500';
  if (step.pivot === index) return 'bg-amber-500';
  if (step.minIndex === index) return 'bg-pink-500';

  if (isActive(step, index)) {
    if (step.swapping) return 'bg-rose-500';
    if (step.comparing) return 'bg-violet-500';
    return 'bg-cyan-400';
  }

  if (step.lifted === index) return 'bg-yellow-400';

  return 'bg-sky-500';
}

function getBarShadow(index: number, step: SortStep | null): string {
  if (!step) return '';
  if (step.active.length === 2 && (step.active[0] === index || step.active[1] === index)) {
    if (step.swapping) return '0 0 20px rgba(244,63,94,0.6)';
    if (step.comparing) return '0 0 20px rgba(139,92,246,0.6)';
  }
  if (step.pivot === index) return '0 0 20px rgba(245,158,11,0.6)';
  if (step.sorted.includes(index)) return '0 0 12px rgba(16,185,129,0.4)';
  return '';
}

export default function BarVisualizer({ array, currentStep, maxValue }: BarVisualizerProps) {
  const displayArray = currentStep?.array || array;
  const n = displayArray.length;
  const showValueLabel = n <= 30;
  const showIndexLabel = n <= 20;
  const gap = n > 30 ? 'gap-px' : n > 15 ? 'gap-0.5' : 'gap-1';
  const fontSize = n > 30 ? 'text-[7px]' : n > 20 ? 'text-[8px]' : 'text-xs';

  return (
    <div className={`flex items-end justify-center ${gap} h-[400px] px-2 py-6 bg-gray-900/50 rounded-2xl border border-gray-700/50 backdrop-blur-sm`}>
      {displayArray.map((value, index) => {
        const heightPercent = (value / maxValue) * 100;
        const colorClass = getBarColor(index, currentStep);
        const shadow = getBarShadow(index, currentStep);
        const isLifted = currentStep?.lifted === index;

        return (
          <motion.div
            key={index}
            className="relative flex flex-col items-center"
            style={{ width: `${Math.max(100 / n - (n > 30 ? 0.2 : 0.5), 1)}%`, minWidth: n > 40 ? '4px' : n > 25 ? '8px' : undefined }}
          >
            {showValueLabel && (
              <motion.span
                className={`${fontSize} font-bold text-gray-300 mb-0.5 truncate`}
                animate={{
                  scale: currentStep && isActive(currentStep, index) ? 1.2 : 1,
                  color: currentStep && isActive(currentStep, index) ? '#fff' : '#d1d5db',
                }}
                transition={{ duration: 0.2 }}
              >
                {value}
              </motion.span>
            )}

            <motion.div
              className={`w-full ${n > 30 ? 'rounded-t-sm' : 'rounded-t-lg'} ${colorClass} relative`}
              animate={{
                height: `${heightPercent}%`,
                y: isLifted ? -30 : 0,
                scale: currentStep && isActive(currentStep, index) ? (n > 25 ? 1.02 : 1.05) : 1,
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 25,
                duration: 0.3,
              }}
              style={{
                minHeight: n > 30 ? '3px' : '8px',
                boxShadow: shadow,
                maxHeight: '340px',
              }}
            />

            {showIndexLabel && (
              <span className="text-[8px] text-gray-600 mt-0.5">{index}</span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
