'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { SortStep, AlgorithmKey } from '@/utils/algorithmEngine';
import IonIcon from './IonIcon';

interface SortingSummaryProps {
  algorithm: AlgorithmKey;
  history: SortStep[];
  originalArray: number[];
  visible: boolean;
}

const algoDetails: Record<AlgorithmKey, {
  name: string;
  principle: string;
  bestCase: string;
  avgCase: string;
  worstCase: string;
  space: string;
  stable: boolean;
  inPlace: boolean;
  description: string[];
}> = {
  bubble: {
    name: 'Bubble Sort',
    principle: 'So sánh từng cặp phần tử liền kề, hoán đổi nếu sai thứ tự. Phần tử lớn nhất "nổi" lên cuối mảng sau mỗi lượt.',
    bestCase: 'O(n)',
    avgCase: 'O(n²)',
    worstCase: 'O(n²)',
    space: 'O(1)',
    stable: true,
    inPlace: true,
    description: [
      'Duyệt mảng nhiều lần từ đầu đến cuối',
      'Mỗi lần so sánh 2 phần tử liền kề',
      'Nếu phần tử trước > phần tử sau → hoán đổi',
      'Sau mỗi vòng, phần tử lớn nhất được đẩy về cuối',
      'Dừng khi không còn hoán đổi nào xảy ra',
    ],
  },
  selection: {
    name: 'Selection Sort',
    principle: 'Tìm phần tử nhỏ nhất trong phần chưa sắp xếp, đưa về đầu phần chưa sắp xếp.',
    bestCase: 'O(n²)',
    avgCase: 'O(n²)',
    worstCase: 'O(n²)',
    space: 'O(1)',
    stable: false,
    inPlace: true,
    description: [
      'Chia mảng thành 2 phần: đã sắp xếp (trái) và chưa sắp xếp (phải)',
      'Tìm phần tử nhỏ nhất trong phần chưa sắp xếp',
      'Hoán đổi phần tử nhỏ nhất với phần tử đầu phần chưa sắp xếp',
      'Mở rộng phần đã sắp xếp thêm 1 phần tử',
      'Lặp lại cho đến khi toàn bộ mảng được sắp xếp',
    ],
  },
  insertion: {
    name: 'Insertion Sort',
    principle: 'Lấy từng phần tử, chèn vào đúng vị trí trong phần đã sắp xếp bằng cách dịch các phần tử lớn hơn sang phải.',
    bestCase: 'O(n)',
    avgCase: 'O(n²)',
    worstCase: 'O(n²)',
    space: 'O(1)',
    stable: true,
    inPlace: true,
    description: [
      'Phần tử đầu tiên coi như đã sắp xếp',
      'Lấy phần tử tiếp theo (key), "nhấc" lên',
      'So sánh key với các phần tử bên trái',
      'Dịch các phần tử lớn hơn key sang phải',
      'Chèn key vào đúng vị trí',
    ],
  },
  quick: {
    name: 'Quick Sort',
    principle: 'Chọn pivot, phân hoạch mảng thành 2 phần (nhỏ hơn / lớn hơn pivot), đệ quy sắp xếp từng phần.',
    bestCase: 'O(n log n)',
    avgCase: 'O(n log n)',
    worstCase: 'O(n²)',
    space: 'O(log n)',
    stable: false,
    inPlace: true,
    description: [
      'Chọn một phần tử làm pivot (thường là cuối mảng)',
      'Phân hoạch: đưa phần tử < pivot sang trái, > pivot sang phải',
      'Đặt pivot vào đúng vị trí cuối cùng của nó',
      'Đệ quy sắp xếp mảng con bên trái pivot',
      'Đệ quy sắp xếp mảng con bên phải pivot',
    ],
  },
  merge: {
    name: 'Merge Sort',
    principle: 'Chia đôi mảng liên tục cho đến khi còn 1 phần tử, sau đó gộp (merge) các mảng con đã sắp xếp lại.',
    bestCase: 'O(n log n)',
    avgCase: 'O(n log n)',
    worstCase: 'O(n log n)',
    space: 'O(n)',
    stable: true,
    inPlace: false,
    description: [
      'Chia mảng thành 2 nửa bằng nhau',
      'Đệ quy chia tiếp cho đến khi mỗi phần chỉ có 1 phần tử',
      'Gộp 2 mảng con đã sắp xếp thành 1 mảng',
      'So sánh phần tử đầu của 2 mảng, chọn nhỏ hơn',
      'Lặp lại đến khi tất cả được gộp thành mảng hoàn chỉnh',
    ],
  },
};

