import { useSearchParams } from "react-router-dom";
import { useTaskStore } from "../../store/useTaskStore";
import { useEffect } from "react";


export default function Filters() {
  const [params, setParams] = useSearchParams();
  const setFilter = useTaskStore((s) => s.setFilter);

  useEffect(() => {
    const status = params.get("status") || "";
    setFilter("status", status);
  }, [params, setFilter]);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;

    params.set("status", value);
    setParams(params);

    setFilter("status", value);
  };

  return (
    <select onChange={handleChange} className="border px-2 py-1 rounded">
      <option value="">All</option>
      <option value="todo">Todo</option>
      <option value="in-progress">In Progress</option>
      <option value="in-review">In Review</option>
      <option value="done">Done</option>
    </select>
  );
}