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
    <div className="flex flex-wrap justify-center gap-2 mb-12">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onCategoryChange(cat.id)}
          className={`px-6 py-2 rounded-full transition-all duration-300 ease-in-out font-medium ${
            selectedCategory === cat.id
              ? 'bg-primary text-white shadow-lg shadow-primary/30'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
