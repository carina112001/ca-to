"use client";

import type { Category, Priority } from "@/lib/types";

interface TodoFilterBarProps {
  categories: Category[];
  priorities: Priority[];
  selectedCategoryIds: string[];
  selectedPriorityIds: string[];
  onToggleCategory: (id: string) => void;
  onTogglePriority: (id: string) => void;
  onClear: () => void;
}

export default function TodoFilterBar({
  categories,
  priorities,
  selectedCategoryIds,
  selectedPriorityIds,
  onToggleCategory,
  onTogglePriority,
  onClear,
}: TodoFilterBarProps) {
  const hasFilters = selectedCategoryIds.length > 0 || selectedPriorityIds.length > 0;

  if (categories.length === 0 && priorities.length === 0) return null;

  return (
    <div className="space-y-2 border-b border-neutral-200 px-4 py-3 dark:border-neutral-800">
      {categories.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-neutral-500">Kategorie:</span>
          {categories.map((category) => {
            const active = selectedCategoryIds.includes(category.id);
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onToggleCategory(category.id)}
                className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition"
                style={
                  active
                    ? { backgroundColor: category.color, color: "#fff" }
                    : { border: `1px solid ${category.color}`, color: category.color }
                }
              >
                {category.name}
              </button>
            );
          })}
        </div>
      )}

      {priorities.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-neutral-500">Wichtigkeit:</span>
          {priorities.map((priority) => {
            const active = selectedPriorityIds.includes(priority.id);
            return (
              <button
                key={priority.id}
                type="button"
                onClick={() => onTogglePriority(priority.id)}
                className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition"
                style={
                  active
                    ? { backgroundColor: priority.color, color: "#fff" }
                    : { border: `1px solid ${priority.color}`, color: priority.color }
                }
              >
                {priority.name}
              </button>
            );
          })}
        </div>
      )}

      {hasFilters && (
        <button
          type="button"
          onClick={onClear}
          className="text-xs font-medium text-indigo-600 dark:text-indigo-400"
        >
          Filter zurücksetzen
        </button>
      )}
    </div>
  );
}
