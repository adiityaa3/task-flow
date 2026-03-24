import Column from "./Column";
import { useTaskStore } from "../../store/useTaskStore";
import usePresence from "../../hooks/usePresence";
import PresenceBar from "../common/PresenceBar";

const statuses = ["todo", "in-progress", "in-review", "done"];

export default function Board() {
  const tasks = useTaskStore((s) => s.tasks);
  const filters = useTaskStore((s) => s.filters);
  const users = usePresence(tasks);

  const filteredTasks = filters.status
    ? tasks.filter((t) => t.status === filters.status)
    : tasks;

  return (
    <>
      <PresenceBar users={users} />

      <div className="grid grid-cols-4 gap-4 p-4">
        {statuses.map((s) => (
          <Column
            key={s}
            status={s}
            tasks={filteredTasks.filter((t) => t.status === s)}
            users={users}
          />
        ))}
      </div>
    </>
  );
}