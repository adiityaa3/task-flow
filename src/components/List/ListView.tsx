import { useTaskStore } from "../../store/useTaskStore";
import { useState } from "react";
import type { Task, Status } from "../../types/types";

type SortField = "title" | "priority" | "dueDate";

export default function ListView() {
  const tasks = useTaskStore((s) => s.tasks);
  const filters = useTaskStore((s) => s.filters);
  const updateTask = useTaskStore((s) => s.updateTask);

  const [sort, setSort] = useState<{ field: SortField; dir: "asc" | "desc" }>({
    field: "title",
    dir: "asc",
  });

  const filtered = filters.status
    ? tasks.filter((t) => t.status === filters.status)
    : tasks;

  const sorted = [...filtered].sort((a: Task, b: Task) => {
    let val = 0;

    if (sort.field === "title") val = a.title.localeCompare(b.title);

    if (sort.field === "priority") {
      const order = ["low", "medium", "high", "critical"];
      val = order.indexOf(a.priority) - order.indexOf(b.priority);
    }

    if (sort.field === "dueDate") {
      val =
        new Date(a.dueDate).getTime() -
        new Date(b.dueDate).getTime();
    }

    return sort.dir === "asc" ? val : -val;
  });

  const toggleSort = (field: SortField) => {
    setSort((prev) => ({
      field,
      dir: prev.dir === "asc" ? "desc" : "asc",
    }));
  };

  return (
    <div className="p-4">
      <table className="w-full border bg-white text-sm">
        <thead>
          <tr>
            <th onClick={() => toggleSort("title")}>Title</th>
            <th>Status</th>
            <th onClick={() => toggleSort("priority")}>Priority</th>
            <th onClick={() => toggleSort("dueDate")}>Due</th>
          </tr>
        </thead>

        <tbody>
          {sorted.map((t) => (
            <tr key={t.id}>
              <td>{t.title}</td>

              <td>
                <select
                  value={t.status}
                  onChange={(e) =>
                    updateTask(t.id, {
                      status: e.target.value as Status, // ✅ FIX HERE
                    })
                  }
                >
                  <option value="todo">todo</option>
                  <option value="in-progress">in-progress</option>
                  <option value="in-review">in-review</option>
                  <option value="done">done</option>
                </select>
              </td>

              <td>{t.priority}</td>
              <td>{new Date(t.dueDate).toDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}