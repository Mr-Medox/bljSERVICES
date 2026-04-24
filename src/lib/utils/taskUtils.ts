import { TaskTimeStatus } from '@/lib/types/tasks';

/**
 * Calculate task time status based on creation date, current date, and deadline
 * 
 * Logic:
 * - Green (healthy): Time elapsed < 50% of total time
 * - Orange (warning): Time elapsed >= 50% but not overdue
 * - Red (overdue): Current date > deadline
 * - Gray (no_deadline): No deadline set
 */
export function calculateTaskTimeStatus(
  dateCreated: string,
  dateEnd?: string
): TaskTimeStatus {
  // No deadline set
  if (!dateEnd) {
    return 'no_deadline';
  }

  const now = new Date();
  const created = new Date(dateCreated);
  const deadline = new Date(dateEnd);

  // Check if overdue
  if (now > deadline) {
    return 'overdue';
  }

  // Calculate time elapsed percentage
  const totalTime = deadline.getTime() - created.getTime();
  const elapsedTime = now.getTime() - created.getTime();
  const percentageElapsed = (elapsedTime / totalTime) * 100;

  // Determine status based on percentage
  if (percentageElapsed < 50) {
    return 'healthy';
  } else {
    return 'warning';
  }
}

/**
 * Get color classes for task card border based on time status
 */
export function getTaskTimeStatusColor(timeStatus: TaskTimeStatus): string {
  switch (timeStatus) {
    case 'healthy':
      return 'border-green-500';
    case 'warning':
      return 'border-orange-500';
    case 'overdue':
      return 'border-red-500';
    case 'no_deadline':
      return 'border-gray-500';
    default:
      return 'border-gray-500';
  }
}

/**
 * Get background color classes for task card based on time status
 */
export function getTaskTimeStatusBg(timeStatus: TaskTimeStatus): string {
  switch (timeStatus) {
    case 'healthy':
      return 'bg-green-500/10';
    case 'warning':
      return 'bg-orange-500/10';
    case 'overdue':
      return 'bg-red-500/10';
    case 'no_deadline':
      return 'bg-gray-500/10';
    default:
      return 'bg-gray-500/10';
  }
}

/**
 * Get priority icon emoji
 */
export function getPriorityIcon(priority: 'low' | 'medium' | 'high'): string {
  switch (priority) {
    case 'high':
      return '🔥';
    case 'medium':
      return '⚡';
    case 'low':
      return '💚';
    default:
      return '⚡';
  }
}

/**
 * Get priority label
 */
export function getPriorityLabel(priority: 'low' | 'medium' | 'high'): string {
  switch (priority) {
    case 'high':
      return 'Haute';
    case 'medium':
      return 'Moyenne';
    case 'low':
      return 'Basse';
    default:
      return 'Moyenne';
  }
}

/**
 * Get status label in French
 */
export function getStatusLabel(status: string): string {
  switch (status) {
    case 'not_started':
      return 'Pas commencé';
    case 'in_progress':
      return 'En cours';
    case 'completed':
      return 'Terminé';
    case 'validated':
      return 'Validé';
    default:
      return status;
  }
}

/**
 * Get team member display name
 */
export function getTeamMemberName(member: string): string {
  switch (member) {
    case 'achraf':
      return 'Achraf';
    case 'ahmed':
      return 'Ahmed';
    case 'simox':
      return 'Simox';
    case 'unassigned':
      return 'Non assigné';
    default:
      return member;
  }
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Calculate days remaining until deadline
 */
export function getDaysRemaining(dateEnd?: string): number | null {
  if (!dateEnd) return null;

  const now = new Date();
  const deadline = new Date(dateEnd);
  const diffTime = deadline.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
}
