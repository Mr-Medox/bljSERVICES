import { Task, CreateTaskInput, UpdateTaskInput, TeamMember } from '@/lib/types/tasks';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

// Helper function to get auth token
const getAuthToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  const token = localStorage.getItem('auth_token');
  console.log('Getting auth token:', token ? `${token.substring(0, 20)}...` : 'null');
  return token;
};

// Helper function to get headers
const getHeaders = (): HeadersInit => {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  };
};

// API Response types
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

// Transform backend task to frontend task
const transformTask = (backendTask: any): Task => {
  return {
    id: backendTask.id.toString(),
    title: backendTask.title,
    description: backendTask.description || undefined,
    projectId: backendTask.project_id || undefined,
    projectName: backendTask.project_name || undefined,
    assignedTo: backendTask.assigned_to,
    createdBy: backendTask.creator?.name || 'Unknown',
    status: backendTask.status,
    priority: backendTask.priority,
    timeStatus: backendTask.time_status,
    dateCreated: backendTask.date_created || backendTask.created_at,
    dateEnd: backendTask.date_end || undefined,
    tags: backendTask.tags || [],
    createdAt: backendTask.created_at,
    updatedAt: backendTask.updated_at,
  };
};

// Transform frontend input to backend format
const transformCreateInput = (input: CreateTaskInput) => {
  return {
    title: input.title,
    description: input.description || null,
    project_id: input.projectId || null,
    project_name: null, // Will be set by backend if project_id exists
    assigned_to: input.assignedTo,
    priority: input.priority,
    date_end: input.dateEnd || null,
    tags: input.tags || [],
  };
};

const transformUpdateInput = (input: UpdateTaskInput) => {
  const data: any = {};
  
  if (input.title !== undefined) data.title = input.title;
  if (input.description !== undefined) data.description = input.description || null;
  if (input.projectId !== undefined) data.project_id = input.projectId || null;
  if (input.assignedTo !== undefined) data.assigned_to = input.assignedTo;
  if (input.priority !== undefined) data.priority = input.priority;
  if (input.status !== undefined) data.status = input.status;
  if (input.dateEnd !== undefined) data.date_end = input.dateEnd || null;
  if (input.tags !== undefined) data.tags = input.tags || [];
  
  return data;
};

export const taskApi = {
  // Get all tasks
  async getTasks(filters?: {
    assigned_to?: TeamMember;
    status?: string;
    priority?: string;
    search?: string;
  }): Promise<Task[]> {
    const params = new URLSearchParams();
    if (filters?.assigned_to) params.append('assigned_to', filters.assigned_to);
    if (filters?.status) params.append('status', filters.status);
    if (filters?.priority) params.append('priority', filters.priority);
    if (filters?.search) params.append('search', filters.search);

    const url = `${API_URL}/tasks${params.toString() ? `?${params.toString()}` : ''}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: getHeaders(),
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch tasks: ${response.statusText}`);
    }

    const result: ApiResponse<Task[]> = await response.json();
    
    if (!result.success || !result.data) {
      throw new Error(result.message || 'Failed to fetch tasks');
    }

    return result.data.map(transformTask);
  },

  // Get single task
  async getTask(id: string): Promise<Task> {
    const response = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'GET',
      headers: getHeaders(),
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch task: ${response.statusText}`);
    }

    const result: ApiResponse<any> = await response.json();
    
    if (!result.success || !result.data) {
      throw new Error(result.message || 'Failed to fetch task');
    }

    return transformTask(result.data);
  },

  // Create task
  async createTask(input: CreateTaskInput): Promise<Task> {
    const response = await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(transformCreateInput(input)),
    });

    if (!response.ok) {
      const result: ApiResponse<any> = await response.json();
      throw new Error(result.message || 'Failed to create task');
    }

    const result: ApiResponse<any> = await response.json();
    
    if (!result.success || !result.data) {
      throw new Error(result.message || 'Failed to create task');
    }

    return transformTask(result.data);
  },

  // Update task
  async updateTask(id: string, input: UpdateTaskInput): Promise<Task> {
    const response = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(transformUpdateInput(input)),
    });

    if (!response.ok) {
      const result: ApiResponse<any> = await response.json();
      throw new Error(result.message || 'Failed to update task');
    }

    const result: ApiResponse<any> = await response.json();
    
    if (!result.success || !result.data) {
      throw new Error(result.message || 'Failed to update task');
    }

    return transformTask(result.data);
  },

  // Move task (change assigned_to)
  async moveTask(id: string, assignedTo: TeamMember): Promise<Task> {
    const response = await fetch(`${API_URL}/tasks/${id}/move`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ assigned_to: assignedTo }),
    });

    if (!response.ok) {
      const result: ApiResponse<any> = await response.json();
      throw new Error(result.message || 'Failed to move task');
    }

    const result: ApiResponse<any> = await response.json();
    
    if (!result.success || !result.data) {
      throw new Error(result.message || 'Failed to move task');
    }

    return transformTask(result.data);
  },

  // Delete task
  async deleteTask(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });

    if (!response.ok) {
      const result: ApiResponse<any> = await response.json();
      throw new Error(result.message || 'Failed to delete task');
    }
  },

  // Delete all tasks
  async deleteAllTasks(): Promise<void> {
    const response = await fetch(`${API_URL}/tasks`, {
      method: 'DELETE',
      headers: getHeaders(),
    });

    if (!response.ok) {
      const result: ApiResponse<any> = await response.json();
      throw new Error(result.message || 'Failed to delete all tasks');
    }
  },
};
