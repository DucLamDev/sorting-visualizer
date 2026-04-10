'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import IonIcon from '@/components/IonIcon';

interface Student {
  id: number;
  name: string;
  class: string;
  lastActive: string;
  sessionsCount: number;
  algorithmsUsed: string[];
  totalStepsRun: number;
  avgScore: number;
  status: 'online' | 'offline' | 'idle';
}

interface ActivityLog {
  id: number;
  student: string;
  action: string;
  algorithm: string;
  timestamp: string;
  arraySize: number;
}

const mockStudents: Student[] = [
  { id: 1, name: 'Nguyễn Văn An', class: '11A1', lastActive: '2 phút trước', sessionsCount: 15, algorithmsUsed: ['Bubble Sort', 'Quick Sort', 'Merge Sort'], totalStepsRun: 2450, avgScore: 8.5, status: 'online' },
  { id: 2, name: 'Trần Thị Bình', class: '11A1', lastActive: '10 phút trước', sessionsCount: 12, algorithmsUsed: ['Bubble Sort', 'Selection Sort'], totalStepsRun: 1820, avgScore: 7.8, status: 'online' },
  { id: 3, name: 'Lê Hoàng Cường', class: '11A2', lastActive: '1 giờ trước', sessionsCount: 8, algorithmsUsed: ['Insertion Sort', 'Quick Sort'], totalStepsRun: 980, avgScore: 6.5, status: 'idle' },
  { id: 4, name: 'Phạm Minh Đức', class: '11A2', lastActive: '3 giờ trước', sessionsCount: 22, algorithmsUsed: ['Bubble Sort', 'Selection Sort', 'Insertion Sort', 'Quick Sort', 'Merge Sort'], totalStepsRun: 4200, avgScore: 9.2, status: 'offline' },
  { id: 5, name: 'Hoàng Thị Em', class: '11A1', lastActive: '5 phút trước', sessionsCount: 6, algorithmsUsed: ['Bubble Sort'], totalStepsRun: 540, avgScore: 5.8, status: 'online' },
  { id: 6, name: 'Vũ Quang Phong', class: '11A3', lastActive: '2 ngày trước', sessionsCount: 3, algorithmsUsed: ['Bubble Sort', 'Selection Sort'], totalStepsRun: 320, avgScore: 4.2, status: 'offline' },
  { id: 7, name: 'Đặng Thu Giang', class: '11A3', lastActive: '30 phút trước', sessionsCount: 18, algorithmsUsed: ['Quick Sort', 'Merge Sort', 'Insertion Sort'], totalStepsRun: 3100, avgScore: 8.8, status: 'idle' },
  { id: 8, name: 'Bùi Văn Hải', class: '11A2', lastActive: '4 ngày trước', sessionsCount: 2, algorithmsUsed: ['Bubble Sort'], totalStepsRun: 180, avgScore: 3.5, status: 'offline' },
];

const mockLogs: ActivityLog[] = [
  { id: 1, student: 'Nguyễn Văn An', action: 'Hoàn thành mô phỏng', algorithm: 'Quick Sort', timestamp: '14:52', arraySize: 15 },
  { id: 2, student: 'Trần Thị Bình', action: 'Bắt đầu mô phỏng', algorithm: 'Selection Sort', timestamp: '14:48', arraySize: 10 },
  { id: 3, student: 'Hoàng Thị Em', action: 'So sánh song song', algorithm: 'Bubble vs Quick', timestamp: '14:45', arraySize: 20 },
  { id: 4, student: 'Nguyễn Văn An', action: 'Chạy benchmark', algorithm: 'Tất cả', timestamp: '14:40', arraySize: 25 },
  { id: 5, student: 'Đặng Thu Giang', action: 'Hoàn thành mô phỏng', algorithm: 'Merge Sort', timestamp: '14:32', arraySize: 12 },
  { id: 6, student: 'Lê Hoàng Cường', action: 'Xem step-by-step', algorithm: 'Insertion Sort', timestamp: '14:25', arraySize: 8 },
];

