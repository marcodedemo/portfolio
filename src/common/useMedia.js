import { useCallback, useSyncExternalStore } from "react";

export function useMedia(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query]
  );
  // Nella build non c'è uno schermo: vale la versione semplice, senza parti fisse
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}
