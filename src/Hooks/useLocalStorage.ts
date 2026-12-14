import { useEffect, useState } from "react";
import { readStorage, writeStorage } from "../Utils/storage";

/**
 * useState that automatically syncs with localStorage.
 *
 * The initial value is read from storage on first render, and every change is
 * written back. This is what keeps tasks after a page refresh.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => readStorage(key, initialValue));

  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);

  return [value, setValue] as const;
}
