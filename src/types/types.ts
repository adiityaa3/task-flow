export type Status = "todo" | "in-progress" | "in-review" | "done";

export type Priority = "low" | "medium" | "high" | "critical";

export interface Task {
  id: string;
  title: string;
  status: Status;
  priority: Priority;
  assignee: string;
  startDate: string;
  dueDate: string;
}

export interface UserPresence {
  id: number;
  name: string;
  color: string;
  taskId: string;
}