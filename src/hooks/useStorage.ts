import { useCallback, useEffect, useState } from "react";

export function useStorage<T>(reader: () => T): T {
  const [value, setValue] = useState<T>(reader);

  const refresh = useCallback(() => {
    setValue(reader());
  }, [reader]);

  useEffect(() => {
    window.addEventListener('luxe-storage-update', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('luxe-storage-update', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);

  return value;
}