export default function SortingSummary({ algorithm, history, originalArray, visible }: SortingSummaryProps) {
  if (!visible || history.length === 0) return null;

  const detail = algoDetails[algorithm];
  const totalSteps = history.length;
  const comparisons = history.filter((s) => s.comparing).length;
  const swaps = history.filter((s) => s.swapping).length;
  const finalArray = history[history.length - 1]?.array || [];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="space-y-4"
        >
          {/* Header */}
          <div className="p-5 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-2xl border border-emerald-500/30">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-xl">
                <IonIcon name="checkmark-circle" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-emerald-400">Sắp xếp hoàn tất!</h3>
                <p className="text-xs text-gray-400">Thuật toán: {detail.name}</p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-gray-800/50 rounded-xl text-center">
                <div className="text-lg"><IonIcon name="footsteps-outline" /></div>
                <div className="text-xl font-bold text-white">{totalSteps}</div>
                <div className="text-[10px] text-gray-500">Tổng bước</div>
              </div>
              <div className="p-3 bg-gray-800/50 rounded-xl text-center">
                <div className="text-lg text-violet-400"><IonIcon name="search-outline" /></div>
                <div className="text-xl font-bold text-violet-400">{comparisons}</div>
                <div className="text-[10px] text-gray-500">Phép so sánh</div>
              </div>
              <div className="p-3 bg-gray-800/50 rounded-xl text-center">
                <div className="text-lg text-rose-400"><IonIcon name="swap-horizontal-outline" /></div>
                <div className="text-xl font-bold text-rose-400">{swaps}</div>
                <div className="text-[10px] text-gray-500">Phép hoán đổi</div>
              </div>
              <div className="p-3 bg-gray-800/50 rounded-xl text-center">
                <div className="text-lg text-amber-400"><IonIcon name="layers-outline" /></div>
                <div className="text-xl font-bold text-amber-400">{originalArray.length}</div>
                <div className="text-[10px] text-gray-500">Phần tử</div>
              </div>
            </div>
          </div>

          {/* Array Transformation */}
          <div className="p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
            <h4 className="text-sm font-bold text-gray-300 mb-3 flex items-center gap-2">
              <span className="text-base"><IonIcon name="arrow-forward-outline" /></span>
              Quá trình biến đổi
            </h4>
            <div className="flex items-center gap-3 flex-wrap">
              <div>
                <div className="text-[10px] text-gray-500 mb-1">Mảng ban đầu</div>
                <div className="flex gap-1 flex-wrap">
                  {originalArray.map((v, i) => (
                    <span key={i} className="inline-flex items-center justify-center min-w-[28px] h-7 px-1.5 rounded bg-gray-700/50 text-xs font-bold text-gray-300 border border-gray-600/30">
                      {v}
                    </span>
                  ))}
                </div>
              </div>
              <span className="text-gray-500 text-xl"><IonIcon name="arrow-forward" /></span>
              <div>
                <div className="text-[10px] text-emerald-500 mb-1">Mảng đã sắp xếp</div>
                <div className="flex gap-1 flex-wrap">
                  {finalArray.map((v, i) => (
                    <span key={i} className="inline-flex items-center justify-center min-w-[28px] h-7 px-1.5 rounded bg-emerald-500/15 text-xs font-bold text-emerald-400 border border-emerald-500/30">
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Algorithm Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Principle & Steps */}
            <div className="p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
              <h4 className="text-sm font-bold text-gray-300 mb-2 flex items-center gap-2">
                <span className="text-base text-cyan-400"><IonIcon name="bulb-outline" /></span>
                Nguyên lý hoạt động
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed mb-3">{detail.principle}</p>
              <h4 className="text-sm font-bold text-gray-300 mb-2 flex items-center gap-2">
                <span className="text-base text-indigo-400"><IonIcon name="list-outline" /></span>
                Các bước thực hiện
              </h4>
              <ol className="space-y-1.5">
                {detail.description.map((step, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-gray-400">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-[10px] font-bold mt-0.5">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Complexity Table */}
            <div className="p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
              <h4 className="text-sm font-bold text-gray-300 mb-3 flex items-center gap-2">
                <span className="text-base text-amber-400"><IonIcon name="speedometer-outline" /></span>
                Phân tích độ phức tạp
              </h4>
              <table className="w-full text-xs">
                <tbody>
                  <tr className="border-b border-gray-700/30">
                    <td className="py-2 text-gray-500 font-medium">Tốt nhất</td>
                    <td className="py-2 text-right font-mono font-bold text-emerald-400">{detail.bestCase}</td>
                  </tr>
                  <tr className="border-b border-gray-700/30">
                    <td className="py-2 text-gray-500 font-medium">Trung bình</td>
                    <td className="py-2 text-right font-mono font-bold text-amber-400">{detail.avgCase}</td>
                  </tr>
                  <tr className="border-b border-gray-700/30">
                    <td className="py-2 text-gray-500 font-medium">Xấu nhất</td>
                    <td className="py-2 text-right font-mono font-bold text-rose-400">{detail.worstCase}</td>
                  </tr>
                  <tr className="border-b border-gray-700/30">
                    <td className="py-2 text-gray-500 font-medium">Không gian</td>
                    <td className="py-2 text-right font-mono font-bold text-cyan-400">{detail.space}</td>
                  </tr>
                  <tr className="border-b border-gray-700/30">
                    <td className="py-2 text-gray-500 font-medium">Ổn định (Stable)</td>
                    <td className="py-2 text-right">
                      {detail.stable ? (
                        <span className="text-emerald-400 font-bold flex items-center justify-end gap-1"><IonIcon name="checkmark-circle" /> Có</span>
                      ) : (
                        <span className="text-rose-400 font-bold flex items-center justify-end gap-1"><IonIcon name="close-circle" /> Không</span>
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 text-gray-500 font-medium">In-place</td>
                    <td className="py-2 text-right">
                      {detail.inPlace ? (
                        <span className="text-emerald-400 font-bold flex items-center justify-end gap-1"><IonIcon name="checkmark-circle" /> Có</span>
                      ) : (
                        <span className="text-rose-400 font-bold flex items-center justify-end gap-1"><IonIcon name="close-circle" /> Không</span>
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Performance for this run */}
              <div className="mt-4 p-3 bg-gray-900/50 rounded-lg">
                <h5 className="text-[10px] text-gray-500 uppercase tracking-wider mb-2 font-bold">Hiệu suất lần chạy này</h5>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-[10px] mb-1">
                      <span className="text-gray-500">So sánh / Tổng bước</span>
                      <span className="text-violet-400 font-bold">{totalSteps > 0 ? Math.round((comparisons / totalSteps) * 100) : 0}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-violet-500 rounded-full" style={{ width: `${totalSteps > 0 ? (comparisons / totalSteps) * 100 : 0}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] mb-1">
                      <span className="text-gray-500">Hoán đổi / Tổng bước</span>
                      <span className="text-rose-400 font-bold">{totalSteps > 0 ? Math.round((swaps / totalSteps) * 100) : 0}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-rose-500 rounded-full" style={{ width: `${totalSteps > 0 ? (swaps / totalSteps) * 100 : 0}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
