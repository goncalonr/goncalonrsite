import { useEffect, useRef } from "react";

export function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    // Observe the element itself and all children with class "reveal"
    const reveals = el.querySelectorAll(".reveal");
    if (el.classList.contains("reveal")) {
      observer.observe(el);
    }
    reveals.forEach((r) => observer.observe(r));

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
