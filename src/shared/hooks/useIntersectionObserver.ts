import { useCallback, useEffect, useRef } from "react";

interface UseIntersectionObserverOptions {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number;
  enabled?: boolean;
}

export function useIntersectionObserver(
  callback: () => void,
  options: UseIntersectionObserverOptions = {},
): (node: Element | null) => void {
  const { root = null, rootMargin = "0px", threshold = 0, enabled = true } = options;

  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  return useCallback(
    (node: Element | null) => {
      observerRef.current?.disconnect();

      if (!node || !enabled) return;

      observerRef.current = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            callbackRef.current();
          }
        },
        { root, rootMargin, threshold },
      );

      observerRef.current.observe(node);
    },
    [enabled, root, rootMargin, threshold],
  );
}
