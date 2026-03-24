import { useRef } from "react";
import type { Task, Status } from "../types/types";

export default function useDrag(
  onDrop: (id: string, status: Status) => void
) {
  const dragData = useRef<Task | null>(null);
  const currentCol = useRef<HTMLElement | null>(null);

  const onPointerDown = (e: React.PointerEvent, task: Task) => {
    const node = e.currentTarget as HTMLElement;
    const rect = node.getBoundingClientRect();

    dragData.current = task;

    // ✅ pointer capture (important)
    node.setPointerCapture(e.pointerId);

    // ✅ create clone
    const clone = node.cloneNode(true) as HTMLElement;
    clone.style.position = "fixed";
    clone.style.left = rect.left + "px";
    clone.style.top = rect.top + "px";
    clone.style.width = rect.width + "px";
    clone.style.pointerEvents = "none";
    clone.style.opacity = "0.8";
    clone.style.zIndex = "1000";

    document.body.appendChild(clone);

    const move = (ev: PointerEvent) => {
      // ✅ move clone with cursor
      clone.style.left = ev.clientX - rect.width / 2 + "px";
      clone.style.top = ev.clientY - rect.height / 2 + "px";

      const el = document.elementFromPoint(ev.clientX, ev.clientY);
      const col = el?.closest("[data-col]") as HTMLElement | null;

      // ✅ remove old highlight
      if (currentCol.current && currentCol.current !== col) {
        currentCol.current.classList.remove("ring-2");
      }

      // ✅ add new highlight
      if (col) {
        col.classList.add("ring-2");
        currentCol.current = col;
      }
    };

    const up = (ev: PointerEvent) => {
      const el = document.elementFromPoint(ev.clientX, ev.clientY);
      const col = el?.closest("[data-col]") as HTMLElement | null;

      clone.remove();

      // ✅ cleanup highlight
      if (currentCol.current) {
        currentCol.current.classList.remove("ring-2");
      }

      const status = col?.dataset.col as Status | undefined;

      if (
        col &&
        dragData.current &&
        status &&
        ["todo", "in-progress", "in-review", "done"].includes(status)
      ) {
        onDrop(dragData.current.id, status);
      }

      // ✅ cleanup listeners
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
    };

    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
  };

  return { onPointerDown };
}