"use client";

import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { de } from "date-fns/locale";

interface MonthCalendarProps {
  month: Date;
  selectedDay: Date;
  onSelectDay: (day: Date) => void;
  onChangeMonth: (month: Date) => void;
  hasActiveTodos: (day: Date) => boolean;
}

const WEEKDAY_LABELS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

export default function MonthCalendar({
  month,
  selectedDay,
  onSelectDay,
  onChangeMonth,
  hasActiveTodos,
}: MonthCalendarProps) {
  const gridStart = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
  const gridEnd = endOfWeek(endOfMonth(month), { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd });

  return (
    <div className="px-4 pt-4">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onChangeMonth(subMonths(month, 1))}
          className="rounded-full p-2 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
          aria-label="Vorheriger Monat"
        >
          ‹
        </button>
        <h2 className="text-base font-semibold capitalize">
          {format(month, "MMMM yyyy", { locale: de })}
        </h2>
        <button
          type="button"
          onClick={() => onChangeMonth(addMonths(month, 1))}
          className="rounded-full p-2 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
          aria-label="Nächster Monat"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-neutral-400">
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className="py-1">
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const inMonth = isSameMonth(day, month);
          const selected = isSameDay(day, selectedDay);
          const today = isToday(day);
          const active = hasActiveTodos(day);

          return (
            <button
              key={day.toISOString()}
              type="button"
              onClick={() => onSelectDay(day)}
              className={`relative flex aspect-square flex-col items-center justify-center rounded-lg text-sm transition-colors ${
                selected
                  ? "bg-indigo-600 text-white"
                  : today
                    ? "bg-indigo-50 font-semibold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400"
                    : inMonth
                      ? "text-neutral-800 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800"
                      : "text-neutral-300 dark:text-neutral-700"
              }`}
            >
              {format(day, "d")}
              {active && (
                <span
                  className={`absolute bottom-1 h-1 w-1 rounded-full ${
                    selected ? "bg-white" : "bg-indigo-500"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
