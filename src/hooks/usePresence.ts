import { useEffect, useState } from "react";
import type{ Task, UserPresence } from "../types/types";

const COLORS = ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b"];
const NAMES = ["AB", "CD", "EF", "GH"];

export default function usePresence(tasks: Task[]): UserPresence[] {
  const [users, setUsers] = useState<UserPresence[]>([]);

  useEffect(() => {
    if (!tasks.length) return;

    setUsers(
      Array.from({ length: 3 }).map((_, i) => ({
        id: i,
        name: NAMES[i],
        color: COLORS[i],
        taskId: tasks[Math.floor(Math.random() * tasks.length)].id,
      }))
    );

    const interval = setInterval(() => {
      setUsers((prev) =>
        prev.map((u) => ({
          ...u,
          taskId: tasks[Math.floor(Math.random() * tasks.length)].id,
        }))
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [tasks]);

  return users;
}