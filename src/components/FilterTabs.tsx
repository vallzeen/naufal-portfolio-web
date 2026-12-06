import type { Category } from '../types/portfolio';

interface FilterTabsProps {
  selectedCategory: Category | 'all';
  onCategoryChange: (category: Category | 'all') => void;
}

const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'iot', label: 'IoT' },
  { id: 'hardware', label: 'Hardware' },
  { id: 'internship', label: 'Magang' },
  { id: 'programming', label: 'Pemrograman' },
  { id: 'community', label: 'PKM' },
];

export default function FilterTabs({ selectedCategory, onCategoryChange }: FilterTabsProps) {
  return (
    <div
      role="group"
      aria-label="Filter kategori proyek"
      className="mb-12 flex flex-wrap justify-center gap-2"
    >
      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          onClick={() => onCategoryChange(cat.id)}
          aria-pressed={selectedCategory === cat.id}
          className={`rounded-full border px-5 py-2 font-medium transition-all duration-300 ease-in-out ${
            selectedCategory === cat.id
              ? 'border-indigo-700 bg-indigo-600 text-white shadow-sm shadow-indigo-600/20 dark:border-cyan-400 dark:bg-cyan-500 dark:text-slate-950'
              : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
