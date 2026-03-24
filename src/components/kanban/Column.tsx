import Card from "./Card";
import type{ Task, UserPresence } from "../../types/types";

interface Props {
  status: string;
  tasks: Task[];
  users: UserPresence[];
}

export default function Column({ status, tasks, users }: Props) {
  return (
    <div
      data-col={status}
      className="bg-gray-100/60 backdrop-blur p-3 rounded-xl min-h-[500px]"
    >
      <h2 className="font-semibold mb-3 capitalize text-gray-700">
        {status} ({tasks.length})
      </h2>

      {tasks.length === 0 && (
        <div className="text-gray-400 text-sm">No tasks 🚀</div>
      )}

      {tasks.map((t) => (
        <Card key={t.id} task={t} users={users} />
      ))}
    </div>
  );
}