"use client";

import { format, parseISO } from "date-fns";
import { de } from "date-fns/locale";
import { useTodos } from "@/context/TodoContext";
import type { Todo } from "@/lib/types";

interface TodoItemProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
}

export default function TodoItem({ todo, onEdit }: TodoItemProps) {
  const { categories, priorities, toggleTodoCompleted, deleteTodo } = useTodos();

  const category = categories.find((c) => c.id === todo.categoryId);
  const priority = priorities.find((p) => p.id === todo.priorityId);

  return (
    <div className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900">
      <button
        type="button"
        onClick={() => toggleTodoCompleted(todo.id)}
        aria-label={todo.completed ? "Als offen markieren" : "Als erledigt markieren"}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-xs ${
          todo.completed
            ? "border-indigo-600 bg-indigo-600 text-white"
            : "border-neutral-300 dark:border-neutral-600"
        }`}
      >
        {todo.completed && "✓"}
      </button>

      <button
        type="button"
        onClick={() => onEdit(todo)}
        className="min-w-0 flex-1 text-left"
      >
        <p
          className={`text-sm font-medium ${
            todo.completed ? "text-neutral-400 line-through" : "text-neutral-900 dark:text-neutral-100"
          }`}
        >
          {todo.title}
        </p>
        {todo.description && (
          <p className="mt-0.5 truncate text-xs text-neutral-500 dark:text-neutral-400">
            {todo.description}
          </p>
        )}
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          {category && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium text-white"
              style={{ backgroundColor: category.color }}
            >
              {category.name}
            </span>
          )}
          {priority && (
            <span
              className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium"
              style={{ borderColor: priority.color, color: priority.color }}
            >
              {priority.name}
            </span>
          )}
          {todo.dueDate && (
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              bis {format(parseISO(todo.dueDate), "d. MMM", { locale: de })}
            </span>
          )}
        </div>
      </button>

      <button
        type="button"
        onClick={() => deleteTodo(todo.id)}
        aria-label="Löschen"
        className="shrink-0 rounded-full p-1.5 text-neutral-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950"
      >
        🗑
      </button>
    </div>
  );
}
