import { create } from "zustand";
import type { Task } from "../types/types";

export interface Store {
  tasks: Task[];
  filters: Record<string, any>;
  view: string;

  setTasks: (tasks: Task[]) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  setView: (view: string) => void;
  setFilter: (key: string, value: any) => void;
}

export const useTaskStore = create<Store>((set) => ({
  tasks: [],
  filters: {},
  view: "kanban",

  setTasks: (tasks) => set({ tasks }),

  updateTask: (id, updates) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id ? { ...t, ...updates } : t
      ),
    })),

  setView: (view) => set({ view }),

  setFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    })),
}));