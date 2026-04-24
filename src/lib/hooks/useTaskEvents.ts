import { useEffect, useRef, useCallback, useState } from 'react';
import { useTaskStore } from '@/lib/store/taskStore';
import { useAuthStore } from '@/lib/store/authStore';
import { Task } from '@/lib/types/tasks';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

// Helper function to get auth token
const getAuthToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('auth_token');
};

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

export function useTaskEvents() {
  const eventSourceRef = useRef<EventSource | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const { tasks, fetchTasks } = useTaskStore();
  const { isAuthenticated } = useAuthStore();
  const [isConnected, setIsConnected] = useState(false);

  const handleTaskCreated = useCallback((data: any) => {
    console.log('Task created event:', data);
    const newTask = transformTask(data.task);
    
    // Check if task already exists (avoid duplicates)
    const exists = useTaskStore.getState().tasks.some(t => t.id === newTask.id);
    if (!exists) {
      useTaskStore.setState((state) => ({
        tasks: [...state.tasks, newTask],
      }));
    }
  }, []);

  const handleTaskUpdated = useCallback((data: any) => {
    console.log('Task updated event:', data);
    const updatedTask = transformTask(data.task);
    
    useTaskStore.setState((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      ),
    }));
  }, []);

  const handleTaskMoved = useCallback((data: any) => {
    console.log('Task moved event:', data);
    const movedTask = transformTask(data.task);
    
    useTaskStore.setState((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === movedTask.id ? movedTask : task
      ),
    }));
  }, []);

  const handleTaskDeleted = useCallback((data: any) => {
    console.log('Task deleted event:', data);
    const taskId = data.task_id.toString();
    
    useTaskStore.setState((state) => ({
      tasks: state.tasks.filter((task) => task.id !== taskId),
    }));
  }, []);

  const handleTasksCleared = useCallback(() => {
    console.log('All tasks cleared event');
    useTaskStore.setState({ tasks: [] });
  }, []);

  const connectToEventStream = useCallback(() => {
    const token = getAuthToken();
    if (!token) {
      console.warn('No auth token found, skipping event stream connection');
      return;
    }

    // Close existing connection
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    console.log('Connecting to task events stream...');

    // Create EventSource with auth header (not directly supported, using URL param as fallback)
    // Note: EventSource doesn't support custom headers, so we'll use polling as fallback
    // For production, consider using WebSockets or a library like @microsoft/fetch-event-source
    
    // For now, we'll use polling
    startPolling();
  }, []);

  const startPolling = useCallback(() => {
    let lastEventId: string | null = null;

    const poll = async () => {
      try {
        const token = getAuthToken();
        if (!token) {
          console.warn('No auth token, skipping poll');
          setIsConnected(false);
          return;
        }

        const url = `${API_URL}/tasks/events/poll${lastEventId ? `?last_event_id=${lastEventId}` : ''}`;
        
        const response = await fetch(url, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json',
          },
        });

        if (!response.ok) {
          if (response.status === 401) {
            console.warn('Unauthorized - token may be invalid');
            setIsConnected(false);
          } else {
            const errorText = await response.text();
            console.error('Polling failed:', response.status, errorText);
            setIsConnected(false);
          }
          return;
        }

        const result = await response.json();
        setIsConnected(true);
        
        if (result.success && result.events && result.events.length > 0) {
          console.log(`Received ${result.events.length} event(s)`);
          result.events.forEach((event: any) => {
            lastEventId = event.id;
            
            // Handle different event types
            switch (event.event) {
              case 'task.created':
                handleTaskCreated(event.data);
                break;
              case 'task.updated':
                handleTaskUpdated(event.data);
                break;
              case 'task.moved':
                handleTaskMoved(event.data);
                break;
              case 'task.deleted':
                handleTaskDeleted(event.data);
                break;
              case 'tasks.cleared':
                handleTasksCleared();
                break;
            }
          });
        }
      } catch (error) {
        console.error('Polling error:', error);
        setIsConnected(false);
      }
    };

    // Poll every 3 seconds
    const intervalId = setInterval(poll, 3000);
    pollingIntervalRef.current = intervalId;
    
    // Initial poll
    poll();

    return intervalId;
  }, [handleTaskCreated, handleTaskUpdated, handleTaskMoved, handleTaskDeleted, handleTasksCleared]);

  useEffect(() => {
    // Only start polling if authenticated
    if (!isAuthenticated) {
      setIsConnected(false);
      return;
    }

    const intervalId = startPolling();

    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, [startPolling, isAuthenticated]);

  return {
    isConnected,
  };
}
