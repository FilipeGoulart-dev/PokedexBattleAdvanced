import { useEffect, useState } from 'react';

// Estado persistido no localStorage com validação de tipo do valor salvo.

export function useSaved(key, initial, sanitize) {
  const [value, setValue] = useState(() => {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      if (sanitize) return sanitize(v);
      return Array.isArray(initial)
        ? Array.isArray(v)
          ? v
          : initial
        : typeof v === typeof initial
          ? v
          : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue];
}
