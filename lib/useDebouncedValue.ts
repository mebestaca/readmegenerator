import { useEffect, useState } from "react";

/**
 * Returns a debounced copy of `value` that only updates after `delayMs` of
 * no further changes. The original `value` should still be used anywhere
 * that needs to feel instant (e.g. the input itself) — only pass the
 * debounced copy to expensive or flicker-prone consumers (like a preview
 * that re-fetches remote images on every change).
 */
export function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}
