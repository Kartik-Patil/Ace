import { useEffect, useRef, useState } from "react";

/**
 * Returns a ref and a boolean `inView`.
 * Once the element enters the viewport it stays `true` (fires once).
 */
export function useInView(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const threshold = options?.threshold ?? 0.12;
  const root = options?.root ?? null;
  const rootMargin = options?.rootMargin ?? "0px 0px -48px 0px";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect(); // fire once
        }
      },
      { threshold, root, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, root, rootMargin]);

  return { ref, inView } as const;
}
