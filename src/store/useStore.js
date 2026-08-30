import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      // State
      tasks: [],
      theme: 'light',
      city: 'Beijing',
      note: '',
      // Task Action
      addTask: (task) => {
        set({
          tasks: [...get().tasks, task],
        });
      },

      updateTask: (id, updates) => {
        set({
          tasks: get().tasks.map((task) =>
            task.id === id ? { ...task, ...updates } : task,
          ),
        });
      },

      toggleTask: (id) => {
        set({
          tasks: get().tasks.map((task) => {
            if (task.id !== id) {
              return task;
            }
            const completed = !task.completed;

            return {
              ...task,
              completed,
              completedAt: completed ? new Date().toISOString() : null,
            };
          }),
        });
      },

      deleteTask: (id) => {
        set({
          tasks: get().tasks.filter((task) => task.id !== id),
        });
      },

      // Settings Actions
      setTheme: (theme) => {
        set({ theme });
      },
      setCity: (city) => {
        set({ city });
      },
      setNote: (note) => {
        set({ note });
      },

      // Clear
      clearData: () => {
        set({
          tasks: [],
          note: '',
        });
      },
    }),
    {
      name: 'personal-dashboard-storage',
    },
  ),
);
