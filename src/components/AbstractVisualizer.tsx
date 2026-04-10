'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { SortStep, AlgorithmKey } from '@/utils/algorithmEngine';

interface AbstractVisualizerProps {
  array: number[];
  currentStep: SortStep | null;
  maxValue: number;
  algorithm: AlgorithmKey;
}

function isActive(step: SortStep, index: number): boolean {
  return step.active.length === 2 && (step.active[0] === index || step.active[1] === index);
}

function getElementColor(index: number, step: SortStep | null, algorithm: AlgorithmKey): string {
  if (!step) return '#38bdf8';
  if (step.sorted.includes(index)) return '#34d399';
  if (step.pivot === index) return '#fbbf24';
  if (step.minIndex === index) return '#f472b6';
  if (isActive(step, index)) {
    if (step.swapping) return '#f43f5e';
    if (step.comparing) return '#a78bfa';
    return '#22d3ee';
  }
  if (step.lifted === index) return '#facc15';
  return '#38bdf8';
}

// ==================== BUBBLE SORT VISUALIZATION ====================
function BubbleViz({ array, currentStep, maxValue }: Omit<AbstractVisualizerProps, 'algorithm'>) {
  const displayArray = currentStep?.array || array;

  return (
    <div className="relative h-[400px] flex items-end justify-center gap-2 px-4">
      {displayArray.map((value, index) => {
        const size = Math.max(30, (value / maxValue) * 80);
        const color = getElementColor(index, currentStep, 'bubble');
        const isSwapping = currentStep?.swapping && isActive(currentStep, index);
        const isComparing = currentStep?.comparing && isActive(currentStep, index);
        const isSorted = currentStep?.sorted.includes(index);

        // Bubbles float up - larger values go higher
        const yPos = isSorted ? 0 : (maxValue - value) / maxValue * 300;

        return (
          <motion.div
            key={index}
            className="flex flex-col items-center"
            style={{ width: `${Math.max(100 / displayArray.length - 1, 3)}%` }}
          >
            <motion.div
              className="rounded-full flex items-center justify-center font-bold text-white relative"
              animate={{
                width: size,
                height: size,
                y: isSwapping ? -20 : 0,
                scale: isComparing ? 1.15 : isSwapping ? 1.2 : 1,
                backgroundColor: color,
              }}
              transition={{
                type: 'spring',
                stiffness: 200,
                damping: 20,
              }}
              style={{
                boxShadow: isSwapping
                  ? `0 0 30px ${color}80`
                  : isComparing
                  ? `0 0 20px ${color}60`
                  : `0 4px 15px ${color}30`,
                fontSize: Math.max(10, size / 4),
              }}
            >
              {value}
              {/* Bubble shine effect */}
              <div
                className="absolute top-1 left-1/4 w-1/4 h-1/4 rounded-full bg-white/30"
                style={{ filter: 'blur(1px)' }}
              />
            </motion.div>
            <span className="text-[10px] text-gray-500 mt-1">{index}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

// ==================== SELECTION SORT VISUALIZATION ====================
function SelectionViz({ array, currentStep, maxValue }: Omit<AbstractVisualizerProps, 'algorithm'>) {
  const displayArray = currentStep?.array || array;

  return (
    <div className="relative h-[400px] flex flex-col items-center justify-end px-4">
      {/* Min pointer indicator */}
      {currentStep?.minIndex !== undefined && currentStep?.minIndex !== null && (
        <motion.div
          className="absolute top-4 px-3 py-1.5 bg-pink-500/20 border border-pink-500/50 rounded-lg text-pink-400 text-xs font-bold"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          key={currentStep.minIndex}
        >
          Min = {displayArray[currentStep.minIndex]} (vị trí {currentStep.minIndex})
        </motion.div>
      )}

      <div className="flex items-end justify-center gap-2 w-full">
        {displayArray.map((value, index) => {
          const heightPercent = (value / maxValue) * 100;
          const color = getElementColor(index, currentStep, 'selection');
          const isMin = currentStep?.minIndex === index;
          const isCurrent = currentStep && isActive(currentStep, index);

          return (
            <motion.div
              key={index}
              className="flex flex-col items-center"
              style={{ width: `${Math.max(100 / displayArray.length - 1, 3)}%` }}
            >
              <motion.span
                className="text-xs font-bold mb-1"
                animate={{ color: isMin ? '#f472b6' : isCurrent ? '#a78bfa' : '#9ca3af' }}
              >
                {value}
              </motion.span>

              <motion.div
                className="w-full rounded-t-lg relative overflow-hidden"
                animate={{
                  height: `${Math.max(heightPercent * 3, 8)}px`,
                  backgroundColor: color,
                  scale: isMin ? 1.1 : isCurrent ? 1.05 : 1,
                }}
                transition={{ type: 'spring', stiffness: 250, damping: 22 }}
                style={{
                  maxHeight: '320px',
                  boxShadow: isMin ? '0 0 20px rgba(244,114,182,0.5)' : 'none',
                }}
              >
                {/* Scanning pointer */}
                {isMin && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-pink-500/40 to-transparent"
                    animate={{ opacity: [0.3, 0.8, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  />
                )}
              </motion.div>

              {/* Arrow pointer for min */}
              {isMin && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-pink-400 text-lg mt-0.5"
                >
                  ▲
                </motion.div>
              )}

              <span className="text-[10px] text-gray-500 mt-0.5">{index}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ==================== INSERTION SORT VISUALIZATION ====================
function InsertionViz({ array, currentStep, maxValue }: Omit<AbstractVisualizerProps, 'algorithm'>) {
  const displayArray = currentStep?.array || array;

  return (
    <div className="relative h-[400px] flex items-end justify-center gap-2 px-4">
      {/* Lifted element indicator */}
      {currentStep?.liftedValue !== null && currentStep?.liftedValue !== undefined && (
        <motion.div
          className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-yellow-500/20 border border-yellow-500/50 rounded-xl"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-yellow-400 text-sm font-bold">
            Đang chèn: {currentStep.liftedValue}
          </span>
        </motion.div>
      )}

      {displayArray.map((value, index) => {
        const heightPercent = (value / maxValue) * 100;
        const color = getElementColor(index, currentStep, 'insertion');
        const isLifted = currentStep?.lifted === index;
        const isShifting = currentStep?.phase === 'shifting' && currentStep && isActive(currentStep, index);
        const isSorted = currentStep?.sorted.includes(index);

        return (
          <motion.div
            key={index}
            className="flex flex-col items-center"
            style={{ width: `${Math.max(100 / displayArray.length - 1, 3)}%` }}
          >
            <motion.span
              className="text-xs font-bold mb-1"
              animate={{ color: isLifted ? '#facc15' : '#9ca3af' }}
            >
              {value}
            </motion.span>

            <motion.div
              className="w-full rounded-t-lg relative"
              animate={{
                height: `${Math.max(heightPercent * 3, 8)}px`,
                backgroundColor: color,
                y: isLifted ? -40 : 0,
                x: isShifting ? 15 : 0,
                scale: isLifted ? 1.15 : 1,
                opacity: isLifted ? 0.9 : 1,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              style={{
                maxHeight: '300px',
                boxShadow: isLifted
                  ? '0 10px 30px rgba(250,204,21,0.4)'
                  : isSorted
                  ? '0 2px 10px rgba(52,211,153,0.3)'
                  : 'none',
              }}
            >
              {/* Sorted indicator */}
              {isSorted && !isLifted && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-400/60 rounded-b" />
              )}
            </motion.div>

            <span className="text-[10px] text-gray-500 mt-1">{index}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

// ==================== QUICK SORT VISUALIZATION ====================
function QuickSortViz({ array, currentStep, maxValue }: Omit<AbstractVisualizerProps, 'algorithm'>) {
  const displayArray = currentStep?.array || array;
  const pLeft = currentStep?.partitionLeft ?? 0;
  const pRight = currentStep?.partitionRight ?? displayArray.length - 1;

  return (
    <div className="relative h-[400px] flex flex-col items-center justify-end px-4">
      {/* Pivot indicator */}
      {currentStep?.pivot !== null && currentStep?.pivot !== undefined && (
        <motion.div
          className="absolute top-4 px-4 py-2 bg-amber-500/20 border border-amber-500/50 rounded-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span className="text-amber-400 text-sm font-bold">
            Pivot = {displayArray[currentStep.pivot]} (vị trí {currentStep.pivot})
          </span>
        </motion.div>
      )}

      {/* Partition zones */}
      <div className="flex items-end justify-center gap-1 w-full relative">
        {/* Left partition background */}
        {currentStep?.phase && currentStep.phase !== 'done' && (
          <>
            <motion.div
              className="absolute bottom-0 bg-blue-500/5 border-b-2 border-blue-500/30 rounded-t"
              animate={{
                left: `${(pLeft / displayArray.length) * 100}%`,
                width: `${((currentStep.pivot ?? pRight) - pLeft) / displayArray.length * 100}%`,
                height: '100%',
              }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="absolute bottom-0 bg-red-500/5 border-b-2 border-red-500/30 rounded-t"
              animate={{
                left: `${((currentStep.pivot ?? pLeft) + 1) / displayArray.length * 100}%`,
                width: `${(pRight - (currentStep.pivot ?? pLeft)) / displayArray.length * 100}%`,
                height: '100%',
              }}
              transition={{ duration: 0.3 }}
            />
          </>
        )}

        {displayArray.map((value, index) => {
          const heightPercent = (value / maxValue) * 100;
          const color = getElementColor(index, currentStep, 'quick');
          const isPivot = currentStep?.pivot === index;
          const isCurrent = currentStep && isActive(currentStep, index);

          return (
            <motion.div
              key={index}
              className="flex flex-col items-center z-10"
              style={{ width: `${Math.max(100 / displayArray.length - 1, 3)}%` }}
            >
              <motion.span
                className="text-xs font-bold mb-1"
                animate={{
                  color: isPivot ? '#fbbf24' : isCurrent ? '#a78bfa' : '#9ca3af',
                  scale: isPivot ? 1.2 : 1,
                }}
              >
                {value}
              </motion.span>

              <motion.div
                className="w-full rounded-t-lg relative"
                animate={{
                  height: `${Math.max(heightPercent * 3, 8)}px`,
                  backgroundColor: color,
                  scale: isPivot ? 1.1 : isCurrent ? 1.05 : 1,
                }}
                transition={{ type: 'spring', stiffness: 250, damping: 22 }}
                style={{
                  maxHeight: '300px',
                  boxShadow: isPivot
                    ? '0 0 25px rgba(251,191,36,0.5)'
                    : 'none',
                }}
              >
                {isPivot && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-amber-500/30 to-transparent rounded-t-lg"
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  />
                )}
              </motion.div>

              {isPivot && (
                <span className="text-amber-400 text-[10px] font-bold mt-0.5">PIVOT</span>
              )}
              <span className="text-[10px] text-gray-500 mt-0.5">{index}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ==================== MERGE SORT VISUALIZATION ====================
function MergeSortViz({ array, currentStep, maxValue }: Omit<AbstractVisualizerProps, 'algorithm'>) {
  const displayArray = currentStep?.array || array;

  return (
    <div className="relative h-[400px] flex flex-col items-center justify-end px-4">
      {/* Merge info */}
      {currentStep?.phase && (currentStep.phase === 'splitting' || currentStep.phase === 'merging') && (
        <motion.div
          className="absolute top-4 px-4 py-2 bg-indigo-500/20 border border-indigo-500/50 rounded-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span className="text-indigo-400 text-sm font-bold">
            {currentStep.phase === 'splitting' ? '✂️ Chia mảng' : '🔗 Gộp mảng'}
          </span>
        </motion.div>
      )}

      {/* Subarrays visualization */}
      {currentStep?.subarrays && currentStep.subarrays.length > 0 && (
        <div className="flex gap-4 mb-4">
          {currentStep.subarrays.map((sub, i) => (
            <motion.div
              key={i}
              className="flex gap-1 px-3 py-2 rounded-lg border"
              style={{
                borderColor: i === 0 ? 'rgba(96,165,250,0.5)' : 'rgba(248,113,113,0.5)',
                backgroundColor: i === 0 ? 'rgba(96,165,250,0.1)' : 'rgba(248,113,113,0.1)',
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {sub.arr.map((val, j) => (
                <span
                  key={j}
                  className="text-xs font-bold px-1.5 py-0.5 rounded"
                  style={{
                    color: i === 0 ? '#60a5fa' : '#f87171',
                    backgroundColor: i === 0 ? 'rgba(96,165,250,0.15)' : 'rgba(248,113,113,0.15)',
                  }}
                >
                  {val}
                </span>
              ))}
            </motion.div>
          ))}
        </div>
      )}

      <div className="flex items-end justify-center gap-1 w-full">
        {displayArray.map((value, index) => {
          const heightPercent = (value / maxValue) * 100;
          const color = getElementColor(index, currentStep, 'merge');
          const isCurrent = currentStep && isActive(currentStep, index);
          const isMerging = currentStep?.phase?.startsWith('merge');

          // Determine partition side
          const mid = currentStep?.pivot;
          const isLeftPart = mid !== null && mid !== undefined && index <= mid;

          return (
            <motion.div
              key={index}
              className="flex flex-col items-center"
              style={{ width: `${Math.max(100 / displayArray.length - 1, 3)}%` }}
            >
              <motion.span
                className="text-xs font-bold mb-1"
                animate={{ color: isCurrent ? '#a78bfa' : '#9ca3af' }}
              >
                {value}
              </motion.span>

              <motion.div
                className="w-full rounded-t-lg"
                animate={{
                  height: `${Math.max(heightPercent * 3, 8)}px`,
                  backgroundColor: color,
                  scale: isCurrent ? 1.08 : 1,
                  x: isMerging && mid !== null && mid !== undefined
                    ? isLeftPart ? -3 : 3
                    : 0,
                }}
                transition={{ type: 'spring', stiffness: 250, damping: 22 }}
                style={{ maxHeight: '280px' }}
              />

              <span className="text-[10px] text-gray-500 mt-1">{index}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ==================== MAIN COMPONENT ====================
export default function AbstractVisualizer({ array, currentStep, maxValue, algorithm }: AbstractVisualizerProps) {
  const props = { array, currentStep, maxValue };

  return (
    <div className="bg-gray-900/50 rounded-2xl border border-gray-700/50 backdrop-blur-sm p-4">
      <AnimatePresence mode="wait">
        {algorithm === 'bubble' && <BubbleViz key="bubble" {...props} />}
        {algorithm === 'selection' && <SelectionViz key="selection" {...props} />}
        {algorithm === 'insertion' && <InsertionViz key="insertion" {...props} />}
        {algorithm === 'quick' && <QuickSortViz key="quick" {...props} />}
        {algorithm === 'merge' && <MergeSortViz key="merge" {...props} />}
      </AnimatePresence>
    </div>
  );
}
