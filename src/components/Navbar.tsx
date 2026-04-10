'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import IonIcon, { useIonicons } from './IonIcon';

const navItems = [
  { href: '/', label: 'Mô phỏng', icon: 'play-circle-outline' },
  { href: '/compare', label: 'So sánh song song', icon: 'git-compare-outline' },
  { href: '/statistics', label: 'Thống kê', icon: 'stats-chart-outline' },
  { href: '/admin', label: 'Quản lý', icon: 'settings-outline' },
];

export default function Navbar() {
  useIonicons();
  const pathname = usePathname();

  return (
    <header className="border-b border-gray-800/50 backdrop-blur-sm bg-gray-950/80 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-lg font-bold shadow-lg shadow-violet-500/20 group-hover:shadow-violet-500/40 transition-shadow">
            <span className="text-xl"><IonIcon name="bar-chart-outline" /></span>
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-white">
              SortViz
            </h1>
            <p className="text-[10px] text-gray-500 leading-none">
              Mô phỏng thuật toán sắp xếp
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-violet-600/20 text-violet-400 border border-violet-500/30'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/60'
                }`}
              >
                <span className="text-base"><IonIcon name={item.icon} /></span>
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
