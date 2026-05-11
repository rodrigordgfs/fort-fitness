import { useEffect } from "react";

/**
 * Ao navegar para âncoras internas (#sobre, etc.), aplica uma animação breve na secção alvo.
 */
export function useAnchorSectionFlash() {
  useEffect(() => {
    const flash = (hash: string) => {
      if (!hash || hash === "#") return;
      let id: string;
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        return;
      }
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.remove("section-anchor-flash");
      void el.offsetWidth;
      el.classList.add("section-anchor-flash");
      window.setTimeout(() => {
        el.classList.remove("section-anchor-flash");
      }, 900);
    };

    const runFromLocation = () => {
      const h = window.location.hash;
      if (!h) return;
      window.setTimeout(() => flash(h), 420);
    };

    window.addEventListener("hashchange", runFromLocation);
    runFromLocation();

    const onClickCapture = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      const a = t?.closest?.("a[href^='#']");
      if (!(a instanceof HTMLAnchorElement)) return;
      const href = a.getAttribute("href");
      if (!href?.startsWith("#") || href === "#") return;
      if (a.target && a.target !== "_self") return;
      let id: string;
      try {
        id = decodeURIComponent(href.slice(1));
      } catch {
        return;
      }
      if (!id || !document.getElementById(id)) return;
      window.setTimeout(() => flash(href), 450);
    };
    document.addEventListener("click", onClickCapture, true);

    return () => {
      window.removeEventListener("hashchange", runFromLocation);
      document.removeEventListener("click", onClickCapture, true);
    };
  }, []);
}