export default function AdminPage() {
  const [filterClass, setFilterClass] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState<'overview' | 'students' | 'logs'>('overview');

  const classes = ['all', ...new Set(mockStudents.map(s => s.class))];
  const filtered = mockStudents.filter(s =>
    (filterClass === 'all' || s.class === filterClass) &&
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const onlineCount = mockStudents.filter(s => s.status === 'online').length;
  const totalSessions = mockStudents.reduce((sum, s) => sum + s.sessionsCount, 0);
  const avgSessionsPerStudent = Math.round(totalSessions / mockStudents.length * 10) / 10;

  const algoUsageMap: Record<string, number> = {};
  mockStudents.forEach(s => s.algorithmsUsed.forEach(a => { algoUsageMap[a] = (algoUsageMap[a] || 0) + 1; }));
  const algoUsage = Object.entries(algoUsageMap).sort((a, b) => b[1] - a[1]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl text-violet-400"><IonIcon name="settings-outline" /></span>
            <h2 className="text-lg font-bold">Trang quản lý giảng viên</h2>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="text-sm"><IonIcon name="time-outline" /></span>
            Cập nhật lần cuối: vừa xong
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-gray-800/60 rounded-lg border border-gray-700/50 w-fit">
          {[
            { key: 'overview' as const, label: 'Tổng quan', icon: 'grid-outline' },
            { key: 'students' as const, label: 'Học sinh', icon: 'people-outline' },
            { key: 'logs' as const, label: 'Nhật ký', icon: 'document-text-outline' },
          ].map(tab => (
            <button key={tab.key} onClick={() => setSelectedTab(tab.key)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold transition-all ${selectedTab === tab.key ? 'bg-violet-600 text-white shadow-md' : 'text-gray-400 hover:text-gray-200'}`}>
              <span className="text-sm"><IonIcon name={tab.icon} /></span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* ========== OVERVIEW TAB ========== */}
        {selectedTab === 'overview' && (
          <div className="space-y-5">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg text-emerald-400"><IonIcon name="people" /></span>
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Tổng học sinh</span>
                </div>
                <div className="text-2xl font-bold text-white">{mockStudents.length}</div>
                <div className="text-[10px] text-emerald-400 mt-1">{onlineCount} đang online</div>
              </div>
              <div className="p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg text-violet-400"><IonIcon name="layers" /></span>
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Tổng phiên</span>
                </div>
                <div className="text-2xl font-bold text-white">{totalSessions}</div>
                <div className="text-[10px] text-violet-400 mt-1">TB {avgSessionsPerStudent}/HS</div>
              </div>
              <div className="p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg text-amber-400"><IonIcon name="star" /></span>
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Điểm TB</span>
                </div>
                <div className="text-2xl font-bold text-white">
                  {(mockStudents.reduce((s, st) => s + st.avgScore, 0) / mockStudents.length).toFixed(1)}
                </div>
                <div className="text-[10px] text-amber-400 mt-1">Thang 10</div>
              </div>
              <div className="p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg text-cyan-400"><IonIcon name="footsteps" /></span>
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Tổng bước chạy</span>
                </div>
                <div className="text-2xl font-bold text-white">
                  {mockStudents.reduce((s, st) => s + st.totalStepsRun, 0).toLocaleString()}
                </div>
                <div className="text-[10px] text-cyan-400 mt-1">Trên tất cả HS</div>
              </div>
            </div>

            {/* Algorithm Usage + Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
                <h3 className="text-sm font-bold text-gray-300 mb-3 flex items-center gap-2">
                  <span className="text-base text-violet-400"><IonIcon name="pie-chart-outline" /></span>
                  Thuật toán được sử dụng nhiều nhất
                </h3>
                <div className="space-y-2">
                  {algoUsage.map(([name, count], i) => (
                    <div key={name}>
                      <div className="flex justify-between text-xs mb-0.5">
                        <span className="text-gray-300 font-medium">{name}</span>
                        <span className="text-gray-500">{count} HS</span>
                      </div>
                      <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${['bg-violet-500', 'bg-cyan-500', 'bg-amber-500', 'bg-emerald-500', 'bg-rose-500'][i % 5]}`}
                          style={{ width: `${(count / mockStudents.length) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
                <h3 className="text-sm font-bold text-gray-300 mb-3 flex items-center gap-2">
                  <span className="text-base text-cyan-400"><IonIcon name="pulse-outline" /></span>
                  Hoạt động gần đây
                </h3>
                <div className="space-y-2 max-h-[240px] overflow-y-auto">
                  {mockLogs.map(log => (
                    <div key={log.id} className="flex items-start gap-2 p-2 rounded-lg bg-gray-900/30 border border-gray-700/20">
                      <span className="text-base text-gray-500 mt-0.5"><IonIcon name="ellipse" /></span>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-gray-300">
                          <span className="font-bold">{log.student}</span> {log.action}
                        </div>
                        <div className="text-[10px] text-gray-500 flex items-center gap-2 mt-0.5">
                          <span>{log.algorithm}</span>
                          <span>•</span>
                          <span>{log.arraySize} phần tử</span>
                          <span>•</span>
                          <span>{log.timestamp}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Performance Distribution */}
            <div className="p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
              <h3 className="text-sm font-bold text-gray-300 mb-3 flex items-center gap-2">
                <span className="text-base text-amber-400"><IonIcon name="bar-chart-outline" /></span>
                Phân bổ điểm số học sinh
              </h3>
              <div className="flex items-end gap-2 h-[120px]">
                {[
                  { range: '0-3', count: mockStudents.filter(s => s.avgScore < 4).length, color: 'bg-rose-500' },
                  { range: '4-5', count: mockStudents.filter(s => s.avgScore >= 4 && s.avgScore < 6).length, color: 'bg-amber-500' },
                  { range: '6-7', count: mockStudents.filter(s => s.avgScore >= 6 && s.avgScore < 8).length, color: 'bg-cyan-500' },
                  { range: '8-9', count: mockStudents.filter(s => s.avgScore >= 8 && s.avgScore < 9.5).length, color: 'bg-emerald-500' },
                  { range: '9.5-10', count: mockStudents.filter(s => s.avgScore >= 9.5).length, color: 'bg-violet-500' },
                ].map(bin => (
                  <div key={bin.range} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-xs font-bold text-gray-300">{bin.count}</span>
                    <div className={`w-full ${bin.color} rounded-t-md transition-all`}
                      style={{ height: `${Math.max((bin.count / mockStudents.length) * 100, 5)}%` }} />
                    <span className="text-[9px] text-gray-500">{bin.range}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========== STUDENTS TAB ========== */}
        {selectedTab === 'students' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm"><IonIcon name="search-outline" /></span>
                  <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm học sinh..."
                    className="w-full pl-9 pr-3 py-2 bg-gray-900/60 border border-gray-700/50 rounded-lg text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-violet-500/50" />
                </div>
              </div>
              <div className="flex gap-1">
                {classes.map(c => (
                  <button key={c} onClick={() => setFilterClass(c)}
                    className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${filterClass === c ? 'bg-violet-600 text-white' : 'bg-gray-800/60 text-gray-400 hover:bg-gray-700'}`}>
                    {c === 'all' ? 'Tất cả' : c}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-gray-700/50 bg-gray-800/30">
                    <th className="py-3 px-3 text-left text-gray-500 font-bold">Học sinh</th>
                    <th className="py-3 px-3 text-left text-gray-500 font-bold">Lớp</th>
                    <th className="py-3 px-3 text-center text-gray-500 font-bold">Trạng thái</th>
                    <th className="py-3 px-3 text-right text-gray-500 font-bold">Phiên</th>
                    <th className="py-3 px-3 text-left text-gray-500 font-bold">Thuật toán đã dùng</th>
                    <th className="py-3 px-3 text-right text-gray-500 font-bold">Tổng bước</th>
                    <th className="py-3 px-3 text-right text-gray-500 font-bold">Điểm TB</th>
                    <th className="py-3 px-3 text-right text-gray-500 font-bold">Lần cuối</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(s => (
                    <tr key={s.id} className="border-b border-gray-700/20 hover:bg-gray-800/20">
                      <td className="py-3 px-3 font-medium text-gray-200">{s.name}</td>
                      <td className="py-3 px-3 text-gray-400">{s.class}</td>
                      <td className="py-3 px-3 text-center">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          s.status === 'online' ? 'bg-emerald-500/20 text-emerald-400' :
                          s.status === 'idle' ? 'bg-amber-500/20 text-amber-400' :
                          'bg-gray-700/50 text-gray-500'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            s.status === 'online' ? 'bg-emerald-400' :
                            s.status === 'idle' ? 'bg-amber-400' : 'bg-gray-500'
                          }`} />
                          {s.status === 'online' ? 'Online' : s.status === 'idle' ? 'Rời đi' : 'Offline'}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-violet-400">{s.sessionsCount}</td>
                      <td className="py-3 px-3">
                        <div className="flex gap-1 flex-wrap">
                          {s.algorithmsUsed.map(a => (
                            <span key={a} className="px-1.5 py-0.5 rounded bg-gray-700/50 text-[9px] text-gray-400 border border-gray-600/20">
                              {a.replace(' Sort', '')}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-cyan-400">{s.totalStepsRun.toLocaleString()}</td>
                      <td className="py-3 px-3 text-right">
                        <span className={`font-bold ${s.avgScore >= 8 ? 'text-emerald-400' : s.avgScore >= 6 ? 'text-amber-400' : 'text-rose-400'}`}>
                          {s.avgScore}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right text-gray-500">{s.lastActive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-8 text-gray-500 text-sm">
                <span className="text-2xl block mb-2"><IonIcon name="search-outline" /></span>
                Không tìm thấy học sinh nào
              </div>
            )}
          </div>
        )}

        {/* ========== LOGS TAB ========== */}
        {selectedTab === 'logs' && (
          <div className="space-y-3">
            <div className="p-4 bg-gray-800/40 rounded-xl border border-gray-700/30">
              <h3 className="text-sm font-bold text-gray-300 mb-3 flex items-center gap-2">
                <span className="text-base text-cyan-400"><IonIcon name="document-text-outline" /></span>
                Nhật ký hoạt động
              </h3>
              <div className="space-y-2">
                {mockLogs.map(log => (
                  <div key={log.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-900/30 border border-gray-700/20">
                    <div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-400 text-sm flex-shrink-0">
                      <IonIcon name="person-outline" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-gray-200">
                        <span className="font-bold">{log.student}</span>
                        <span className="text-gray-500"> — </span>
                        {log.action}
                      </div>
                      <div className="text-[10px] text-gray-500 flex items-center gap-2 mt-0.5">
                        <span className="flex items-center gap-0.5"><IonIcon name="flask-outline" /> {log.algorithm}</span>
                        <span>•</span>
                        <span>{log.arraySize} phần tử</span>
                      </div>
                    </div>
                    <div className="text-[10px] text-gray-600 flex-shrink-0">{log.timestamp}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
