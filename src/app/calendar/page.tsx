"use client";

import { useMemo, useState } from "react";
import { useTodos } from "@/context/TodoContext";
import { getTodosForDay, todoMatchesFilter } from "@/lib/todoUtils";
import type { Todo } from "@/lib/types";
import MonthCalendar from "@/components/MonthCalendar";
import DayTodoList from "@/components/DayTodoList";
import TodoFilterBar from "@/components/TodoFilterBar";
import TodoForm from "@/components/TodoForm";

export default function CalendarPage() {
  const { todos, categories, priorities } = useTodos();

  const today = useMemo(() => new Date(), []);
  const [month, setMonth] = useState(today);
  const [selectedDay, setSelectedDay] = useState(today);
  const [categoryFilter, setCategoryFilter] = useState<string[]>([]);
  const [priorityFilter, setPriorityFilter] = useState<string[]>([]);
  const [formTodo, setFormTodo] = useState<Todo | null | undefined>(undefined);

  const filteredTodos = useMemo(
    () => todos.filter((todo) => todoMatchesFilter(todo, categoryFilter, priorityFilter)),
    [todos, categoryFilter, priorityFilter]
  );

  const dayTodos = useMemo(
    () => getTodosForDay(filteredTodos, selectedDay),
    [filteredTodos, selectedDay]
  );

  function hasActiveTodos(day: Date) {
    return getTodosForDay(filteredTodos, day).length > 0;
  }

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

      <MonthCalendar
        month={month}
        selectedDay={selectedDay}
        onSelectDay={setSelectedDay}
        onChangeMonth={setMonth}
        hasActiveTodos={hasActiveTodos}
      />

      <DayTodoList
        day={selectedDay}
        todos={dayTodos}
        onEdit={(todo) => setFormTodo(todo)}
        onAdd={() => setFormTodo(null)}
      />

      {formTodo !== undefined && (
        <TodoForm
          todo={formTodo ?? undefined}
          defaultDate={selectedDay}
          onClose={() => setFormTodo(undefined)}
        />
      )}
    </div>
  );
}
