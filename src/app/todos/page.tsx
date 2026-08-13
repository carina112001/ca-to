"use client";

import { useMemo, useState } from "react";
import { useTodos } from "@/context/TodoContext";
import { sortTodos, todoMatchesFilter } from "@/lib/todoUtils";
import type { Todo } from "@/lib/types";
import TodoFilterBar from "@/components/TodoFilterBar";
import TodoList from "@/components/TodoList";
import TodoForm from "@/components/TodoForm";

export default function TodosPage() {
  const { todos, categories, priorities } = useTodos();

  const [categoryFilter, setCategoryFilter] = useState<string[]>([]);
  const [priorityFilter, setPriorityFilter] = useState<string[]>([]);
  const [formTodo, setFormTodo] = useState<Todo | null | undefined>(undefined);

  const visibleTodos = useMemo(() => {
    const filtered = todos.filter((todo) => todoMatchesFilter(todo, categoryFilter, priorityFilter));
    return sortTodos(filtered, priorities);
  }, [todos, categoryFilter, priorityFilter, priorities]);

  function toggleCategory(id: string) {
    setCategoryFilter((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]));
  }

  function togglePriority(id: string) {
    setPriorityFilter((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  }

  return (
    <div className="flex flex-1 flex-col pb-4">
      <TodoFilterBar
        categories={categories}
        priorities={priorities}
        selectedCategoryIds={categoryFilter}
        selectedPriorityIds={priorityFilter}
        onToggleCategory={toggleCategory}
        onTogglePriority={togglePriority}
        onClear={() => {
          setCategoryFilter([]);
          setPriorityFilter([]);
        }}
      />

      <div className="flex-1 px-4 py-4">
        <div className="mb-3 flex items-center justify-between">
          <h1 className="text-base font-semibold text-neutral-700 dark:text-neutral-300">
            Alle ToDos
          </h1>
          <button
            type="button"
            onClick={() => setFormTodo(null)}
            className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-white hover:bg-indigo-700"
          >
            + ToDo
          </button>
        </div>

        <TodoList todos={visibleTodos} onEdit={(todo) => setFormTodo(todo)} />
      </div>

      {formTodo !== undefined && (
        <TodoForm todo={formTodo ?? undefined} onClose={() => setFormTodo(undefined)} />
      )}
    </div>
  );
}
