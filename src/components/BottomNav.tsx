import React from 'react';
import { BookOpen, Flame, Sparkles, User } from 'lucide-react';
import type { AppTab } from '../types/curriculum';

interface BottomNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
}

const NAV_ITEMS: Array<{
  id: AppTab;
  labelAr: string;
  labelEn: string;
  icon: React.ComponentType<{ className?: string }>;
  activeColor: string;
  activeBg: string;
}> = [
  {
    id: 'home',
    labelAr: 'الدروس',
    labelEn: 'Lessons',
    icon: BookOpen,
    activeColor: 'text-emerald-600',
    activeBg: 'bg-emerald-50 border-emerald-200',
  },
  {
    id: 'practice',
    labelAr: 'التمارين',
    labelEn: 'Practice',
    icon: Flame,
    activeColor: 'text-[#46A302]',
    activeBg: 'bg-lime-50 border-lime-200',
  },
  {
    id: 'ai',
    labelAr: 'المساعد',
    labelEn: 'AI Tutor',
    icon: Sparkles,
    activeColor: 'text-sky-600',
    activeBg: 'bg-sky-50 border-sky-200',
  },
  {
    id: 'profile',
    labelAr: 'حسابي',
    labelEn: 'Profile',
    icon: User,
    activeColor: 'text-amber-600',
    activeBg: 'bg-amber-50 border-amber-200',
  },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      aria-label="Primary navigation"
      className="sticky bottom-0 z-30 border-t-2 border-slate-200 bg-white/95 backdrop-blur-md px-2 pt-2"
      style={{ paddingBottom: 'max(0.5rem, var(--safe-bottom))' }}
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex min-h-[52px] flex-col items-center justify-center rounded-2xl border-2 px-1 py-1.5 transition-all ${
                isActive
                  ? `${item.activeBg} ${item.activeColor} shadow-sm`
                  : 'border-transparent text-slate-400 hover:bg-slate-50 hover:text-slate-600'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-arabic mt-0.5 text-[11px] font-extrabold leading-tight">
                {item.labelAr}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
