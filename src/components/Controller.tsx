'use client';

import { EngineStatus } from '@/hooks/useSortingEngine';
import IonIcon from './IonIcon';

interface ControllerProps {
  status: EngineStatus;
  speed: number;
  stepCount: number;
  onPlay: () => void;
  onPause: () => void;
  onStep: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
}

const speeds = [0.25, 0.5, 1, 2, 4];

export default function Controller({
  status,
  speed,
  stepCount,
  onPlay,
  onPause,
  onStep,
  onReset,
  onSpeedChange,
}: ControllerProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 p-4 bg-gray-800/60 rounded-xl border border-gray-700/50 backdrop-blur-sm">
      {/* Play/Pause */}
      <button
        onClick={status === 'playing' ? onPause : onPlay}
        disabled={status === 'done'}
        className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all
          disabled:opacity-40 disabled:cursor-not-allowed
          bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-violet-500/25"
      >
        {status === 'playing' ? (
          <>
            <span className="text-base"><IonIcon name="pause" /></span>
            Tạm dừng
          </>
        ) : (
          <>
            <span className="text-base"><IonIcon name="play" /></span>
            {status === 'idle' ? 'Chạy' : status === 'done' ? 'Hoàn tất' : 'Tiếp tục'}
          </>
        )}
      </button>

      {/* Step */}
      <button
        onClick={onStep}
        disabled={status === 'done'}
        className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm transition-all
          disabled:opacity-40 disabled:cursor-not-allowed
          bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600"
      >
        <span className="text-base"><IonIcon name="play-skip-forward" /></span>
        Bước tiếp
      </button>

      {/* Reset */}
      <button
        onClick={onReset}
        className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm transition-all
          bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600"
      >
        <span className="text-base"><IonIcon name="refresh" /></span>
        Đặt lại
      </button>

      {/* Divider */}
      <div className="w-px h-8 bg-gray-600 mx-1" />

      {/* Speed Control */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400 font-medium">Tốc độ:</span>
        <div className="flex gap-1">
          {speeds.map((s) => (
            <button
              key={s}
              onClick={() => onSpeedChange(s)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-bold transition-all ${
                speed === s
                  ? 'bg-violet-600 text-white shadow-md shadow-violet-500/30'
                  : 'bg-gray-700 text-gray-400 hover:bg-gray-600 hover:text-gray-200'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="w-px h-8 bg-gray-600 mx-1" />

      {/* Step Counter */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400">Bước:</span>
        <span className="text-sm font-bold text-emerald-400 tabular-nums">{stepCount}</span>
      </div>

      {/* Status Indicator */}
      <div className="flex items-center gap-2 ml-auto">
        <div
          className={`w-2.5 h-2.5 rounded-full ${
            status === 'playing'
              ? 'bg-green-400 animate-pulse'
              : status === 'paused'
              ? 'bg-yellow-400'
              : status === 'done'
              ? 'bg-emerald-400'
              : 'bg-gray-500'
          }`}
        />
        <span className="text-xs text-gray-400 capitalize">
          {status === 'idle' ? 'Sẵn sàng' : status === 'playing' ? 'Đang chạy' : status === 'paused' ? 'Tạm dừng' : 'Hoàn tất'}
        </span>
      </div>
    </div>
  );
}
