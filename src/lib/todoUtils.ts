import { parseISO, startOfDay, isBefore } from "date-fns";
import type { Priority, Todo } from "./types";

export function toDayStart(dateStr: string): Date {
  return startOfDay(parseISO(dateStr));
}

export function isTodoActiveOnDay(todo: Todo, day: Date): boolean {
  if (todo.completed) return false;

  const dayStart = startOfDay(day);
  const start = toDayStart(todo.startDate ?? todo.createdAt);
  if (isBefore(dayStart, start)) return false;

  if (todo.dueDate) {
    const due = toDayStart(todo.dueDate);
    return !isBefore(due, dayStart);
  }

  return true;
}

export function getTodosForDay(todos: Todo[], day: Date): Todo[] {
  return todos.filter((todo) => isTodoActiveOnDay(todo, day));
}

export function todoMatchesFilter(
  todo: Todo,
  categoryIds: string[],
  priorityIds: string[]
): boolean {
  if (categoryIds.length > 0 && (!todo.categoryId || !categoryIds.includes(todo.categoryId))) {
    return false;
  }
  if (priorityIds.length > 0 && (!todo.priorityId || !priorityIds.includes(todo.priorityId))) {
    return false;
  }
  return true;
}

export function sortTodos(todos: Todo[], priorities: Priority[]): Todo[] {
  const priorityOrder = new Map(priorities.map((p) => [p.id, p.order]));

  return [...todos].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;

    const orderA = a.priorityId ? (priorityOrder.get(a.priorityId) ?? -1) : -1;
    const orderB = b.priorityId ? (priorityOrder.get(b.priorityId) ?? -1) : -1;
    if (orderA !== orderB) return orderB - orderA;

    if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
    if (a.dueDate) return -1;
    if (b.dueDate) return 1;

    return a.createdAt.localeCompare(b.createdAt);
  });
}
