"use client";

import { useState } from "react";
import { format } from "date-fns";
import { useTodos } from "@/context/TodoContext";
import type { Todo } from "@/lib/types";
import TagSelect from "@/components/TagSelect";

interface TodoFormProps {
  todo?: Todo;
  defaultDate?: Date;
  onClose: () => void;
}

export default function TodoForm({ todo, defaultDate, onClose }: TodoFormProps) {
  const { categories, priorities, addTodo, updateTodo, addCategory, addPriority } = useTodos();

  const [title, setTitle] = useState(todo?.title ?? "");
  const [description, setDescription] = useState(todo?.description ?? "");
  const [startDate, setStartDate] = useState(
    todo?.startDate ?? format(defaultDate ?? new Date(), "yyyy-MM-dd")
  );
  const [dueDate, setDueDate] = useState(todo?.dueDate ?? "");
  const [categoryId, setCategoryId] = useState<string | undefined>(todo?.categoryId);
  const [priorityId, setPriorityId] = useState<string | undefined>(todo?.priorityId);
  const [error, setError] = useState("");

  const isEdit = Boolean(todo);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Bitte einen Titel eingeben.");
      return;
    }
    if (dueDate && startDate && dueDate < startDate) {
      setError("Das Ablaufdatum darf nicht vor dem Startdatum liegen.");
      return;
    }

    const input = {
      title: title.trim(),
      description: description.trim() || undefined,
      startDate: startDate || undefined,
      dueDate: dueDate || undefined,
      categoryId,
      priorityId,
    };

    if (isEdit && todo) {
      updateTodo(todo.id, input);
    } else {
      addTodo(input);
    }
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center">
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl dark:bg-neutral-900">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{isEdit ? "ToDo bearbeiten" : "Neues ToDo"}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            aria-label="Schließen"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Titel
            </label>
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800"
              placeholder="Was ist zu tun?"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Beschreibung (optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Startdatum
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Ablaufdatum (optional)
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <TagSelect
              label="Kategorie"
              options={categories}
              value={categoryId}
              onChange={setCategoryId}
              onCreate={addCategory}
            />
            <TagSelect
              label="Wichtigkeit"
              options={priorities}
              value={priorityId}
              onChange={setPriorityId}
              onCreate={(name, color) => addPriority(name, color)}
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-neutral-300 py-2 text-sm font-medium dark:border-neutral-700"
            >
              Abbrechen
            </button>
            <button
              type="submit"
              className="flex-1 rounded-lg bg-indigo-600 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              {isEdit ? "Speichern" : "Erstellen"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
