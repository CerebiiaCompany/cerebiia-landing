import { useEffect } from "react";

/**
 * Marca con .is-in cada elemento [data-reveal] cuando entra en pantalla.
 * Revela de inmediato cualquier nodo que ya esté dentro (o arriba) del
 * viewport y observa nodos nuevos (HMR o renders condicionales) para que
 * ningún título o bloque quede jamás invisible.
 */
export function useScrollReveal() {
  useEffect(() => {
    const revealVisibleAndObserve = (observer?: IntersectionObserver) => {
      const vh = window.innerHeight || 800;
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          el.classList.add("is-in");
        } else if (observer) {
          observer.observe(el);
        }
      });
    };

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        el.classList.add("is-in");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0 },
    );

    revealVisibleAndObserve(observer);

    const mutation = new MutationObserver(() => revealVisibleAndObserve(observer));
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutation.disconnect();
      observer.disconnect();
    };
  }, []);
}
