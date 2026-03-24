import { useState, useEffect} from "react";
import type { RefObject } from "react";

export default function useVirtualScroll(
  ref: RefObject<HTMLElement>,
  itemHeight: number,
  total: number
) {
  const [range, setRange] = useState<[number, number]>([0, 20]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onScroll = () => {
      const scrollTop = el.scrollTop;
      const height = el.clientHeight;

      const start = Math.floor(scrollTop / itemHeight);
      const visibleCount = Math.ceil(height / itemHeight);

      const buffer = 5;

      setRange([
        Math.max(0, start - buffer),
        Math.min(total, start + visibleCount + buffer),
      ]);
    };

    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, [total, ref, itemHeight]);

  return range;
}