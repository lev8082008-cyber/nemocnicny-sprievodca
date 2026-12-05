import { useEffect, useRef } from 'react';

/** Presunie fokus na prvok pri zmene `key` (zmena obrazovky alebo kroku pre čítačky obrazovky). */
export function useFocusOn(key) {
  const ref = useRef(null);
  useEffect(() => {
    if (key !== null) ref.current?.focus();
  }, [key]);
  return ref;
}
