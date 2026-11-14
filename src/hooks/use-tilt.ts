import { useCallback, useRef } from "react";

/** Pointer-driven 3D tilt. Pair with the `tilt` utility class. */
export function useTilt<T extends HTMLElement>(max = 10) {
  const ref = useRef<T>(null);
  const onPointerMove = useCallback(
    (e: React.PointerEvent<T>) => {
      const el = ref.current;
      if (!el || e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--ry", `${x * max}deg`);
      el.style.setProperty("--rx", `${-y * max}deg`);
    },
    [max],
  );
  const onPointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  }, []);
  return { ref, onPointerMove, onPointerLeave };
}
