import { create } from 'zustand';
import { Task, CreateTaskInput, UpdateTaskInput, TeamMember, TaskStatus } from '@/lib/types/tasks';
import { taskApi } from '@/lib/api/taskApi';

interface TaskStore {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  fetchTasks: () => Promise<void>;
  addTask: (input: CreateTaskInput) => Promise<void>;
  updateTask: (id: string, input: UpdateTaskInput) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  moveTask: (taskId: string, newAssignee: TeamMember) => Promise<void>;
  updateTaskStatus: (taskId: string, status: TaskStatus) => Promise<void>;
  deleteAllTasks: () => Promise<void>;
  
  // Helpers
  getTasksByAssignee: (assignee: TeamMember) => Task[];
  setError: (error: string | null) => void;
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  isLoading: false,
  error: null,

  // Fetch all tasks from API
  fetchTasks: async () => {
    set({ isLoading: true, error: null });
    try {
      const tasks = await taskApi.getTasks();
      set({ tasks, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch tasks';
      set({ error: errorMessage, isLoading: false });
      console.error('Error fetching tasks:', error);
    }
  },

  // Add new task via API
  addTask: async (input) => {
    set({ isLoading: true, error: null });
    try {
      const newTask = await taskApi.createTask(input);
      set((state) => ({
        tasks: [...state.tasks, newTask],
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create task';
      set({ error: errorMessage, isLoading: false });
      console.error('Error creating task:', error);
      throw error;
    }
  },

  // Update task via API
  updateTask: async (id, input) => {
    set({ isLoading: true, error: null });
    try {
      const updatedTask = await taskApi.updateTask(id, input);
      set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === id ? updatedTask : task
        ),
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update task';
      set({ error: errorMessage, isLoading: false });
      console.error('Error updating task:', error);
      throw error;
    }
  },

  // Delete task via API
  deleteTask: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await taskApi.deleteTask(id);
      set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete task';
      set({ error: errorMessage, isLoading: false });
      console.error('Error deleting task:', error);
      throw error;
    }
  },

  // Move task to another column via API
  moveTask: async (taskId, newAssignee) => {
    set({ isLoading: true, error: null });
    try {
      const updatedTask = await taskApi.moveTask(taskId, newAssignee);
      set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === taskId ? updatedTask : task
        ),
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to move task';
      set({ error: errorMessage, isLoading: false });
      console.error('Error moving task:', error);
      throw error;
    }
  },

  // Update task status via API
  updateTaskStatus: async (taskId, status) => {
    set({ isLoading: true, error: null });
    try {
      const updatedTask = await taskApi.updateTask(taskId, { status });
      set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === taskId ? updatedTask : task
        ),
        isLoading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update task status';
      set({ error: errorMessage, isLoading: false });
      console.error('Error updating task status:', error);
      throw error;
    }
  },

  // Delete all tasks via API
  deleteAllTasks: async () => {
    set({ isLoading: true, error: null });
    try {
      await taskApi.deleteAllTasks();
      set({ tasks: [], isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete all tasks';
      set({ error: errorMessage, isLoading: false });
      console.error('Error deleting all tasks:', error);
      throw error;
    }
  },

  // Get tasks by assignee (local filter)
  getTasksByAssignee: (assignee) => {
    return get().tasks.filter((task) => task.assignedTo === assignee);
  },

  // Set error manually
  setError: (error) => {
    set({ error });
  },
}));
