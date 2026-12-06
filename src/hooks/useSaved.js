import { useEffect, useState } from 'react';

// Estado persistido no localStorage com validação de tipo do valor salvo.

export function useSaved(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const v = JSON.parse(localStorage.getItem(key));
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
