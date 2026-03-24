import { useEffect } from "react";
import { useTaskStore } from "./store/useTaskStore";
import { generateTasks } from "./utils/generateTasks";

import Board from "./components/kanban/Board";
import ListView from "./components/List/ListView";
import Timeline from "./components/Timeline/Timeline";
import Filters from "./components/common/Filters";

export default function App() {
  const { setTasks, view, setView } = useTaskStore();

  useEffect(() => {
    setTasks(generateTasks(500));
  }, []);

  const tabs = ["kanban", "list", "timeline"];

  return (
    <div className="h-screen flex flex-col bg-gray-50 text-gray-800">
      {/* NAVBAR */}
      <div className="flex items-center justify-between px-6 py-3 bg-white border-b shadow-sm sticky top-0 z-40">
        <div className="flex items-center gap-6">
          <h1 className="text-lg font-bold text-gray-800">
            TaskFlow
          </h1>

          <div className="flex bg-gray-100 rounded-full p-1">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setView(t)}
                className={`px-4 py-1.5 rounded-full text-sm capitalize transition
                ${
                  view === t
                    ? "bg-black text-white shadow"
                    : "text-gray-600 hover:bg-gray-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Filters />
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1 overflow-auto">
        {view === "kanban" && <Board />}
        {view === "list" && <ListView />}
        {view === "timeline" && <Timeline />}
      </div>
    </div>
  );
}