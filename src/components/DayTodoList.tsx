"use client";

import { format, isToday } from "date-fns";
import { de } from "date-fns/locale";
import type { Todo } from "@/lib/types";
import TodoItem from "@/components/TodoItem";

interface DayTodoListProps {
  day: Date;
  todos: Todo[];
  onEdit: (todo: Todo) => void;
  onAdd: () => void;
}

export default function DayTodoList({ day, todos, onEdit, onAdd }: DayTodoListProps) {
  return (
    <div className="flex-1 px-4 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
          {isToday(day) ? "Heute" : format(day, "EEEE, d. MMMM", { locale: de })}
        </h3>
        <button
          type="button"
          onClick={onAdd}
          className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-white hover:bg-indigo-700"
        >
          + ToDo
        </button>
      </div>

      {todos.length === 0 ? (
        <p className="rounded-xl border border-dashed border-neutral-200 p-4 text-center text-sm text-neutral-400 dark:border-neutral-800">
          Keine ToDos an diesem Tag.
        </p>
      ) : (
        <div className="space-y-2">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onEdit={onEdit} />
          ))}
        </div>
      )}
    </div>
  );
}
