import { useTaskStore } from "../../store/useTaskStore";
import type{ Task } from "../../types/types";

const DAY = 40;

export default function Timeline() {
  const tasks = useTaskStore((s) => s.tasks);
  const filters = useTaskStore((s) => s.filters);

  const filtered = filters.status
    ? tasks.filter((t) => t.status === filters.status)
    : tasks;

  const start = new Date(
    Math.min(...filtered.map((t) => new Date(t.startDate || t.dueDate).getTime()))
  );

  const days = 30;

  return (
    <div className="overflow-auto h-full bg-gray-50">
      <div className="min-w-[1200px]">
        <div className="flex sticky top-0 bg-white z-20 border-b">
          <div className="w-40"></div>

          {Array.from({ length: days }).map((_, i) => {
            const d = new Date(start);
            d.setDate(start.getDate() + i);

            return (
              <div key={i} className="w-[40px] text-xs text-center border-r">
                {d.getDate()}
              </div>
            );
          })}
        </div>

        <div>
          {filtered.map((t: Task) => {
            const s = new Date(t.startDate || t.dueDate);
            const e = new Date(t.dueDate);

            const left = ((s.getTime() - start.getTime()) / 86400000) * DAY;
            const width = ((e.getTime() - s.getTime()) / 86400000) * DAY;

            return (
              <div key={t.id} className="flex h-12 border-b">
                <div className="w-40 text-sm px-2">{t.title}</div>

                <div className="relative flex-1">
                  <div
                    className="absolute h-6 bg-blue-400 rounded"
                    style={{
                      left,
                      width: Math.max(width, 10),
                      top: 10,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}