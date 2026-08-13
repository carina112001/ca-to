"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Category, Priority, Todo } from "@/lib/types";
import { storage } from "@/lib/storage";

const DEFAULT_PRIORITIES: Priority[] = [
  { id: "priority-low", name: "Niedrig", color: "#22c55e", order: 0 },
  { id: "priority-medium", name: "Mittel", color: "#f59e0b", order: 1 },
  { id: "priority-high", name: "Hoch", color: "#ef4444", order: 2 },
];

function generateId() {
  return crypto.randomUUID();
}

export interface TodoInput {
  title: string;
  description?: string;
  startDate?: string;
  dueDate?: string;
  categoryId?: string;
  priorityId?: string;
}

interface TodoContextValue {
  todos: Todo[];
  categories: Category[];
  priorities: Priority[];
  addTodo: (input: TodoInput) => void;
  updateTodo: (id: string, input: TodoInput) => void;
  deleteTodo: (id: string) => void;
  toggleTodoCompleted: (id: string) => void;
  addCategory: (name: string, color: string) => Category;
  addPriority: (name: string, color: string) => Priority;
}

const TodoContext = createContext<TodoContextValue | null>(null);

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [priorities, setPriorities] = useState<Priority[]>(DEFAULT_PRIORITIES);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // localStorage ist server/client unterschiedlich (SSR hat kein window) -- initiales Laden
    // muss deshalb nach dem Mount passieren, damit SSR- und Hydration-Markup übereinstimmen.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTodos(storage.load(storage.keys.todos, [] as Todo[]));
    setCategories(storage.load(storage.keys.categories, [] as Category[]));
    setPriorities(storage.load(storage.keys.priorities, DEFAULT_PRIORITIES));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) storage.save(storage.keys.todos, todos);
  }, [todos, loaded]);

  useEffect(() => {
    if (loaded) storage.save(storage.keys.categories, categories);
  }, [categories, loaded]);

  useEffect(() => {
    if (loaded) storage.save(storage.keys.priorities, priorities);
  }, [priorities, loaded]);

  const addTodo = useCallback((input: TodoInput) => {
    const todo: Todo = {
      id: generateId(),
      title: input.title,
      description: input.description,
      createdAt: new Date().toISOString(),
      startDate: input.startDate,
      dueDate: input.dueDate,
      completed: false,
      categoryId: input.categoryId,
      priorityId: input.priorityId,
    };
    setTodos((prev) => [...prev, todo]);
  }, []);

  const updateTodo = useCallback((id: string, input: TodoInput) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              title: input.title,
              description: input.description,
              startDate: input.startDate,
              dueDate: input.dueDate,
              categoryId: input.categoryId,
              priorityId: input.priorityId,
            }
          : todo
      )
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  const toggleTodoCompleted = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
  }, []);

  const addCategory = useCallback((name: string, color: string) => {
    const category: Category = { id: generateId(), name, color };
    setCategories((prev) => [...prev, category]);
    return category;
  }, []);

  const addPriority = useCallback(
    (name: string, color: string) => {
      const priority: Priority = { id: generateId(), name, color, order: priorities.length };
      setPriorities((prev) => [...prev, priority]);
      return priority;
    },
    [priorities.length]
  );

  return (
    <TodoContext.Provider
      value={{
        todos,
        categories,
        priorities,
        addTodo,
        updateTodo,
        deleteTodo,
        toggleTodoCompleted,
        addCategory,
        addPriority,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("useTodos must be used within a TodoProvider");
  return ctx;
}
