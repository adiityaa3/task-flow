import type{ Task, Status, Priority } from "../types/types";

const statuses: Status[] = ["todo", "in-progress", "in-review", "done"];
const priorities: Priority[] = ["low", "medium", "high", "critical"];

export function generateTasks(n: number): Task[] {
  return Array.from({ length: n }).map((_, i) => ({
    id: String(i),
    title: `Task ${i}`,
    status: statuses[Math.floor(Math.random() * 4)],
    priority: priorities[Math.floor(Math.random() * 4)],
    assignee: "User " + (i % 5),
    startDate: new Date().toISOString(),
    dueDate: new Date(
      Date.now() + Math.random() * 7 * 86400000
    ).toISOString(),
  }));
}