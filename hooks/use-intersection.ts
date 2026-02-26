"use client";

import { useState, useEffect, useRef, RefObject } from "react";

interface UseIntersectionOptions extends IntersectionObserverInit {
  /** Fire only on the first intersection, then stop observing */
  once?: boolean;
}

/**
 * Lightweight IntersectionObserver hook.
 *
 * @example
 * const [ref, isVisible] = useIntersection({ threshold: 0.2, once: true });
 * return <div ref={ref}>{isVisible && <p>Visible!</p>}</div>;
 */
export function useIntersection<T extends Element = HTMLDivElement>(
  options: UseIntersectionOptions = {}
): [RefObject<T | null>, boolean] {
  const { once = false, root = null, rootMargin = "0px", threshold = 0 } = options;
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { root, rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [root, rootMargin, threshold, once]);

  return [ref, isVisible];
}
