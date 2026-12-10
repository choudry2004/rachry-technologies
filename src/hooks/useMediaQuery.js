import { useCallback, useSyncExternalStore } from 'react';
/** Subscribe to an OS or viewport preference, with a deterministic server snapshot. */
export function useMediaQuery(query, serverValue = false) {
  const subscribe = useCallback(
    (listener) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}
