export interface Todo {
  id: string;
  title: string;
  description?: string;
  createdAt: string; // ISO date-time, Erstellungszeitpunkt
  startDate?: string; // ISO date (yyyy-MM-dd), Default: Datum von createdAt
  dueDate?: string; // ISO date (yyyy-MM-dd), optional
  completed: boolean;
  categoryId?: string;
  priorityId?: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Priority {
  id: string;
  name: string;
  color: string;
  order: number;
}
