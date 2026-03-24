import useDrag from "../../hooks/useDrag";
import { useTaskStore } from "../../store/useTaskStore";
import Avatar from "../common/Avatar";
import { isToday, daysDiff } from "../../utils/date";
import type { Task, UserPresence, Status } from "../../types/types";

interface Props {
  task: Task;
  users: UserPresence[];
}

export default function Card({ task, users }: Props) {
  const updateTask = useTaskStore((s) => s.updateTask);

  // ✅ FIX: status is now properly typed
  const handleDrop = (id: string, status: Status) => {
    updateTask(id, { status });
  };

  const { onPointerDown } = useDrag(handleDrop);

  const overdueDays = daysDiff(task.dueDate);

  return (
    <div
      onPointerDown={(e) => onPointerDown(e, task)}
      className="bg-white p-3 mb-3 rounded-xl shadow hover:shadow-md transition cursor-grab active:cursor-grabbing"
    >
      <h3 className="font-semibold text-gray-800">{task.title}</h3>

      <span className="inline-block text-xs px-2 py-1 rounded mt-1 bg-gray-100">
        {task.priority}
      </span>

      <div className="text-xs text-gray-500 mt-1">
        {isToday(task.dueDate) && "Due Today"}
        {overdueDays > 7 && ` • ${overdueDays} days overdue`}
      </div>

      <div className="flex mt-2 -space-x-2">
        {users
          .filter((u) => u.taskId === task.id)
          .slice(0, 3)
          .map((u) => (
            <Avatar key={u.id} color={u.color} name={u.name} />
          ))}
      </div>
    </div>
  );
}