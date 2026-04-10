'use client';

const legendItems = [
  { color: 'bg-sky-500', label: 'Mặc định' },
  { color: 'bg-violet-500', label: 'Đang so sánh' },
  { color: 'bg-rose-500', label: 'Đang hoán đổi' },
  { color: 'bg-emerald-500', label: 'Đã sắp xếp' },
  { color: 'bg-amber-500', label: 'Pivot' },
  { color: 'bg-pink-500', label: 'Min hiện tại' },
  { color: 'bg-yellow-400', label: 'Đang nhấc lên' },
];

export default function ColorLegend() {
  return (
    <div className="flex flex-wrap gap-3 p-3 bg-gray-800/40 rounded-xl border border-gray-700/30">
      <span className="text-xs text-gray-500 font-medium mr-1">Chú thích:</span>
      {legendItems.map((item) => (
        <div key={item.label} className="flex items-center gap-1.5">
          <div className={`w-3 h-3 rounded-sm ${item.color}`} />
          <span className="text-xs text-gray-400">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
