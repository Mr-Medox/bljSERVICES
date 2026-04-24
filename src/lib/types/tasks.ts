// Task Management Types

export type TaskStatus = 'not_started' | 'in_progress' | 'completed' | 'validated';
export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskTimeStatus = 'healthy' | 'warning' | 'overdue' | 'no_deadline';
export type TeamMember = 'unassigned' | 'achraf' | 'ahmed' | 'simox';

export interface Task {
  id: string;
  title: string;
  description?: string;
  projectId?: string; // Link to existing project
  projectName?: string;
  assignedTo: TeamMember;
  createdBy: string; // User name
  status: TaskStatus;
  priority: TaskPriority;
  timeStatus: TaskTimeStatus;
  dateCreated: string;
  dateEnd?: string; // Optional deadline
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface TaskColumn {
  id: TeamMember;
  title: string;
  tasks: Task[];
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  projectId?: string;
  assignedTo: TeamMember;
  priority: TaskPriority;
  dateEnd?: string;
  tags?: string[];
}

export interface UpdateTaskInput extends Partial<CreateTaskInput> {
  status?: TaskStatus;
}
