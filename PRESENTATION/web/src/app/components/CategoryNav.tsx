"use client";

import { useState } from 'react';

interface CategoryNavProps {
  categories: string[];
  onSelect?: (category: string | null) => void;
}

export default function CategoryNav({ categories, onSelect }: CategoryNavProps) {
  const [active, setActive] = useState<string>('');

  const handleClick = (cat: string) => {
    const newActive = active === cat ? '' : cat;
    setActive(newActive);
    onSelect && onSelect(newActive || null);
  };

  return (
    <nav className="flex items-center gap-2 overflow-x-auto pb-1">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => handleClick(cat)}
          className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-white/10 border ${
            active === cat
              ? 'bg-white/10 border-white/20 text-white'
              : 'bg-white/5 border-white/10 text-slate-200 hover:text-white'
          }`}
        >
          {cat}
        </button>
      ))}
    </nav>
  );
}
