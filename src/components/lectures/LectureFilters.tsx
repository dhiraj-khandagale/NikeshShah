import { ArrowUpDown, Search, X } from 'lucide-react';
import type { LectureCategory } from '@/types';
import { cn } from '@/utils/cn';

export type CategoryFilter = 'All' | LectureCategory;
export type SortOrder = 'asc' | 'desc';

interface LectureFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  sortOrder: SortOrder;
  onSortChange: (order: SortOrder) => void;
  totalCount: number;
  filteredCount: number;
  onReset: () => void;
}

const categories: Array<{ label: string; value: CategoryFilter }> = [
  { label: 'All Lectures', value: 'All' },
  { label: 'AFM Fundamentals', value: 'AFM Fundamentals' },
  { label: 'Security Valuation', value: 'Security Valuation' },
];

export function LectureFilters({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortOrder,
  onSortChange,
  totalCount,
  filteredCount,
  onReset,
}: LectureFiltersProps) {
  const hasActiveFilters =
    searchQuery.trim().length > 0 || selectedCategory !== 'All' || sortOrder !== 'asc';

  return (
    <div className="rounded-sm border border-border-200 bg-white p-5 sm:p-6">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <label htmlFor="lecture-search" className="sr-only">
            Search lectures by title or topic
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-500"
            />
            <input
              id="lecture-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by lecture title or topic..."
              className="min-h-[44px] w-full rounded-sm border border-border-200 bg-ivory-50/50 py-2 pr-9 pl-10 text-sm text-navy-900 placeholder:text-muted-500 focus:border-gold-500 focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-sm p-1 text-muted-500 hover:text-navy-900 cursor-pointer"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div
          className="flex flex-wrap items-center gap-2 lg:col-span-5"
          role="group"
          aria-label="Filter by topic category"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                aria-pressed={active}
                onClick={() => onCategoryChange(cat.value)}
                className={cn(
                  'min-h-[40px] rounded-sm border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer',
                  active
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-border-200 bg-white text-slate-700 hover:border-gold-500 hover:text-navy-900',
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2 lg:col-span-2 lg:justify-end">
          <label htmlFor="lecture-sort" className="sr-only">
            Sort lectures
          </label>
          <div className="relative flex items-center">
            <ArrowUpDown
              aria-hidden="true"
              className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-muted-500"
            />
            <select
              id="lecture-sort"
              value={sortOrder}
              onChange={(e) => onSortChange(e.target.value as SortOrder)}
              className="min-h-[40px] rounded-sm border border-border-200 bg-white py-2 pr-3 pl-8 text-xs font-semibold text-navy-900 focus:border-gold-500 focus:outline-none cursor-pointer"
            >
              <option value="asc">Lecture 01 → 06</option>
              <option value="desc">Lecture 06 → 01</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-200 pt-3.5 text-xs text-muted-500">
        <p>
          Showing <span className="font-semibold text-navy-900">{filteredCount}</span> of{' '}
          <span className="font-semibold text-navy-900">{totalCount}</span> lectures
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="font-semibold text-navy-900 underline decoration-gold-500 underline-offset-4 hover:text-navy-800 cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>
    </div>
  );
}
