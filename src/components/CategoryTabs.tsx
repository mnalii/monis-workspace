'use client';

import { motion } from 'framer-motion';

export type Tab = 'desk' | 'chair' | 'accessory';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'desk', label: 'Desks', icon: '🪑' },
  { id: 'chair', label: 'Chairs', icon: '🛋️' },
  { id: 'accessory', label: 'Add-ons', icon: '✨' },
];

interface CategoryTabsProps {
  active: Tab;
  onChange: (tab: Tab) => void;
}

export default function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  return (
    <div className="flex gap-1.5 p-1 bg-stone-100 rounded-xl">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className="relative flex-1 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 focus:outline-none"
          style={{ color: active === tab.id ? '#1A1A1A' : '#6B6B6B' }}
        >
          {active === tab.id && (
            <motion.div
              layoutId="tab-indicator"
              className="absolute inset-0 rounded-lg bg-white shadow-sm"
              transition={{ type: 'spring', stiffness: 500, damping: 36 }}
            />
          )}
          <span className="relative z-10 flex items-center justify-center gap-1 whitespace-nowrap">
            <span className="text-[0.7rem]">{tab.icon}</span>
            <span>{tab.label}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
