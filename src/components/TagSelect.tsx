"use client";

import { useState } from "react";

export interface TagOption {
  id: string;
  name: string;
  color: string;
}

interface TagSelectProps {
  label: string;
  options: TagOption[];
  value?: string;
  onChange: (id: string | undefined) => void;
  onCreate: (name: string, color: string) => TagOption;
}

const SWATCHES = ["#ef4444", "#f59e0b", "#22c55e", "#0ea5e9", "#6366f1", "#a855f7", "#ec4899", "#64748b"];

export default function TagSelect({ label, options, value, onChange, onCreate }: TagSelectProps) {
  const [open, setOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState(SWATCHES[0]);

  const selected = options.find((o) => o.id === value);

  function close() {
    setOpen(false);
    setCreating(false);
    setNewName("");
  }

  function handleCreate() {
    const name = newName.trim();
    if (!name) return;
    const created = onCreate(name, newColor);
    onChange(created.id);
    close();
  }

  return (
    <div className="relative">
      <span className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
        {label}
      </span>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between rounded-lg border border-neutral-300 bg-white px-3 py-2 text-left text-sm dark:border-neutral-700 dark:bg-neutral-900"
      >
        {selected ? (
          <span className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: selected.color }}
            />
            {selected.name}
          </span>
        ) : (
          <span className="text-neutral-400">Keine Auswahl</span>
        )}
        <span className="text-neutral-400">▾</span>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={close} />
          <div className="absolute z-50 mt-1 w-full rounded-lg border border-neutral-200 bg-white p-1 shadow-lg dark:border-neutral-700 dark:bg-neutral-900">
            <button
              type="button"
              onClick={() => {
                onChange(undefined);
                close();
              }}
              className="block w-full rounded-md px-3 py-2 text-left text-sm text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              Keine Auswahl
            </button>
            {options.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  onChange(option.id);
                  close();
                }}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: option.color }}
                />
                {option.name}
              </button>
            ))}

            <div className="my-1 border-t border-neutral-200 dark:border-neutral-700" />

            {!creating ? (
              <button
                type="button"
                onClick={() => setCreating(true)}
                className="block w-full rounded-md px-3 py-2 text-left text-sm font-medium text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950"
              >
                + Neu erstellen
              </button>
            ) : (
              <div className="space-y-2 p-2">
                <input
                  autoFocus
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleCreate();
                    }
                  }}
                  placeholder="Name"
                  className="w-full rounded-md border border-neutral-300 px-2 py-1.5 text-sm dark:border-neutral-700 dark:bg-neutral-800"
                />
                <div className="flex flex-wrap gap-1.5">
                  {SWATCHES.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setNewColor(color)}
                      className={`h-6 w-6 rounded-full ${
                        newColor === color ? "ring-2 ring-offset-2 ring-neutral-400" : ""
                      }`}
                      style={{ backgroundColor: color }}
                      aria-label={color}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleCreate}
                  className="w-full rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700"
                >
                  Erstellen
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
