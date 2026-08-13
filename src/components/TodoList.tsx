"use client";

import type { Todo } from "@/lib/types";
import TodoItem from "@/components/TodoItem";

interface TodoListProps {
  todos: Todo[];
  onEdit: (todo: Todo) => void;
}

export default function TodoList({ todos, onEdit }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-neutral-200 p-6 text-center text-sm text-neutral-400 dark:border-neutral-800">
        Keine ToDos gefunden.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onEdit={onEdit} />
      ))}
    </div>
  );
}
